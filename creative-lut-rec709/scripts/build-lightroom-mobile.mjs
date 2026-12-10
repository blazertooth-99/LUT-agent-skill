// Convert the Rec.709 .cube packs into Lightroom (mobile) presets (.xmp) with the LUT
// embedded as a creative profile (Camera Raw "Look" with an RGBTable).
//
// Usage (from the repo root, after extracting LUT_Pack_Rec709_All.rar):
//   node creative-lut-rec709/scripts/build-lightroom-mobile.mjs
//   node creative-lut-rec709/scripts/build-lightroom-mobile.mjs --out LUT_Pack_LightRoomMobile \
//        --pack1 LUT_Pack_Rec709 --pack2 LUT_Pack_2_Rec709
//
// RGB table binary layout follows the Adobe DNG SDK (dng_big_table.cpp, dng_rgb_table):
//   uint32 type=1, version=1, dimensions=3, divisions(N<=32)
//   N^3 x (uint16 R,G,B) stored as delta from identity, R outermost, B innermost
//   uint32 primaries(0=sRGB), gamma(1=sRGB), gamut(0=clip); float64 minAmount, maxAmount
//   -> zlib (compress2), prefixed with uint32 LE uncompressed size
//   -> Adobe Z85-like text encoding, stored as crs:Table_<MD5 of uncompressed block>.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const arg = (name, def) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : def;
};
const ROOT = process.cwd();
const OUT = path.resolve(ROOT, arg('out', 'LUT_Pack_LightRoomMobile'));
const PACKS = [
  { src: path.resolve(ROOT, arg('pack1', 'LUT_Pack_Rec709')), tag: 'P1', dir: 'LUT_Pack_1_Rec709', zip: 'LUT_Pack_1_Rec709_ALL.zip' },
  { src: path.resolve(ROOT, arg('pack2', 'LUT_Pack_2_Rec709')), tag: 'P2', dir: 'LUT_Pack_2_Rec709', zip: 'LUT_Pack_2_Rec709_ALL.zip' },
];
const ZIP_DIR = '00_IMPORT_SEKALIGUS_ZIP';
const MAX_DIV = 32; // kMaxDivisions3D in the DNG SDK: larger tables are rejected by Lightroom.
const ACR_VERSION = '14.3';
const ACR_PV = '11.0';

// ------------------------------------------------------------------ .cube parsing

function readCube(file) {
  const text = fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
  let size = 0, title = null;
  let dmin = [0, 0, 0], dmax = [1, 1, 1];
  const vals = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const key = line.split(/\s+/, 1)[0].toUpperCase();
    if (key === 'TITLE') { const m = line.match(/"(.*)"/); title = m ? m[1] : line.slice(5).trim(); }
    else if (key === 'LUT_3D_SIZE') size = parseInt(line.split(/\s+/)[1], 10);
    else if (key === 'LUT_1D_SIZE') throw new Error('1D LUT not supported');
    else if (key === 'DOMAIN_MIN') dmin = line.split(/\s+/).slice(1, 4).map(Number);
    else if (key === 'DOMAIN_MAX') dmax = line.split(/\s+/).slice(1, 4).map(Number);
    else if (key === 'LUT_3D_INPUT_RANGE') { const [lo, hi] = line.split(/\s+/).slice(1, 3).map(Number); dmin = [lo, lo, lo]; dmax = [hi, hi, hi]; }
    else if (/^[-+.\d]/.test(key)) {
      const p = line.split(/\s+/);
      vals.push(+p[0], +p[1], +p[2]);
    }
  }
  if (!size) throw new Error('missing LUT_3D_SIZE');
  if (vals.length !== size ** 3 * 3) throw new Error(`expected ${size ** 3} entries, got ${vals.length / 3}`);
  if (vals.some((v) => !Number.isFinite(v))) throw new Error('non-finite value');
  return { title, size, data: Float64Array.from(vals), dmin, dmax };
}

// Tetrahedral interpolation on .cube-ordered data (red changes fastest).
function sampleCube(lut, r, g, b) {
  const { size: N, data, dmin, dmax } = lut;
  const n = N - 1;
  const norm = (v, c) => Math.min(Math.max((v - dmin[c]) / (dmax[c] - dmin[c]), 0), 1) * n;
  const x = norm(r, 0), y = norm(g, 1), z = norm(b, 2);
  const r0 = Math.min(Math.floor(x), n - 1), g0 = Math.min(Math.floor(y), n - 1), b0 = Math.min(Math.floor(z), n - 1);
  const fr = x - r0, fg = y - g0, fb = z - b0;
  const at = (ri, gi, bi) => (ri + gi * N + bi * N * N) * 3;
  const r1 = r0 + 1, g1 = g0 + 1, b1 = b0 + 1;
  let w;
  if (fr >= fg && fg >= fb) w = [[1 - fr, at(r0, g0, b0)], [fr - fg, at(r1, g0, b0)], [fg - fb, at(r1, g1, b0)], [fb, at(r1, g1, b1)]];
  else if (fr >= fb && fb >= fg) w = [[1 - fr, at(r0, g0, b0)], [fr - fb, at(r1, g0, b0)], [fb - fg, at(r1, g0, b1)], [fg, at(r1, g1, b1)]];
  else if (fb >= fr && fr >= fg) w = [[1 - fb, at(r0, g0, b0)], [fb - fr, at(r0, g0, b1)], [fr - fg, at(r1, g0, b1)], [fg, at(r1, g1, b1)]];
  else if (fg >= fr && fr >= fb) w = [[1 - fg, at(r0, g0, b0)], [fg - fr, at(r0, g1, b0)], [fr - fb, at(r1, g1, b0)], [fb, at(r1, g1, b1)]];
  else if (fg >= fb && fb >= fr) w = [[1 - fg, at(r0, g0, b0)], [fg - fb, at(r0, g1, b0)], [fb - fr, at(r0, g1, b1)], [fr, at(r1, g1, b1)]];
  else w = [[1 - fb, at(r0, g0, b0)], [fb - fg, at(r0, g0, b1)], [fg - fr, at(r0, g1, b1)], [fr, at(r1, g1, b1)]];
  const out = [0, 0, 0];
  for (const [k, i] of w) { out[0] += k * data[i]; out[1] += k * data[i + 1]; out[2] += k * data[i + 2]; }
  return out;
}

// ------------------------------------------------------------------ Adobe RGB table

// Input value of grid node (ri,gi,bi) on an N-division table, mapped into the LUT's domain.
const gridPoint = (lut, N, ...idx) => idx.map((i, c) => i / (N - 1) * (lut.dmax[c] - lut.dmin[c]) + lut.dmin[c]);
const nopValues = (n) => Array.from({ length: n }, (_, i) => Math.floor((i * 0xffff + (n >> 1)) / (n - 1)));
const toU16 = (v) => Math.round(Math.min(Math.max(v, 0), 1) * 65535);

function buildTableBlock(lut) {
  const N = Math.min(lut.size, MAX_DIV);
  const nop = nopValues(N);
  const buf = Buffer.alloc(16 + N ** 3 * 6 + 12 + 16);
  let o = 0;
  for (const v of [1, 1, 3, N]) { buf.writeUInt32LE(v, o); o += 4; }
  const exact = N === lut.size && lut.dmin.every((v) => v === 0) && lut.dmax.every((v) => v === 1);
  for (let ri = 0; ri < N; ri++) {
    for (let gi = 0; gi < N; gi++) {
      for (let bi = 0; bi < N; bi++) {
        let rgb;
        if (exact) {
          const i = (ri + gi * N + bi * N * N) * 3;
          rgb = [lut.data[i], lut.data[i + 1], lut.data[i + 2]];
        } else {
          rgb = sampleCube(lut, ...gridPoint(lut, N, ri, gi, bi));
        }
        buf.writeUInt16LE((toU16(rgb[0]) - nop[ri]) & 0xffff, o); o += 2;
        buf.writeUInt16LE((toU16(rgb[1]) - nop[gi]) & 0xffff, o); o += 2;
        buf.writeUInt16LE((toU16(rgb[2]) - nop[bi]) & 0xffff, o); o += 2;
      }
    }
  }
  for (const v of [0 /* sRGB primaries */, 1 /* sRGB gamma */, 0 /* gamut clip */]) { buf.writeUInt32LE(v, o); o += 4; }
  buf.writeDoubleLE(0.0, o); o += 8; // min amount (0%)
  buf.writeDoubleLE(2.0, o); o += 8; // max amount (200%)
  return { block: buf, divisions: N };
}

const ENCODE = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ.-:+=^!/*?`\'|()[]{}@%$#';
const DECODE = new Map([...ENCODE].map((c, i) => [c, i]));

function encodeTableString(block) {
  const z = zlib.deflateSync(block, { level: 9 });
  const size = Buffer.alloc(4); size.writeUInt32LE(block.length, 0);
  const bin = Buffer.concat([size, z, Buffer.alloc(3)]);
  const n = bin.length - 3;
  let s = '';
  for (let i = 0; i < n; i += 4) {
    let x = bin.readUInt32LE(i);
    const count = n - i >= 4 ? 5 : n - i + 1;
    for (let k = 0; k < count; k++) { s += ENCODE[x % 85]; x = Math.floor(x / 85); }
  }
  return s;
}

// Mirrors dng_big_table::ASCIItoBinary + DecodeFromBinary + dng_rgb_table::GetStream.
export function decodeTableString(text, fingerprint) {
  const out = [];
  let phase = 0, value = 0;
  for (const ch of text) {
    const d = DECODE.get(ch);
    if (d === undefined) continue;
    value += d * 85 ** phase;
    phase++;
    if (phase === 5) { out.push(value & 0xff, (value >>> 8) & 0xff, (value >>> 16) & 0xff, (value >>> 24) & 0xff); value = 0; phase = 0; }
  }
  for (let k = 0; k < phase - 1; k++) out.push((value >>> (8 * k)) & 0xff);
  const bin = Buffer.from(out);
  const usize = bin.readUInt32LE(0);
  const block = zlib.inflateSync(bin.subarray(4));
  if (block.length !== usize) throw new Error('uncompressed size mismatch');
  const md5 = crypto.createHash('md5').update(block).digest('hex').toUpperCase();
  if (fingerprint && md5 !== fingerprint) throw new Error('fingerprint mismatch');
  const [type, ver, dims, N] = [0, 4, 8, 12].map((o) => block.readUInt32LE(o));
  if (type !== 1 || ver !== 1 || dims !== 3 || N < 2 || N > MAX_DIV) throw new Error(`bad header ${type}/${ver}/${dims}/${N}`);
  let o = 16 + N ** 3 * 6;
  const [prim, gamma, gamut] = [0, 4, 8].map((k) => block.readUInt32LE(o + k));
  const minA = block.readDoubleLE(o + 12), maxA = block.readDoubleLE(o + 20);
  if (prim >= 5 || gamma >= 5 || gamut >= 2 || minA < 0 || minA > 1 || maxA < 1) throw new Error('bad trailer');
  if (o + 28 !== block.length) throw new Error('unexpected trailing bytes');
  const nop = nopValues(N);
  const samples = new Float64Array(N ** 3 * 3); // stored R-outer like Adobe
  o = 16;
  for (let ri = 0; ri < N; ri++) for (let gi = 0; gi < N; gi++) for (let bi = 0; bi < N; bi++) {
    const j = ((ri * N + gi) * N + bi) * 3;
    samples[j] = ((block.readUInt16LE(o) + nop[ri]) & 0xffff) / 65535;
    samples[j + 1] = ((block.readUInt16LE(o + 2) + nop[gi]) & 0xffff) / 65535;
    samples[j + 2] = ((block.readUInt16LE(o + 4) + nop[bi]) & 0xffff) / 65535;
    o += 6;
  }
  return { N, samples, md5 };
}

// ------------------------------------------------------------------ XMP writer

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const uuidOf = (key) => crypto.createHash('md5').update(`LUT_Pack_LightRoomMobile/${key}`).digest('hex').toUpperCase();
const alt = (v, ind) => v
  ? `${ind}<rdf:Alt>\n${ind} <rdf:li xml:lang="x-default">${esc(v)}</rdf:li>\n${ind}</rdf:Alt>\n`
  : `${ind}<rdf:Alt>\n${ind} <rdf:li xml:lang="x-default"/>\n${ind}</rdf:Alt>\n`;

function presetXmp({ name, group, description, key, fingerprint, table }) {
  return `<x:xmpmeta xmlns:x="adobe:ns:meta/" x:xmptk="Adobe XMP Core 7.0-c000 1.000000, 0000/00/00-00:00:00        ">
 <rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#">
  <rdf:Description rdf:about=""
    xmlns:crs="http://ns.adobe.com/camera-raw-settings/1.0/"
   crs:PresetType="Normal"
   crs:Cluster=""
   crs:UUID="${uuidOf(`preset/${key}`)}"
   crs:SupportsAmount2="True"
   crs:SupportsAmount="True"
   crs:SupportsColor="True"
   crs:SupportsMonochrome="True"
   crs:SupportsHighDynamicRange="True"
   crs:SupportsNormalDynamicRange="True"
   crs:SupportsSceneReferred="True"
   crs:SupportsOutputReferred="True"
   crs:RequiresRGBTables="False"
   crs:ShowInPresets="True"
   crs:ShowInQuickActions="False"
   crs:CameraModelRestriction=""
   crs:Copyright=""
   crs:ContactInfo=""
   crs:Version="${ACR_VERSION}"
   crs:HasSettings="True">
   <crs:Name>
${alt(name, '    ')}   </crs:Name>
   <crs:ShortName>
${alt('', '    ')}   </crs:ShortName>
   <crs:SortName>
${alt('', '    ')}   </crs:SortName>
   <crs:Group>
${alt(group, '    ')}   </crs:Group>
   <crs:Description>
${alt(description, '    ')}   </crs:Description>
   <crs:Look>
    <rdf:Description
     crs:Name="${esc(name)}"
     crs:Amount="1"
     crs:UUID="${uuidOf(`look/${key}`)}"
     crs:SupportsAmount="true"
     crs:SupportsMonochrome="true"
     crs:SupportsOutputReferred="true"
     crs:Copyright="">
     <crs:Group>
${alt(group, '      ')}     </crs:Group>
     <crs:Parameters>
      <rdf:Description
       crs:Version="${ACR_VERSION}"
       crs:ProcessVersion="${ACR_PV}"
       crs:ConvertToGrayscale="False"
       crs:RGBTable="${fingerprint}"
       crs:Table_${fingerprint}="${table}"/>
     </crs:Parameters>
    </rdf:Description>
   </crs:Look>
  </rdf:Description>
 </rdf:RDF>
</x:xmpmeta>
`;
}

// ------------------------------------------------------------------ minimal ZIP writer

function crc32(buf) {
  if (zlib.crc32) return zlib.crc32(buf) >>> 0;
  let c, crc = 0xffffffff;
  for (let n = 0; n < buf.length; n++) {
    c = (crc ^ buf[n]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function writeZip(file, entries) {
  const parts = [], central = [];
  let offset = 0;
  const dosTime = (10 << 11) | (0 << 5); // 10:00:00
  const dosDate = ((2026 - 1980) << 9) | (12 << 5) | 10;
  for (const { name, data } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const comp = zlib.deflateRawSync(data, { level: 9 });
    const crc = crc32(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(20, 4); local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8); local.writeUInt16LE(dosTime, 10); local.writeUInt16LE(dosDate, 12);
    local.writeUInt32LE(crc, 14); local.writeUInt32LE(comp.length, 18); local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26); local.writeUInt16LE(0, 28);
    parts.push(local, nameBuf, comp);
    const cen = Buffer.alloc(46);
    cen.writeUInt32LE(0x02014b50, 0); cen.writeUInt16LE(20, 4); cen.writeUInt16LE(20, 6); cen.writeUInt16LE(0x0800, 8);
    cen.writeUInt16LE(8, 10); cen.writeUInt16LE(dosTime, 12); cen.writeUInt16LE(dosDate, 14);
    cen.writeUInt32LE(crc, 16); cen.writeUInt32LE(comp.length, 20); cen.writeUInt32LE(data.length, 24);
    cen.writeUInt16LE(nameBuf.length, 28); cen.writeUInt32LE(offset, 42);
    central.push(cen, nameBuf);
    offset += 30 + nameBuf.length + comp.length;
  }
  const cenSize = central.reduce((s, b) => s + b.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(cenSize, 12); end.writeUInt32LE(offset, 16);
  fs.writeFileSync(file, Buffer.concat([...parts, ...central, end]));
}

// ------------------------------------------------------------------ naming

const splitCamel = (s) => s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/([A-Za-z])(\d)/g, '$1 $2');
const titleCase = (s) => s.replace(/\b([a-z])/g, (m) => m.toUpperCase());
const folderTitle = (dir) => dir.replace(/^\d+_/, '').replace(/_/g, ' ');

function presetName(stem) {
  // Pack 1 style: Kodachrome64_01_Standard -> "Kodachrome 64 - 01 Standard"
  const m = stem.match(/^([A-Za-z0-9]+)_(\d{2})_(.+)$/);
  if (m) return `${splitCamel(m[1])} - ${m[2]} ${m[3].replace(/_/g, ' ').replace(/\bplus(\d)/g, '+$1')}`;
  // Pack 2 style: Dark_Academia_709 / Thread_AnonRec709 / Thread_daylight neutral
  const base = stem.replace(/_709$/, '').replace(/\s*Rec709$/i, '');
  return titleCase(base.replace(/_/g, ' ').replace(/\s+/g, ' ').trim());
}

// ------------------------------------------------------------------ main

function listCubes(dir) {
  return fs.readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.cube'))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true, sensitivity: 'base' }));
}

const report = { generated: new Date().toISOString(), packs: [], failures: [] };
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(path.join(OUT, ZIP_DIR), { recursive: true });

let total = 0;
for (const pack of PACKS) {
  if (!fs.existsSync(pack.src)) throw new Error(`Source pack not found: ${pack.src} (extract LUT_Pack_Rec709_All.rar first)`);
  const zipEntries = [];
  const packInfo = { pack: pack.dir, source: path.basename(pack.src), categories: [] };
  const cats = fs.readdirSync(pack.src, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name).sort();
  for (const cat of cats) {
    const cubes = listCubes(path.join(pack.src, cat));
    if (!cubes.length) continue;
    const group = `${pack.tag} - ${cat.replace(/_/g, ' ')}`;
    const outDir = path.join(OUT, pack.dir, cat);
    fs.mkdirSync(outDir, { recursive: true });
    const catInfo = { folder: cat, group, presets: [] };
    const seen = new Set();
    for (const file of cubes) {
      const stem = file.replace(/\.cube$/i, '');
      try {
        const lut = readCube(path.join(pack.src, cat, file));
        let name = presetName(stem);
        if (seen.has(name)) name = `${name} (${stem})`;
        seen.add(name);
        const { block, divisions } = buildTableBlock(lut);
        const fingerprint = crypto.createHash('md5').update(block).digest('hex').toUpperCase();
        const table = encodeTableString(block);

        // Round-trip check against the source LUT.
        const dec = decodeTableString(table, fingerprint);
        let maxErr = 0;
        for (let ri = 0; ri < dec.N; ri++) for (let gi = 0; gi < dec.N; gi++) for (let bi = 0; bi < dec.N; bi++) {
          const ref = sampleCube(lut, ...gridPoint(lut, dec.N, ri, gi, bi));
          const j = ((ri * dec.N + gi) * dec.N + bi) * 3;
          for (let c = 0; c < 3; c++) maxErr = Math.max(maxErr, Math.abs(Math.min(Math.max(ref[c], 0), 1) - dec.samples[j + c]));
        }
        if (maxErr > 0.75 / 65535) throw new Error(`round-trip error ${maxErr}`);

        const description = `LUT: ${path.basename(pack.src)}/${cat}/${file} | ${lut.size}^3 -> ${divisions}^3 | Rec.709/sRGB display-referred`;
        const key = `${pack.tag}/${cat}/${stem}`;
        const xmp = presetXmp({ name, group, description, key, fingerprint, table });
        const outName = `${stem.replace(/\s+/g, '_')}.xmp`;
        fs.writeFileSync(path.join(outDir, outName), xmp, 'utf8');
        zipEntries.push({ name: outName, data: Buffer.from(xmp, 'utf8') });
        catInfo.presets.push({ name, file: outName, source: file, grid: `${lut.size}->${divisions}` });
        total++;
      } catch (err) {
        report.failures.push({ file: path.join(pack.src, cat, file), error: String(err.message || err) });
        console.error(`FAIL ${cat}/${file}: ${err.message}`);
      }
    }
    packInfo.categories.push(catInfo);
    console.log(`${pack.tag} ${cat}: ${catInfo.presets.length} presets`);
  }
  writeZip(path.join(OUT, ZIP_DIR, pack.zip), zipEntries);
  packInfo.zip = `${ZIP_DIR}/${pack.zip}`;
  packInfo.count = zipEntries.length;
  report.packs.push(packInfo);
}

fs.writeFileSync(path.join(OUT, '_daftar_preset.json'), JSON.stringify(report, null, 2));
console.log(`\nDone: ${total} presets, ${report.failures.length} failures -> ${OUT}`);
if (report.failures.length) process.exit(1);
