# LUT Agent Skill & Rec.709 Creative LUT Pack

Repository ini berisi dua hal: agent skill `creative-lut-rec709` untuk membuat dan memodifikasi 3D LUT `.cube` baru, serta paket siap pakai berisi 143 LUT (23 look) untuk DaVinci Resolve yang bekerja setelah node CST Out ke Rec.709 atau sRGB.

![LUT Count](https://img.shields.io/badge/LUTs-143%20files-111827?style=flat-square)
![Looks](https://img.shields.io/badge/Looks-23%20folders-1f2937?style=flat-square)
![Format](https://img.shields.io/badge/Format-.cube%2033--point-0f766e?style=flat-square)
![Color Space](https://img.shields.io/badge/Target-Rec.709%20%2F%20sRGB-b45309?style=flat-square)
![Runtime](https://img.shields.io/badge/Generator-Node.js%2018%2B-374151?style=flat-square)

[Tentang Skill](#tentang-skill) · [Kegunaan Skill](#kegunaan-skill) · [Instalasi Skill](#instalasi-skill) · [Tentang LUT Pack](#tentang-lut-pack) · [Kategori LUT](#kategori-lut) · [Cara Pasang di DaVinci Resolve](#cara-pasang-di-davinci-resolve-after-cst-out)

---

### Cuplikan Preview Pack

Setiap look di dalam pack sudah dilengkapi contact sheet di folder [`LUT_Pack_Rec709/_Previews/`](LUT_Pack_Rec709/_Previews/) yang menampilkan ColorChecker, rentang warna kulit, gradasi abu-abu, dan sapuan hue untuk setiap varian.

| Kodachrome 64 (6 varian) | Fujifilm Simulations (11 simulasi) |
| :---: | :---: |
| ![Preview Kodachrome 64](LUT_Pack_Rec709/_Previews/01_Kodachrome_64.png) | ![Preview Fujifilm Simulations](LUT_Pack_Rec709/_Previews/23_Fujifilm_Simulations.png) |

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
| [`SKILL.md`](creative-lut-rec709/SKILL.md) | Instruksi skill, daftar operasi warna, aturan color science, dan alur perbaikan resep |
| [`scripts/lut-engine.mjs`](creative-lut-rec709/scripts/lut-engine.mjs) | Implementasi 12 operasi warna, penulis `.cube`, dan parser trilinear untuk preview |
| [`scripts/looks.mjs`](creative-lut-rec709/scripts/looks.mjs) | Konfigurasi 23 resep look beserta variasi masing-masing |
| [`scripts/build-pack.mjs`](creative-lut-rec709/scripts/build-pack.mjs) | Generator folder, file `.cube`, `README.md` per folder, validasi, dan contact sheet PNG |

---

## Kegunaan Skill

Skill ini dipakai saat kamu ingin memproduksi atau menyempurnakan LUT lewat AI coding agent maupun langsung dari terminal:

- Membuat resep look `.cube` baru dari deskripsi warna, referensi film analog, atau gaya grading tertentu tanpa menulis ulang kode engine.
- Memodifikasi LUT yang sudah ada, misalnya meredam saturasi hijau, mengangkat black level, atau menghangatkan skin tone, lalu membangun ulang satu folder look saja.
- Menghasilkan beberapa tingkat kekuatan (`Soft`, `Standard`, `Strong`) dan varian rasa dari satu resep dasar secara konsisten.
- Memeriksa kualitas matematis tiap file `.cube` secara otomatis (nilai finite di rentang `0..1` dan kurva abu-abu yang monotonik tanpa inversi tonal) sebelum dicoba di Resolve.
- Mengekspor ulang seluruh pack ke grid 65 titik untuk kebutuhan mastering jika ukuran file lebih besar tidak menjadi masalah.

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
node scripts/build-pack.mjs --out ../LUT_Pack_Rec709

# Bangun ulang satu look saja setelah mengedit scripts/looks.mjs
node scripts/build-pack.mjs --out ../LUT_Pack_Rec709 --only 03_Portra_400

# Bangun versi 65-point tanpa merender preview PNG
node scripts/build-pack.mjs --out ../LUT_Pack_65 --size 65 --no-previews
```

Jika ingin merender ulang contact sheet di `_Previews/`, pasang `sharp` terlebih dahulu:

```bash
npm install sharp
```

---

## Tentang LUT Pack

Selain skill generator, repositori ini sudah menyertakan hasil build lengkap siap pakai di folder [`LUT_Pack_Rec709/`](LUT_Pack_Rec709/) dan arsip unduhan tunggal [`LUT_Pack_Rec709.zip`](LUT_Pack_Rec709.zip) (69.9 MB).

| Spesifikasi | Detail |
| :--- | :--- |
| Jumlah total | 143 file `.cube` dalam 23 folder look |
| Resolusi grid | 33x33x33 (standar look DaVinci Resolve) |
| Domain | `0.0` sampai `1.0` |
| Input & output | Display-referred Rec.709 Gamma 2.4 atau sRGB |
| Posisi di node tree | Setelah node CST Out |
| Interpolasi disarankan | Tetrahedral |

Untuk folder `01` hingga `22`, setiap look membawa **6 variasi**:

1. `01_Standard` sebagai karakter utama (100%).
2. `02_Soft` pada kekuatan 60%, cocok untuk footage yang sudah kontras atau terang.
3. `03_Strong` pada kekuatan 130%, untuk tampilan yang lebih tegas.
4. Tiga variasi rasa khusus (`04`, `05`, `06`) yang menyesuaikan karakter masing-masing look, seperti versi lebih hangat, lebih dingin, pudar, atau kondisi cahaya redup.

Folder `23_Fujifilm_Simulations` berdiri sendiri dengan **11 simulasi film** berbeda dalam satu tempat.

> [!NOTE]
> Semua resep dalam pack ini ditulis ulang dari nol berdasarkan deskripsi karakter masing-masing look dan bukan salinan dari file LUT pihak ketiga. Karena format `.cube` tidak memiliki informasi spasial, efek seperti film grain, halation, dan vignette perlu ditambahkan melalui efek bawaan DaVinci Resolve setelah node LUT.

---

## Kategori LUT

Ke-23 folder look dibagi ke dalam 5 kategori supaya lebih mudah memilih titik awal sesuai jenis footage.

### 1. Film Emulation & Analog

| Folder | Karakter Utama | Variasi Tersedia | Preview |
| :--- | :--- | :--- | :--- |
| [`01_Kodachrome_64`](LUT_Pack_Rec709/01_Kodachrome_64/) | Slide film kontras padat, merah dan kuning kuat, langit biru dalam | Standard, Soft, Strong, Warm Sun, Faded Slide, Deep Blue Sky | [Lihat](LUT_Pack_Rec709/_Previews/01_Kodachrome_64.png) |
| [`03_Portra_400`](LUT_Pack_Rec709/03_Portra_400/) | Kontras lembut, skin tone peach, highlight pastel, hijau zaitun | Standard, Soft, Strong, Overexposed +1, Cool Shade, Golden | [Lihat](LUT_Pack_Rec709/_Previews/03_Portra_400.png) |
| [`04_Portra_800`](LUT_Pack_Rec709/04_Portra_800/) | Lebih hangat dan jenuh dari Portra 400 dengan shadow ke arah teal | Standard, Soft, Strong, Low Light, Pushed +1, Warm Wedding | [Lihat](LUT_Pack_Rec709/_Previews/04_Portra_800.png) |
| [`11_Lomography`](LUT_Pack_Rec709/11_Lomography/) | Cross-process jenuh, highlight kuning kehijauan, shadow biru | Standard, Soft, Strong, Redscale, Purple Chrome, X-Pro Green | [Lihat](LUT_Pack_Rec709/_Previews/11_Lomography.png) |
| [`12_Kodak_Portra_Standard`](LUT_Pack_Rec709/12_Kodak_Portra_Standard/) | Highlight emas hangat, hitam sedikit terangkat, hijau lembut | Standard, Soft, Strong, Faded, Sunny, Cool | [Lihat](LUT_Pack_Rec709/_Previews/12_Kodak_Portra_Standard.png) |
| [`13_Elite_Chrome`](LUT_Pack_Rec709/13_Elite_Chrome/) | Slide E-6 cerah dan netral dingin dengan biru dan hijau kuat | Standard, Soft, Strong, Warm Chrome, Vivid Nature, Cross Chrome | [Lihat](LUT_Pack_Rec709/_Previews/13_Elite_Chrome.png) |
| [`17_Vintage_Fox`](LUT_Pack_Rec709/17_Vintage_Fox/) | Retro hangat, shadow milky, highlight kekuningan pudar | Standard, Soft, Strong, 70s Sepia, Faded Polaroid, Rusty Orange | [Lihat](LUT_Pack_Rec709/_Previews/17_Vintage_Fox.png) |
| [`18_Fast_Film`](LUT_Pack_Rec709/18_Fast_Film/) | Nuansa film ISO tinggi, kontras kasar, hitam terangkat kehijauan | Standard, Soft, Strong, Pushed, Low Light Cool, Doc Neutral | [Lihat](LUT_Pack_Rec709/_Previews/18_Fast_Film.png) |

### 2. Cinematic & Narrative

| Folder | Karakter Utama | Variasi Tersedia | Preview |
| :--- | :--- | :--- | :--- |
| [`07_Filmmaker`](LUT_Pack_Rec709/07_Filmmaker/) | Look naratif seimbang, roll-off highlight halus, split teal-hangat tipis | Standard, Soft, Strong, Teal Orange, Warm Drama, Neutral Clean | [Lihat](LUT_Pack_Rec709/_Previews/07_Filmmaker.png) |
| [`09_Road_Runner`](LUT_Pack_Rec709/09_Road_Runner/) | Kontras agresif, warna vivid, hitam tajam untuk aksi dan otomotif | Standard, Soft, Strong, Asphalt, Sunset Drive, Night Neon | [Lihat](LUT_Pack_Rec709/_Previews/09_Road_Runner.png) |
| [`14_Brooklyn`](LUT_Pack_Rec709/14_Brooklyn/) | Urban dingin bernuansa beton, warna hangat diredam kecuali kulit | Standard, Soft, Strong, Concrete, Night Street, Warm Brick | [Lihat](LUT_Pack_Rec709/_Previews/14_Brooklyn.png) |
| [`15_Hollywood`](LUT_Pack_Rec709/15_Hollywood/) | Blockbuster teal dan orange, kontras kuat, highlight membulat | Standard, Soft, Strong, Action Blockbuster, Drama Desat, Golden Epic | [Lihat](LUT_Pack_Rec709/_Previews/15_Hollywood.png) |
| [`19_Dusk`](LUT_Pack_Rec709/19_Dusk/) | Nuansa senja, biru bergeser ke ungu, magenta halus, kulit tetap hangat | Standard, Soft, Strong, Blue Hour, Pink Dusk, Night Fall | [Lihat](LUT_Pack_Rec709/_Previews/19_Dusk.png) |

### 3. Portrait, Fashion & Lifestyle

| Folder | Karakter Utama | Variasi Tersedia | Preview |
| :--- | :--- | :--- | :--- |
| [`02_Palm_Springs`](LUT_Pack_Rec709/02_Palm_Springs/) | Cerah penuh cahaya matahari, langit cyan, warna tanah hangat | Standard, Soft, Strong, Pastel, Golden Hour, Pool Teal | [Lihat](LUT_Pack_Rec709/_Previews/02_Palm_Springs.png) |
| [`05_Fashion_Film`](LUT_Pack_Rec709/05_Fashion_Film/) | Editorial kontras tajam, kulit cerah menonjol, warna latar ditahan | Standard, Soft, Strong, Cool Editorial, Warm Glow, Muted | [Lihat](LUT_Pack_Rec709/_Previews/05_Fashion_Film.png) |
| [`06_Nomad`](LUT_Pack_Rec709/06_Nomad/) | Travel film bernuansa bumi, hijau zaitun, biru berdebu | Standard, Soft, Strong, Desert, Highland, Dusty Matte | [Lihat](LUT_Pack_Rec709/_Previews/06_Nomad.png) |
| [`08_Portrait_160`](LUT_Pack_Rec709/08_Portrait_160/) | Kontras rendah, warna kulit natural, highlight aman dari clipping | Standard, Soft, Strong, Bright Airy, Studio Neutral, Warm Skin | [Lihat](LUT_Pack_Rec709/_Previews/08_Portrait_160.png) |
| [`20_Portrait`](LUT_Pack_Rec709/20_Portrait/) | Fokus pada kulit cerah dan lembut dengan latar belakang tenang | Standard, Soft, Strong, Bright Clean, Warm Golden, Moody Portrait | [Lihat](LUT_Pack_Rec709/_Previews/20_Portrait.png) |

### 4. Moody, Stylized & Social Aesthetic

| Folder | Karakter Utama | Variasi Tersedia | Preview |
| :--- | :--- | :--- | :--- |
| [`10_Moody_Aqua`](LUT_Pack_Rec709/10_Moody_Aqua/) | Dingin ke arah aqua, hijau diredam, eksposur turun tipis, matte halus | Standard, Soft, Strong, Deep Ocean, Mint Fade, Warm Skin Aqua | [Lihat](LUT_Pack_Rec709/_Previews/10_Moody_Aqua.png) |
| [`16_Creatives`](LUT_Pack_Rec709/16_Creatives/) | Art-house pudar, shadow indigo, highlight peach, hijau lembut | Standard, Soft, Strong, Pastel Dream, Indie Teal, Magenta Mood | [Lihat](LUT_Pack_Rec709/_Previews/16_Creatives.png) |
| [`21_Lightroom_Aesthetic`](LUT_Pack_Rec709/21_Lightroom_Aesthetic/) | Matte terang ala preset Instagram, pastel hangat, hijau pudar | Standard, Soft, Strong, Cream Beige, Clean White, Peach Pastel | [Lihat](LUT_Pack_Rec709/_Previews/21_Lightroom_Aesthetic.png) |
| [`22_Dark_Aesthetic`](LUT_Pack_Rec709/22_Dark_Aesthetic/) | Gelap dan moody, highlight diredam, warna desaturasi dengan kulit hangat | Standard, Soft, Strong, Dark Teal, Dark Brown, Noir | [Lihat](LUT_Pack_Rec709/_Previews/22_Dark_Aesthetic.png) |

### 5. Fujifilm Film Simulations

Folder [`23_Fujifilm_Simulations`](LUT_Pack_Rec709/23_Fujifilm_Simulations/) ([Preview sheet](LUT_Pack_Rec709/_Previews/23_Fujifilm_Simulations.png)) berisi 11 simulasi terpisah:

| # | File | Karakter |
| :---: | :--- | :--- |
| 01 | `Fujifilm_01_Provia_Standard.cube` | Standar serbaguna dengan kontras dan saturasi ringan |
| 02 | `Fujifilm_02_Velvia_Vivid.cube` | Kontras tinggi, merah, hijau, dan biru sangat jenuh untuk lanskap |
| 03 | `Fujifilm_03_Astia_Soft.cube` | Kontras halus, warna kulit lembut, biru dan hijau tetap segar |
| 04 | `Fujifilm_04_Classic_Chrome.cube` | Dokumenter, saturasi turun, shadow dingin, merah dan biru diredam |
| 05 | `Fujifilm_05_Classic_Negative.cube` | Kontras tegas, kurva merah dan biru bergeser khas film negatif klasik |
| 06 | `Fujifilm_06_Eterna_Cinema.cube` | Kontras rendah, highlight lembut, saturasi rendah untuk sinema |
| 07 | `Fujifilm_07_Eterna_Bleach_Bypass.cube` | Kontras tinggi dengan saturasi sangat rendah, nuansa metalik |
| 08 | `Fujifilm_08_Pro_Neg_Hi.cube` | Potret studio dengan kontras sedikit lebih tajam dan kulit bersih |
| 09 | `Fujifilm_09_Nostalgic_Neg.cube` | Hangat bernuansa amber di highlight dengan bayangan lembut |
| 10 | `Fujifilm_10_Reala_Ace.cube` | Reproduksi warna netral dan seimbang dengan sedikit kehangatan kulit |
| 11 | `Fujifilm_11_Acros_Mono.cube` | Hitam putih berkarakter dengan kontras padat dan channel mix halus |

<details>
<summary>Lihat preview tambahan (Portra 400, Hollywood, Lightroom Aesthetic, Dark Aesthetic)</summary>

| Portra 400 | Hollywood |
| :---: | :---: |
| ![Preview Portra 400](LUT_Pack_Rec709/_Previews/03_Portra_400.png) | ![Preview Hollywood](LUT_Pack_Rec709/_Previews/15_Hollywood.png) |

| Lightroom Aesthetic | Dark Aesthetic |
| :---: | :---: |
| ![Preview Lightroom Aesthetic](LUT_Pack_Rec709/_Previews/21_Lightroom_Aesthetic.png) | ![Preview Dark Aesthetic](LUT_Pack_Rec709/_Previews/22_Dark_Aesthetic.png) |

</details>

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

1. **Salin LUT ke folder DaVinci Resolve**
   - Unduh [`LUT_Pack_Rec709.zip`](LUT_Pack_Rec709.zip) lalu ekstrak, atau langsung gunakan folder `LUT_Pack_Rec709/` dari repositori ini.
   - Di DaVinci Resolve, buka **Project Settings > Color Management > Lookup Tables**, lalu klik **Open LUT Folder**.
   - Salin folder `01_Kodachrome_64` sampai `23_Fujifilm_Simulations` ke dalam folder tersebut (sebaiknya buat satu subfolder seperti `Rec709_Look_Pack` agar rapi).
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
   - Klik kanan node tersebut > **LUTs** > pilih folder dan file `.cube` yang diinginkan.

5. **Sesuaikan Intensitas & Finishing**
   - Jika tampilan terlalu kuat, buka panel **Key** di bawah viewer lalu turunkan **Key Output Gain** (misalnya ke `0.60`), atau ganti file ke varian `02_Soft`.
   - Bila butuh nuansa film analog yang lebih utuh, tambahkan serial node baru setelah node LUT untuk **Film Grain**, **Halation**, atau **Vignette**.

> [!TIP]
> Seimbangkan eksposur dan white balance terlebih dahulu sebelum menilai hasil LUT. Setiap resep dirancang untuk klip Rec.709 dengan eksposur dan white balance yang sudah netral.

---

## Struktur Repositori

```text
LUT-agent-skill/
├── README.md
├── LUT_Pack_Rec709.zip            # Paket unduhan tunggal (69.9 MB)
├── creative-lut-rec709/           # Agent skill & generator Node.js
│   ├── SKILL.md
│   ├── PACK_README.md
│   └── scripts/
│       ├── lut-engine.mjs
│       ├── looks.mjs
│       └── build-pack.mjs
└── LUT_Pack_Rec709/               # 23 folder look siap pakai (143 file .cube)
    ├── 01_Kodachrome_64/
    ├── ...
    ├── 23_Fujifilm_Simulations/
    ├── _Previews/                 # 23 contact sheet PNG
    ├── _Skill/
    ├── _validation.json
    └── README.md
```
