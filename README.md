# LUT Agent Skill, Rec.709 Creative LUT Pack & Lightroom Mobile Presets

> **Made by [Lancea](https://github.com/blazertooth-99)** · Co-built & documented with **Gemini AI Agent**

Repository ini berisi agent skill `creative-lut-rec709` untuk membuat, memodifikasi, dan mengonversi 3D LUT `.cube` ke preset Adobe Lightroom Mobile (`.xmp`), serta tiga paket siap pakai berisi **244 LUT / Preset** (**36 folder kategori**): dua pack `.cube` (`Lancea_LUT_Pack_Rec709` dan `Lancea_LUT_Pack_2_Rec709`) untuk DaVinci Resolve (setelah node CST Out ke Rec.709 / sRGB) dan satu pack gabungan `.xmp` (`Lancea_LUT_Pack_LightRoomMobile`) untuk Adobe Lightroom Mobile (Android & iOS) maupun Lightroom Desktop / Camera Raw.

![LUT Count](https://img.shields.io/badge/LUTs%20%26%20Presets-244%20looks-111827?style=flat-square)
![Looks](https://img.shields.io/badge/Folders-36%20categories-1f2937?style=flat-square)
![Format](https://img.shields.io/badge/DaVinci%20Resolve-.cube%2033%20%26%2065--point-0f766e?style=flat-square)
![Lightroom Mobile](https://img.shields.io/badge/Lightroom%20Mobile-244%20.xmp%20Presets-0284c7?style=flat-square)
![Color Space](https://img.shields.io/badge/Target-Rec.709%20%2F%20sRGB-b45309?style=flat-square)
![Runtime](https://img.shields.io/badge/Generator-Node.js%2018%2B-374151?style=flat-square)
![Made by](https://img.shields.io/badge/Made%20by-Lancea-4f46e5?style=flat-square)
![AI Agent](https://img.shields.io/badge/AI%20Agent-Gemini-2563eb?style=flat-square)

[Visual Showcase (Top 5 Picks)](#visual-showcase--top-5-editors-picks) · [Tentang Skill](#tentang-skill) · [Kegunaan Skill](#kegunaan-skill) · [Instalasi Skill](#instalasi-skill) · [Tentang LUT Pack](#tentang-lut-pack) · [Pack 1: Lancea_LUT_Pack_Rec709](#pack-1-lancea_lut_pack_rec709) · [Pack 2: Lancea_LUT_Pack_2_Rec709](#pack-2-lancea_lut_pack_2_rec709) · [Pack 3: Lancea_LUT_Pack_LightRoomMobile](#pack-3-lancea_lut_pack_lightroommobile) · [Cara Pasang di DaVinci Resolve](#cara-pasang-di-davinci-resolve-after-cst-out) · [Cara Pasang & Aplikasi di Lightroom Mobile](#cara-pasang--aplikasi-di-lightroom-mobile) · [Credits](#credits)

---

## Visual Showcase — Top 5 Editor's Picks

Ingin melihat langsung bagaimana koleksi **244 LUT & Preset** ini mengubah foto maupun footage standar kamu? Berikut adalah **5 LUT unggulan pilihan (*Editor's Picks*)** yang dirender secara matematis **100% murni menggunakan interpolasi tetrahedral 3D LUT** langsung dari file `.cube` / `.xmp` di repositori ini — lengkap dengan pembacaan **kurva respons RGB & Luma** serta **pergeseran 8 zona warna** tanpa manipulasi tambahan.

> [!TIP]
> Seluruh tampilan di bawah ini siap kamu pakai hari ini juga, baik sebagai node **3D LUT (`.cube`) di DaVinci Resolve / Premiere / Final Cut** maupun sebagai **Preset satu-klik (`.xmp`) di Adobe Lightroom Mobile (Android & iOS gratis)** — [**Langsung Unduh Paketnya di Sini ↓**](#tentang-lut-pack)

### 1. Kodak Portra 400 — *Natural Peach Skin & Olive Foliage*
*Pilihan utama untuk portrait, wedding, dan editorial outdoor.* Mengangkat kehangatan kulit ke rona *peach* yang lembut dan sehat, menahan *highlight* pakaian putih maupun awan agar tidak *clipping*, serta menggeser hijau dedaunan yang mencolok menjadi hijau *olive-sage* organik khas seluloid analog Kodak.

![Top Pick 01 - Kodak Portra 400](Preview/01_Kodak_Portra_400.jpg)

---

### 2. Kodachrome 64 — *Iconic Slide Contrast & Deep Cobalt Sky*
*Legenda film slide dokumenter untuk travel, otomotif, dan lanskap cerah.* Menghadirkan kontras padat dengan *black point* tajam (`0.2%`), memancarkan warna primer merah *crimson* dan kuning keemasan yang kaya tanpa pecah, serta memperdalam warna langit menjadi biru *cobalt* klasik.

![Top Pick 02 - Kodachrome 64](Preview/02_Kodachrome_64.jpg)

---

### 3. Fujifilm Classic Negative — *Punchy Street Documentary*
*Karakter film jalanan modern paling ikonik dari seri simulasi Fujifilm.* Memadukan separasi warna *amber-red* hangat pada subjek dengan bayangan dingin bernuansa *indigo-cyan*, menciptakan kedalaman cerita instan pada foto jalanan, arsitektur kota, dan momen harian.

![Top Pick 03 - Fujifilm Classic Negative](Preview/03_Fujifilm_Classic_Negative.jpg)

---

### 4. Hollywood Blockbuster — *Cinematic Teal & Golden Amber*
*Tampilan layar lebar untuk video naratif, B-roll malam, dan potret dramatis.* Mendorong bayangan kota ke arah *deep cyan-teal* yang bersih sembari menjaga garis warna kulit (*skin-tone line*) dan cahaya lampu tetap hangat keemasan dengan *highlight roll-off* sinematik yang mulus.

![Top Pick 04 - Hollywood Blockbuster Teal and Amber](Preview/04_Hollywood_Teal_Orange.jpg)

---

### 5. Cozy Cafe: Warm Latte — *Creamy Matte Lifestyle Aesthetic*
*Favorit kreator Lightroom Mobile, Instagram, dan Reels.* Mengangkat *black point* menjadi *mocha matte* lembut (`7.1% luma`) dengan balutan warna karamel-krem hangat pada kayu, kopi, dan cahaya jendela — membuat foto kafe, kuliner, maupun *daily aesthetic* langsung terasa hangat dalam sekali sentuh.

![Top Pick 05 - Cozy Cafe Warm Latte](Preview/05_Cozy_Cafe_Warm_Latte.jpg)

| # | Top Pick Look | Karakter Utama | File DaVinci Resolve (`.cube`) | Preset Lightroom Mobile (`.xmp`) |
| :---: | :--- | :--- | :--- | :--- |
| **01** | **Kodak Portra 400** | Peach skin lembut, highlight pastel, hijau olive | `Lancea_LUT_Pack_Rec709/03_Portra_400/Lancea_Portra400_01_StandardRec709.cube` | `Lancea_Portra400_01_Standard.xmp` |
| **02** | **Kodachrome 64** | Kontras slide padat, merah/kuning kuat, langit cobalt | `Lancea_LUT_Pack_Rec709/01_Kodachrome_64/Lancea_Kodachrome64_01_StandardRec709.cube` | `Lancea_Kodachrome64_01_Standard.xmp` |
| **03** | **Fujifilm Classic Neg** | Kontras street tegas, amber hangat & shadow cyan | `Lancea_LUT_Pack_Rec709/23_Fujifilm_Simulations/Lancea_Fujifilm_05_Classic_NegativeRec709.cube` | `Lancea_Fujifilm_05_Classic_Negative.xmp` |
| **04** | **Hollywood Blockbuster** | Split-tone teal & golden amber, skin-tone aman | `Lancea_LUT_Pack_Rec709/15_Hollywood/Lancea_Hollywood_04_Action_BlockbusterRec709.cube` | `Lancea_Hollywood_04_Action_Blockbuster.xmp` |
| **05** | **Cozy Cafe: Warm Latte** | Lifted mocha matte, krem karamel hangat | `Lancea_LUT_Pack_2_Rec709/06_Cozy_Cafe/Lancea_Warm_LatteRec709.cube` | `Lancea_Warm_Latte.xmp` |

> **Masih ada 239 variasi warna lainnya!** Kelima sampel di atas baru sebagian kecil dari total **244 LUT & Preset** (mulai dari *Portra 800*, *Velvia*, *Eterna*, *Dazzcam CCD*, *Digicam Y2K*, *Moody Aqua*, *Cine Netflix*, hingga *35 koleksi eksklusif 13_LanceaLUT*) yang bisa langsung kamu unduh di bagian [**Tentang LUT Pack**](#tentang-lut-pack).

---

## Tentang Skill

`creative-lut-rec709` adalah agent skill khusus untuk membuat creative look LUT baru dalam format `.cube` bagi alur kerja display-referred Rec.709 dan sRGB. Skill ini tidak membawa fitur analisis frame, shot matching, deteksi log, ataupun export video, sehingga instruksi dan script di dalamnya tetap ringkas dan terfokus pada perancangan warna.

Mesin pengolah warnanya berjalan di Node.js tanpa dependensi wajib:

- Operasi berbasis cahaya seperti `exposure` dan `wb` dihitung di linear light (BT.1886, gamma 2.4) dengan highlight shoulder agar putih tetap berada di `1.0` dan tidak clipping per channel.
- Operasi nada luma (`lumaCurve` dan `contrast` mode `luma`) menggeser luminance Rec.709 tanpa menarik hue atau saturasi ke arah lain.
- Mixer HSL membagi warna menjadi 8 pita dengan transisi halus dan melindungi area netral serta bayangan gelap agar abu-abu tidak ikut terwarnai.
- Parameter kekuatan `k` menskalakan parameter tiap operasi dari netral (`0`) ke resep penuh (`1`), bukan sekadar mencampur hasil akhir dengan gambar asli.

| File di `creative-lut-rec709/` | Peran |
| :--- | :--- |
| [`SKILL.md`](creative-lut-rec709/SKILL.md) | Instruksi skill, daftar operasi warna, aturan color science, alur perbaikan resep, dan spesifikasi konversi Lightroom Mobile |
| [`scripts/lut-engine.mjs`](creative-lut-rec709/scripts/lut-engine.mjs) | Implementasi 12 operasi warna, penulis `.cube`, dan parser trilinear untuk preview |
| [`scripts/looks.mjs`](creative-lut-rec709/scripts/looks.mjs) | Konfigurasi 23 resep look beserta variasi masing-masing |
| [`scripts/build-pack.mjs`](creative-lut-rec709/scripts/build-pack.mjs) | Generator folder, file `.cube`, `README.md` per folder, validasi, dan contact sheet PNG |
| [`scripts/build-lightroom-mobile.mjs`](creative-lut-rec709/scripts/build-lightroom-mobile.mjs) | Konverter seluruh file `.cube` (Pack 1 & Pack 2) menjadi preset native `.xmp` Lightroom Mobile (`ProcessVersion 11.0`, RGB Tone Curves, 8-band HSL, Split Toning & Calibration) beserta arsip `.zip` siap impor |

---

## Kegunaan Skill

Skill ini dipakai saat kamu ingin memproduksi atau menyempurnakan LUT lewat AI coding agent maupun langsung dari terminal:

- Membuat resep look `.cube` baru dari deskripsi warna, referensi film analog, atau gaya grading tertentu tanpa menulis ulang kode engine.
- Memodifikasi LUT yang sudah ada, misalnya meredam saturasi hijau, mengangkat black level, atau menghangatkan skin tone, lalu membangun ulang satu folder look saja.
- Menghasilkan beberapa tingkat kekuatan (`Soft`, `Standard`, `Strong`) dan varian rasa dari satu resep dasar secara konsisten.
- Memeriksa kualitas matematis tiap file `.cube` secara otomatis (nilai finite di rentang `0..1` dan kurva abu-abu yang monotonik tanpa inversi tonal) sebelum dicoba di Resolve.
- Mengekspor ulang seluruh pack ke grid 65 titik untuk kebutuhan mastering jika ukuran file lebih besar tidak menjadi masalah.
- Mengonversi seluruh koleksi `.cube` menjadi preset `.xmp` native Adobe Lightroom Mobile (`crs:Version="11.3"`, `ProcessVersion="11.0"`) yang kompatibel 100% pada foto **JPG/HEIC** maupun **RAW/DNG** dalam satu perintah.

---

## Instalasi Skill

### 1. Pasang untuk AI Coding Agent

Clone repositori ini lalu salin folder `creative-lut-rec709/` ke direktori skill yang dibaca agent kamu:

```bash
git clone https://github.com/blazertooth-99/LUT-agent-skill.git
```

Salin folder `creative-lut-rec709/` ke salah satu lokasi berikut sesuai agent yang dipakai:

| Agent / Tool | Lokasi folder skill (per project) |
| :--- | :--- |
| Antigravity / generic agent | `.agents/skills/creative-lut-rec709/` |
| Gemini CLI | `.gemini/skills/creative-lut-rec709/` |
| Claude Code | `.claude/skills/creative-lut-rec709/` |

Setelah tersalin, kamu bisa meminta agent untuk menambah look baru ke `scripts/looks.mjs`, menyesuaikan warna dari resep yang sudah ada, atau membangun ulang pack.

### 2. Jalankan Generator Secara Lokal

Kebutuhan minimal hanya **Node.js 18+**. Paket `sharp` bersifat opsional dan hanya diperlukan bila kamu ingin merender ulang gambar preview PNG.

```bash
cd creative-lut-rec709

# Bangun seluruh pack (23 folder, 143 file .cube 33-point, validasi)
node scripts/build-pack.mjs --out ../Lancea_LUT_Pack_Rec709

# Bangun ulang satu look saja setelah mengedit scripts/looks.mjs
node scripts/build-pack.mjs --out ../Lancea_LUT_Pack_Rec709 --only 03_Portra_400

# Bangun versi 65-point tanpa merender preview PNG
node scripts/build-pack.mjs --out ../Lancea_LUT_Pack_65 --size 65 --no-previews

# Konversi seluruh .cube (Pack 1 & Pack 2) menjadi preset .xmp Lightroom Mobile (jalankan dari root repo)
cd ..
node creative-lut-rec709/scripts/build-lightroom-mobile.mjs
```

Jika ingin merender ulang contact sheet di `_Previews/`, pasang `sharp` terlebih dahulu:

```bash
npm install sharp
```

---

## Tentang LUT Pack

Selain skill generator, repositori ini menyertakan **tiga arsip `.rar` terpisah** (dikompresi menggunakan RAR5 Solid agar masing-masing berada jauh di bawah batas 100 MB GitHub sehingga dapat langsung diunduh tanpa Git LFS). Ketiga folder hasil ekstrak (`Lancea_LUT_Pack_Rec709/`, `Lancea_LUT_Pack_2_Rec709/`, dan `Lancea_LUT_Pack_LightRoomMobile/`) dimasukkan ke `.gitignore` agar repositori tetap ringan dan bersih.

| Arsip Unduhan | Ukuran | Target Aplikasi | Isi Paket |
| :--- | :---: | :--- | :--- |
| [`Lancea_LUT_Pack_Rec709.rar`](Lancea_LUT_Pack_Rec709.rar) | **48.5 MB** | DaVinci Resolve / NLE (`.cube`) | **143 file `Lancea_*Rec709.cube`** dalam **23 folder** look hasil generator `creative-lut-rec709` |
| [`Lancea_LUT_Pack_2_Rec709.rar`](Lancea_LUT_Pack_2_Rec709.rar) | **34.9 MB** | DaVinci Resolve / NLE (`.cube`) | **101 file `Lancea_*Rec709.cube`** dalam **13 folder** kategori tambahan (Digicam, Fuji, Cafe, Cinematic Viral, `13_LanceaLUT`) |
| [`Lancea_LUT_Pack_LightRoomMobile.rar`](Lancea_LUT_Pack_LightRoomMobile.rar) | **366 KB** | Adobe Lightroom Mobile & Desktop (`.xmp`) | **244 file preset `Lancea_*.xmp`** native + **2 file `.zip`** impor massal di `00_IMPORT_SEKALIGUS_ZIP/` |

| Spesifikasi Teknis | DaVinci Resolve (`.cube`) | Lightroom Mobile (`.xmp`) |
| :--- | :--- | :--- |
| Jumlah total | **244 file `Lancea_*Rec709.cube`** (36 folder) | **244 file `Lancea_*.xmp`** (36 folder kategori + 2 `.zip` siap impor sekaligus) |
| Arsitektur warna | Tabel 3D LUT 33³ (dan sebagian 16³ / 32³ / 64³ di `13_LanceaLUT`) | Native ACR `ProcessVersion 11.0`: kurva `ToneCurvePV2012` Master & R/G/B + 8-band HSL + Split Toning + Calibration |
| Domain & ruang warna | `0.0` – `1.0`, Display-referred Rec.709 Gamma 2.4 / sRGB | Kompatibel penuh untuk foto **JPG, HEIC, PNG**, maupun **RAW / DNG** |
| Pengaturan intensitas & edit | `Key > Key Output Gain` di node LUT | Slider **Amount** preset + seluruh slider Light, Curve, HSL & Color Grading terbuka untuk diedit |
| Lokasi setelah impor | Menu `LUTs` di halaman Color DaVinci Resolve | Menu **Presets > Yours > User Presets** di Lightroom Mobile |

> [!NOTE]
> Karena 3D LUT hanya memetakan warna dan kontras per piksel tanpa informasi spasial, efek seperti *film grain*, *halation*, dan *vignette* dapat ditambahkan melalui efek bawaan DaVinci Resolve atau tab **Effects** di Lightroom Mobile setelah menerapkan LUT/preset.

---

## Pack 1: `Lancea_LUT_Pack_Rec709`

Pack pertama berisi **143 file `.cube`** (`Lancea_<Look>_<NN>_<Varian>Rec709.cube`) dalam **23 folder look** yang dibangun dari generator `creative-lut-rec709`. Untuk folder `01` hingga `22`, setiap look membawa **6 variasi**:

1. `01_Standard` sebagai karakter utama (100%).
2. `02_Soft` pada kekuatan 60%, cocok untuk footage yang sudah kontras atau terang.
3. `03_Strong` pada kekuatan 130%, untuk tampilan yang lebih tegas.
4. Tiga variasi rasa khusus (`04`, `05`, `06`) yang menyesuaikan karakter masing-masing look, seperti versi lebih hangat, lebih dingin, pudar, atau kondisi cahaya redup.

Folder `23_Fujifilm_Simulations` berdiri sendiri dengan **11 simulasi film** berbeda dalam satu tempat.

### 1. Film Emulation & Analog

| Folder | Karakter Utama | Variasi Tersedia |
| :--- | :--- | :--- |
| `01_Kodachrome_64` | Slide film kontras padat, merah dan kuning kuat, langit biru dalam | Standard, Soft, Strong, Warm Sun, Faded Slide, Deep Blue Sky |
| `03_Portra_400` | Kontras lembut, skin tone peach, highlight pastel, hijau zaitun | Standard, Soft, Strong, Overexposed +1, Cool Shade, Golden |
| `04_Portra_800` | Lebih hangat dan jenuh dari Portra 400 dengan shadow ke arah teal | Standard, Soft, Strong, Low Light, Pushed +1, Warm Wedding |
| `11_Lomography` | Cross-process jenuh, highlight kuning kehijauan, shadow biru | Standard, Soft, Strong, Redscale, Purple Chrome, X-Pro Green |
| `12_Kodak_Portra_Standard` | Highlight emas hangat, hitam sedikit terangkat, hijau lembut | Standard, Soft, Strong, Faded, Sunny, Cool |
| `13_Elite_Chrome` | Slide E-6 cerah dan netral dingin dengan biru dan hijau kuat | Standard, Soft, Strong, Warm Chrome, Vivid Nature, Cross Chrome |
| `17_Vintage_Fox` | Retro hangat, shadow milky, highlight kekuningan pudar | Standard, Soft, Strong, 70s Sepia, Faded Polaroid, Rusty Orange |
| `18_Fast_Film` | Nuansa film ISO tinggi, kontras kasar, hitam terangkat kehijauan | Standard, Soft, Strong, Pushed, Low Light Cool, Doc Neutral |

### 2. Cinematic & Narrative

| Folder | Karakter Utama | Variasi Tersedia |
| :--- | :--- | :--- |
| `07_Filmmaker` | Look naratif seimbang, roll-off highlight halus, split teal-hangat tipis | Standard, Soft, Strong, Teal Orange, Warm Drama, Neutral Clean |
| `09_Road_Runner` | Kontras agresif, warna vivid, hitam tajam untuk aksi dan otomotif | Standard, Soft, Strong, Asphalt, Sunset Drive, Night Neon |
| `14_Brooklyn` | Urban dingin bernuansa beton, warna hangat diredam kecuali kulit | Standard, Soft, Strong, Concrete, Night Street, Warm Brick |
| `15_Hollywood` | Blockbuster teal dan orange, kontras kuat, highlight membulat | Standard, Soft, Strong, Action Blockbuster, Drama Desat, Golden Epic |
| `19_Dusk` | Nuansa senja, biru bergeser ke ungu, magenta halus, kulit tetap hangat | Standard, Soft, Strong, Blue Hour, Pink Dusk, Night Fall |

### 3. Portrait, Fashion & Lifestyle

| Folder | Karakter Utama | Variasi Tersedia |
| :--- | :--- | :--- |
| `02_Palm_Springs` | Cerah penuh cahaya matahari, langit cyan, warna tanah hangat | Standard, Soft, Strong, Pastel, Golden Hour, Pool Teal |
| `05_Fashion_Film` | Editorial kontras tajam, kulit cerah menonjol, warna latar ditahan | Standard, Soft, Strong, Cool Editorial, Warm Glow, Muted |
| `06_Nomad` | Travel film bernuansa bumi, hijau zaitun, biru berdebu | Standard, Soft, Strong, Desert, Highland, Dusty Matte |
| `08_Portrait_160` | Kontras rendah, warna kulit natural, highlight aman dari clipping | Standard, Soft, Strong, Bright Airy, Studio Neutral, Warm Skin |
| `20_Portrait` | Fokus pada kulit cerah dan lembut dengan latar belakang tenang | Standard, Soft, Strong, Bright Clean, Warm Golden, Moody Portrait |

### 4. Moody, Stylized & Social Aesthetic

| Folder | Karakter Utama | Variasi Tersedia |
| :--- | :--- | :--- |
| `10_Moody_Aqua` | Dingin ke arah aqua, hijau diredam, eksposur turun tipis, matte halus | Standard, Soft, Strong, Deep Ocean, Mint Fade, Warm Skin Aqua |
| `16_Creatives` | Art-house pudar, shadow indigo, highlight peach, hijau lembut | Standard, Soft, Strong, Pastel Dream, Indie Teal, Magenta Mood |
| `21_Lightroom_Aesthetic` | Matte terang ala preset Instagram, pastel hangat, hijau pudar | Standard, Soft, Strong, Cream Beige, Clean White, Peach Pastel |
| `22_Dark_Aesthetic` | Gelap dan moody, highlight diredam, warna desaturasi dengan kulit hangat | Standard, Soft, Strong, Dark Teal, Dark Brown, Noir |

### 5. Fujifilm Film Simulations

Folder `23_Fujifilm_Simulations` berisi 11 simulasi terpisah:

| # | File | Karakter |
| :---: | :--- | :--- |
| 01 | `Lancea_Fujifilm_01_Provia_StandardRec709.cube` | Standar serbaguna dengan kontras dan saturasi ringan |
| 02 | `Lancea_Fujifilm_02_Velvia_VividRec709.cube` | Kontras tinggi, merah, hijau, dan biru sangat jenuh untuk lanskap |
| 03 | `Lancea_Fujifilm_03_Astia_SoftRec709.cube` | Kontras halus, warna kulit lembut, biru dan hijau tetap segar |
| 04 | `Lancea_Fujifilm_04_Classic_ChromeRec709.cube` | Dokumenter, saturasi turun, shadow dingin, merah dan biru diredam |
| 05 | `Lancea_Fujifilm_05_Classic_NegativeRec709.cube` | Kontras tegas, kurva merah dan biru bergeser khas film negatif klasik |
| 06 | `Lancea_Fujifilm_06_Eterna_CinemaRec709.cube` | Kontras rendah, highlight lembut, saturasi rendah untuk sinema |
| 07 | `Lancea_Fujifilm_07_Eterna_Bleach_BypassRec709.cube` | Kontras tinggi dengan saturasi sangat rendah, nuansa metalik |
| 08 | `Lancea_Fujifilm_08_Pro_Neg_HiRec709.cube` | Potret studio dengan kontras sedikit lebih tajam dan kulit bersih |
| 09 | `Lancea_Fujifilm_09_Nostalgic_NegRec709.cube` | Hangat bernuansa amber di highlight dengan bayangan lembut |
| 10 | `Lancea_Fujifilm_10_Reala_AceRec709.cube` | Reproduksi warna netral dan seimbang dengan sedikit kehangatan kulit |
| 11 | `Lancea_Fujifilm_11_Acros_MonoRec709.cube` | Hitam putih berkarakter dengan kontras padat dan channel mix halus |

---

## Pack 2: `Lancea_LUT_Pack_2_Rec709`

Pack kedua berisi **101 file `.cube`** (`Lancea_*Rec709.cube`) yang dikelompokkan ke dalam **13 folder kategori**, mencakup estetika modern media sosial, kamera CCD/digicam, simulasi Dazzcam & Fujifilm, preset kafe/travel/portrait/landscape, look sinematik viral, serta koleksi tanda tangan **`13_LanceaLUT`** (35 LUT kustom eksklusif).

| # | Folder | Jumlah | Daftar LUT (`.cube`: `Lancea_<Nama>Rec709` · `.xmp`: `Lancea_<Nama>`) |
| :---: | :--- | :---: | :--- |
| 01 | `01_Dark_Aesthetic` | 5 | `Lancea_Cyber_Neon_Night`, `Lancea_Dark_Academia`, `Lancea_Dark_Mono_Cinematic`, `Lancea_Dark_Noir_Teal`, `Lancea_Midnight_Blue` |
| 02 | `02_Dazzcam_Inspired` | 4 | `Lancea_Dazz_135_NS`, `Lancea_Dazz_CCD_Flash`, `Lancea_Dazz_Classic_D`, `Lancea_Dazz_Night_Pop` |
| 03 | `03_Fuji_Film_Inspired` | 6 | `Lancea_Fuji_Classic_Neg`, `Lancea_Fuji_Eterna_Cinema`, `Lancea_Fuji_Pro_400H_Pastel`, `Lancea_Fuji_Provia_Natural`, `Lancea_Fuji_Superia_400`, `Lancea_Fuji_Velvia_Vivid` |
| 04 | `04_Digicam` | 4 | `Lancea_Digicam_CCD_2005`, `Lancea_Digicam_Compact_Cool`, `Lancea_Digicam_Flash_Snapshot`, `Lancea_Digicam_Y2K_Soft` |
| 05 | `05_Moody_Grain` | 4 | `Lancea_Moody_Blue_Hour`, `Lancea_Moody_Desat_Matte`, `Lancea_Moody_Forest`, `Lancea_Moody_Warm_Ember` |
| 06 | `06_Cozy_Cafe` | 5 | `Lancea_Brown_Sugar_Film`, `Lancea_Creamy_Matcha`, `Lancea_Golden_Hour_Cafe`, `Lancea_Rainy_Cafe_Window`, `Lancea_Warm_Latte` |
| 07 | `07_Retro` | 4 | `Lancea_Retro_70s_Sunburn`, `Lancea_Retro_80s_Kodachrome`, `Lancea_Retro_90s_Polaroid`, `Lancea_Retro_Faded_Magenta` |
| 08 | `08_Vintage` | 4 | `Lancea_Vintage_Kodak_Gold_200`, `Lancea_Vintage_Old_Photograph`, `Lancea_Vintage_Portra_Fade`, `Lancea_Vintage_Sepia_Warm` |
| 09 | `09_Portrait_Preset` | 6 | `Lancea_Portrait_Bright_Airy`, `Lancea_Portrait_Cinematic_Skin`, `Lancea_Portrait_Clean_Natural`, `Lancea_Portrait_Moody_Teal_Orange`, `Lancea_Portrait_Soft_Pastel_Matte`, `Lancea_Portrait_Warm_Glow` |
| 10 | `10_Landscape` | 6 | `Lancea_Landscape_Autumn_Warm`, `Lancea_Landscape_Golden_Hour`, `Lancea_Landscape_Misty_Forest`, `Lancea_Landscape_Moody_Mountain`, `Lancea_Landscape_Tropical_Ocean`, `Lancea_Landscape_Vivid_Nature` |
| 11 | `11_Travel` | 6 | `Lancea_Travel_Bali_Tropical`, `Lancea_Travel_City_Night_Lights`, `Lancea_Travel_Mediterranean_Sun`, `Lancea_Travel_Nordic_Cool`, `Lancea_Travel_Vibrant_Journal`, `Lancea_Travel_Warm_Film_Diary` |
| 12 | `12_Cinematic_Viral` | 12 | `Lancea_Aesthetic_Sunset_Orange_Pink`, `Lancea_Aesthetic_Vlog_Clean_Bright`, `Lancea_Cine_Bleach_Bypass`, `Lancea_Cine_Film_Noir_BW`, `Lancea_Cine_Golden_Hollywood`, `Lancea_Cine_Green_Teal_Sci_Fi`, `Lancea_Cine_Kodak_Vision_Warm`, `Lancea_Cine_Matte_Fade`, `Lancea_Cine_Neon_Noir_Night`, `Lancea_Cine_Netflix_Moody`, `Lancea_Cine_Pastel_Symmetry`, `Lancea_Cine_Teal_Orange_Blockbuster` |
| 13 | `13_LanceaLUT` | 35 | Koleksi tanda tangan 35 LUT kustom `Lancea_<CustomName>Rec709.cube` / `Lancea_<CustomName>.xmp` (mulai dari *CloudAiry*, *WarmVelvet*, *MidnightSlate*, *CrystalTeal*, *SunsetEmber*, hingga *PureCinema*) |

<details>
<summary>Lihat daftar lengkap 35 LUT kustom di <code>13_LanceaLUT</code></summary>

- `Lancea_AmberDaylightRec709.cube` (`Lancea_AmberDaylight.xmp`)
- `Lancea_ArcticShadowRec709.cube` (`Lancea_ArcticShadow.xmp`)
- `Lancea_AutumnCedarRec709.cube` (`Lancea_AutumnCedar.xmp`)
- `Lancea_CanyonGoldRec709.cube` (`Lancea_CanyonGold.xmp`)
- `Lancea_CleanSocialRec709.cube` (`Lancea_CleanSocial.xmp`)
- `Lancea_ClearSkyRec709.cube` (`Lancea_ClearSky.xmp`)
- `Lancea_CloudAiryRec709.cube` (`Lancea_CloudAiry.xmp`)
- `Lancea_CobaltNightRec709.cube` (`Lancea_CobaltNight.xmp`)
- `Lancea_CopperCineRec709.cube` (`Lancea_CopperCine.xmp`)
- `Lancea_CrystalTealRec709.cube` (`Lancea_CrystalTeal.xmp`)
- `Lancea_GlacierCoolRec709.cube` (`Lancea_GlacierCool.xmp`)
- `Lancea_GoldenBreezeRec709.cube` (`Lancea_GoldenBreeze.xmp`)
- `Lancea_HoneyGlowRec709.cube` (`Lancea_HoneyGlow.xmp`)
- `Lancea_IndigoDriftRec709.cube` (`Lancea_IndigoDrift.xmp`)
- `Lancea_LuminousSkinRec709.cube` (`Lancea_LuminousSkin.xmp`)
- `Lancea_MidnightSlateRec709.cube` (`Lancea_MidnightSlate.xmp`)
- `Lancea_MistyHarborRec709.cube` (`Lancea_MistyHarbor.xmp`)
- `Lancea_NordicBreezeRec709.cube` (`Lancea_NordicBreeze.xmp`)
- `Lancea_ObsidianMoodRec709.cube` (`Lancea_ObsidianMood.xmp`)
- `Lancea_OceanicBlueRec709.cube` (`Lancea_OceanicBlue.xmp`)
- `Lancea_PearlCoastRec709.cube` (`Lancea_PearlCoast.xmp`)
- `Lancea_PrimeNeutralRec709.cube` (`Lancea_PrimeNeutral.xmp`)
- `Lancea_PureCinemaRec709.cube` (`Lancea_PureCinema.xmp`)
- `Lancea_RusticAmberRec709.cube` (`Lancea_RusticAmber.xmp`)
- `Lancea_SatinEditorialRec709.cube` (`Lancea_SatinEditorial.xmp`)
- `Lancea_SilverMatteRec709.cube` (`Lancea_SilverMatte.xmp`)
- `Lancea_SoftDaylightRec709.cube` (`Lancea_SoftDaylight.xmp`)
- `Lancea_SteelTwilightRec709.cube` (`Lancea_SteelTwilight.xmp`)
- `Lancea_StormCinemaRec709.cube` (`Lancea_StormCinema.xmp`)
- `Lancea_SunlitIvoryRec709.cube` (`Lancea_SunlitIvory.xmp`)
- `Lancea_SunsetEmberRec709.cube` (`Lancea_SunsetEmber.xmp`)
- `Lancea_TerraFilmRec709.cube` (`Lancea_TerraFilm.xmp`)
- `Lancea_TrueHorizonRec709.cube` (`Lancea_TrueHorizon.xmp`)
- `Lancea_VelvetBronzeRec709.cube` (`Lancea_VelvetBronze.xmp`)
- `Lancea_WarmVelvetRec709.cube` (`Lancea_WarmVelvet.xmp`)

</details>

---

## Pack 3: `Lancea_LUT_Pack_LightRoomMobile`

`Lancea_LUT_Pack_LightRoomMobile` menyatukan seluruh **244 LUT** dari `Lancea_LUT_Pack_Rec709` (143 LUT) dan `Lancea_LUT_Pack_2_Rec709` (101 LUT) ke dalam satu folder preset **`Lancea_*.xmp`** siap pakai untuk **Adobe Lightroom Mobile (Android & iOS/iPadOS)**, **Lightroom Desktop**, dan **Adobe Camera Raw (Photoshop)**.

### Keunggulan Format Preset `.xmp` Ini

- **100% Tampil di Daftar *User Presets* Lightroom Mobile (Android & iOS Gratis):** Menggunakan skema XMP native Lightroom (`Adobe XMP Core 5.6`, `crs:Version="11.3"`, `ProcessVersion="11.0"`, `crs:HasSettings="True"`), sehingga tidak disembunyikan oleh filter profil dan langsung muncul di **Presets > Yours > User Presets** begitu diimpor.
- **Kompatibel Penuh untuk Foto JPG/HEIC Maupun RAW/DNG:** Memakai `IncrementalTemperature`/`Tint`, `CameraProfile="Default Color"`, dan `LensProfileSetup="LensDefaults"` tanpa mengunci profil lensa kamera tertentu.
- **Ekstraksi Karakteristik 3D LUT Presisi Tanpa *Double-Counting*:** Setiap file `.cube` dianalisis secara matematis ke dalam kombinasi **Master + Per-Channel R/G/B Tone Curves (`ToneCurvePV2012*`)**, **Basic 2012 Tone**, **8-Band HSL Color Mixer**, **Split Toning**, dan **Camera Calibration** (termasuk deteksi otomatis B&W monokrom seperti *Fujifilm Acros Mono*).
- **Seluruh Slider Terbuka & Super Ringan (~4 KB per file):** Setelah memilih preset, kamu bisa melihat dan memodifikasi langsung kurva warna, HSL, maupun Exposure sesuai selera, serta ukuran arsip seluruh 244 preset sangat ringan (**355 KB**).

| Isi `Lancea_LUT_Pack_LightRoomMobile/` | Fungsi di Lightroom Mobile | Jumlah File | Sumber Konversi |
| :--- | :--- | :---: | :--- |
| `00_IMPORT_SEKALIGUS_ZIP/Lancea_LUT_Pack_1_Rec709_ALL.zip` | **Impor 1-klik** seluruh 143 preset Pack 1 ke *User Presets* | **1 `.zip` (143 `.xmp`)** | `Lancea_LUT_Pack_Rec709` |
| `00_IMPORT_SEKALIGUS_ZIP/Lancea_LUT_Pack_2_Rec709_ALL.zip` | **Impor 1-klik** seluruh 101 preset Pack 2 ke *User Presets* | **1 `.zip` (101 `.xmp`)** | `Lancea_LUT_Pack_2_Rec709` |
| `Lancea_LUT_Pack_1_Rec709/01_Kodachrome_64` s/d `23_Fujifilm_Simulations` | File `Lancea_*.xmp` per kategori jika ingin memilih preset tertentu saja | **143 `.xmp`** | `Lancea_LUT_Pack_Rec709` |
| `Lancea_LUT_Pack_2_Rec709/01_Dark_Aesthetic` s/d `13_LanceaLUT` | File `Lancea_*.xmp` per kategori tambahan | **101 `.xmp`** | `Lancea_LUT_Pack_2_Rec709` |
| `_daftar_preset.json` | Manifest JSON daftar 244 preset & ringkasan parameter | **1 `.json`** | — |

---

## Cara Pasang di DaVinci Resolve (After CST Out)

Semua LUT di repositori ini adalah **end look LUT** untuk sinyal display-referred Rec.709 atau sRGB. Urutan node serial yang disarankan di halaman Color:

```mermaid
flowchart LR
    A["Camera Log Footage"] --> B["Node 1: Primaries & WB (Log/DWG)"]
    B --> C["Node 2: CST Out (Rec.709 / sRGB)"]
    C --> D["Node 3: Fine Balance"]
    D --> E["Node 4: Look LUT (.cube)"]
    E --> F["Node 5: Grain / Halation / Vignette"]
```

> [!WARNING]
> Jangan pasang LUT ini langsung ke footage log (S-Log3, C-Log, V-Log, D-Log, LogC) sebelum konversi CST Out. Menerapkan display-referred LUT pada sinyal log membuat bayangan tetap pudar dan warna bergeser tidak wajar.

### Langkah Pemasangan

1. **Unduh & Ekstrak LUT ke folder DaVinci Resolve**
   - Unduh [`Lancea_LUT_Pack_Rec709.rar`](Lancea_LUT_Pack_Rec709.rar) dan/atau [`Lancea_LUT_Pack_2_Rec709.rar`](Lancea_LUT_Pack_2_Rec709.rar), lalu ekstrak menggunakan WinRAR / 7-Zip untuk mendapatkan folder `Lancea_LUT_Pack_Rec709/` dan `Lancea_LUT_Pack_2_Rec709/`.
   - Di DaVinci Resolve, buka **Project Settings > Color Management > Lookup Tables**, lalu klik **Open LUT Folder**.
   - Salin folder `Lancea_LUT_Pack_Rec709` dan `Lancea_LUT_Pack_2_Rec709` ke dalam folder LUT Resolve tersebut.
   - Kembali ke jendela Project Settings dan klik **Update Lists**, lalu **Save**.

2. **Atur Color Management Project**
   - **Color science:** `DaVinci YRGB`
   - **Timeline color space:** `Rec.709 Gamma 2.4` (atau `Rec.709-A` bila bekerja di macOS untuk konsistensi QuickTime)
   - **3D Lookup table interpolation:** `Tetrahedral`

3. **Siapkan Node CST Out**
   - Pada node konversi, tambahkan efek **Color Space Transform** dari OpenFX.
   - Isi **Input Color Space** dan **Input Gamma** sesuai profil kamera kamu (atau `DaVinci Wide Gamut` / `DaVinci Intermediate` jika kamu memakai node CST In terlebih dahulu).
   - Isi **Output Color Space:** `Rec.709` dan **Output Gamma:** `Gamma 2.4` (atau `sRGB`).
   - Aktifkan **Tone Mapping Method:** `DaVinci` dan **Saturation Compression** agar warna jenuh tidak pecah saat masuk ke Rec.709.

4. **Terapkan Look LUT Setelah CST Out**
   - Buat serial node baru (`Alt + S` / `Option + S`) tepat di kanan node CST Out (atau setelah node fine balance).
   - Klik kanan node tersebut > **LUTs** > pilih folder `Lancea_LUT_Pack_Rec709` atau `Lancea_LUT_Pack_2_Rec709` dan file `Lancea_*Rec709.cube` yang diinginkan.

5. **Sesuaikan Intensitas & Finishing**
   - Jika tampilan terlalu kuat, buka panel **Key** di bawah viewer lalu turunkan **Key Output Gain** (misalnya ke `0.60`), atau ganti file ke varian `02_Soft`.
   - Bila butuh nuansa film analog yang lebih utuh, tambahkan serial node baru setelah node LUT untuk **Film Grain**, **Halation**, atau **Vignette**.

> [!TIP]
> Seimbangkan eksposur dan white balance terlebih dahulu sebelum menilai hasil LUT. Setiap resep dirancang untuk klip Rec.709 dengan eksposur dan white balance yang sudah netral.

---

## Cara Pasang & Aplikasi di Lightroom Mobile

Panduan ini berlaku untuk **Adobe Lightroom Mobile** di **Android** maupun **iOS / iPadOS** (juga kompatibel di Lightroom Desktop & Photoshop Camera Raw).

```mermaid
flowchart LR
    A["Unduh & Ekstrak Lancea_LUT_Pack_LightRoomMobile.rar"] --> B["Pilih ZIP di 00_IMPORT_SEKALIGUS_ZIP atau File .xmp"]
    B --> C["Lightroom Mobile: Presets > Yours > ⋯ > Import Presets"]
    C --> D["Buka User Presets, Pilih Preset Lancea_* & Atur Amount"]
    D --> E["Sesuaikan Exposure/WB & Tambah Grain/Vignette"]
```

### A. Langkah Pemasangan (Import Preset ke Lightroom Mobile)

1. **Unduh & Ekstrak Arsip**
   - Unduh [`Lancea_LUT_Pack_LightRoomMobile.rar`](Lancea_LUT_Pack_LightRoomMobile.rar) (**366 KB**) ke HP atau PC kamu, lalu ekstrak:
     - **Android:** Gunakan aplikasi **RAR** atau **ZArchiver**.
     - **iOS / iPadOS:** Gunakan aplikasi **iZip**, **Documents**, atau ekstrak di PC/Mac lalu kirim ke aplikasi **Files**.
     - **Windows / macOS:** Gunakan **WinRAR**, **7-Zip**, atau **The Unarchiver**.

2. **Metode 1 — Import Sekaligus via File `.zip` Siap Pakai (Paling Cepat & Disarankan)**
   Di dalam hasil ekstrak sudah tersedia folder **`00_IMPORT_SEKALIGUS_ZIP/`** berisi dua file `.zip` siap impor (`Lancea_LUT_Pack_1_Rec709_ALL.zip` dan `Lancea_LUT_Pack_2_Rec709_ALL.zip`):
   - Buka aplikasi **Adobe Lightroom Mobile** dan buka satu foto apa saja (JPG atau RAW) di ruang edit.
   - Geser toolbar bawah ke menu **Presets** (*Preset*, ikon dua lingkaran bertumpuk).
   - Pilih tab **Yours** (*Milik Anda*), ketuk ikon titik tiga **`⋯`** di pojok kanan atas panel Preset > pilih **Import Presets** (*Impor Preset*).
   - Masuk ke folder `Lancea_LUT_Pack_LightRoomMobile/00_IMPORT_SEKALIGUS_ZIP/`, lalu pilih **`Lancea_LUT_Pack_1_Rec709_ALL.zip`** atau **`Lancea_LUT_Pack_2_Rec709_ALL.zip`**.
   - Seluruh preset akan langsung masuk dan tampil di dalam daftar **User Presets** (*Preset Pengguna*) terurut rapi dengan awalan `Lancea_` (misal `Lancea_Kodachrome64_01_Standard`, `Lancea_Portra400_01_Standard`, `Lancea_Warm_Latte`, dst.).

3. **Metode 2 — Import File `.xmp` Pilihan Secara Langsung (Per Kategori)**
   - Buka foto di **Lightroom Mobile** > menu **Presets** > tab **Yours** > ketuk **`⋯`** > **Import Presets**.
   - Masuk ke folder kategori yang diinginkan di `Lancea_LUT_Pack_LightRoomMobile/Lancea_LUT_Pack_1_Rec709/<kategori>/` atau `Lancea_LUT_Pack_2_Rec709/<kategori>/`.
   - Pilih satu atau beberapa file **`Lancea_*.xmp`** sekaligus > ketuk **Select / Open**.
   - Buka grup **User Presets** di tab **Yours** untuk melihat dan memakai preset yang baru diimpor *(tips: kamu bisa menekan lama / mengetuk `⋯` di samping preset untuk memindahkannya ke grup folder kustom buatanmu sendiri di Lightroom Mobile)*.

### B. Cara Pengaplikasian & Tips Grading di Lightroom Mobile

1. **Kompatibel Langsung pada Foto JPG / HEIC / PNG maupun RAW / DNG**
   - Setiap preset menggunakan profil warna netral (`Default Color`) dan pengaturan lensa default (`LensDefaults`), sehingga langsung bekerja mulus baik pada foto kamera HP (**JPG / HEIC**) maupun file kamera **RAW / DNG**.

2. **Terapkan Preset dari *User Presets* & Atur Intensitas**
   - Buka foto > menu **Presets** > tab **Yours** > buka **User Presets**.
   - Ketuk nama preset (misalnya `Lancea_Portra400_01_Standard` atau `Lancea_Warm_Latte`) untuk melihat perubahan warna secara langsung.
   - Bila versi Lightroom Mobile kamu mendukung slider intensitas preset, **ketuk sekali lagi pada preset yang aktif** untuk menyesuaikan kekuatan efeknya, atau pilih varian `02_Soft` (lebih lembut) / `03_Strong` (lebih kuat) pada seri Pack 1.
   - Ketuk tanda centang **`✓`** untuk menerapkan preset.

3. **Sesuaikan Exposure & White Balance dengan Mudah**
   - Karena seluruh karakteristik LUT diterjemahkan ke dalam slider native Lightroom (*Light*, *Curve*, *Color/Temp/Tint*, *Color Mix/HSL*, dan *Color Grading*), kamu bebas membuka tab **Light** untuk menyesuaikan **Exposure** sesuai terang-gelapnya fotomu, atau tab **Color** untuk menggeser **Temp / Tint** bila pencahayaan asli terlalu kuning atau kebiruan.

4. **Tambahkan Efek Film Analog (Grain & Vignette)**
   - Buka tab **Effects** (*Efek*) di Lightroom Mobile:
     - Tambahkan **Grain** sekitar `15` – `30` (*Size* `25`, *Roughness* `50`) untuk memberi tekstur seluloid pada seri *Kodachrome*, *Portra*, *Fujifilm*, atau *Digicam*.
     - Tambahkan sedikit **Vignette** (`-10` s/d `-20`, *Feather* `65`+) untuk memusatkan fokus pada subjek.

5. **Salin Preset ke Banyak Foto Sekaligus (Batch Copy-Paste)**
   - Setelah satu foto selesai diatur, ketuk ikon **`⋯`** di pojok kanan atas layar > pilih **Copy Settings** (*Salin Pengaturan*, pastikan bagian *Profile / Preset* ikut dicentang) > ketuk **`✓`**.
   - Kembali ke tampilan grid album, tahan satu foto lalu pilih foto-foto lainnya > ketuk **`⋯`** > pilih **Paste Settings** (*Tempel Pengaturan*).

---

## Struktur Repositori

```text
LUT-agent-skill/
├── .gitignore                              # Mengabaikan folder hasil ekstrak Lancea_LUT_Pack_*
├── README.md
├── Preview/                                # Sample showcase Before/After + kurva warna Top 5 Editor's Picks
│   ├── 01_Kodak_Portra_400.jpg
│   ├── 02_Kodachrome_64.jpg
│   ├── 03_Fujifilm_Classic_Negative.jpg
│   ├── 04_Hollywood_Teal_Orange.jpg
│   └── 05_Cozy_Cafe_Warm_Latte.jpg
├── Lancea_LUT_Pack_Rec709.rar              # Arsip RAR5 Pack 1 untuk DaVinci Resolve (48.5 MB, 143 file Lancea_*Rec709.cube)
├── Lancea_LUT_Pack_2_Rec709.rar            # Arsip RAR5 Pack 2 untuk DaVinci Resolve (34.9 MB, 101 file Lancea_*Rec709.cube)
├── Lancea_LUT_Pack_LightRoomMobile.rar     # Arsip RAR5 Preset Lightroom Mobile (366 KB, 244 file Lancea_*.xmp + 2 bulk .zip)
└── creative-lut-rec709/                    # Agent skill & generator Node.js
    ├── SKILL.md
    ├── PACK_README.md
    └── scripts/
        ├── lut-engine.mjs
        ├── looks.mjs
        ├── build-pack.mjs
        └── build-lightroom-mobile.mjs
```

---

## Credits

- **Made by:** **Lancea** ([@blazertooth-99](https://github.com/blazertooth-99))
- **AI Agent:** Co-built, packaged & documented with **Gemini AI Agent**
