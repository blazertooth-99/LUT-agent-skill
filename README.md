# LUT Agent Skill & Rec.709 Creative LUT Pack

Repository ini berisi dua hal: agent skill `creative-lut-rec709` untuk membuat dan memodifikasi 3D LUT `.cube` baru, serta paket siap pakai berisi **244 LUT** (**36 folder**) dalam dua pack (`LUT_Pack_Rec709` dan `LUT_Pack_2_Rec709`) untuk DaVinci Resolve yang bekerja setelah node CST Out ke Rec.709 atau sRGB.

![LUT Count](https://img.shields.io/badge/LUTs-244%20files-111827?style=flat-square)
![Looks](https://img.shields.io/badge/Folders-36%20packs-1f2937?style=flat-square)
![Format](https://img.shields.io/badge/Format-.cube%2033%20%26%2065--point-0f766e?style=flat-square)
![Color Space](https://img.shields.io/badge/Target-Rec.709%20%2F%20sRGB-b45309?style=flat-square)
![Runtime](https://img.shields.io/badge/Generator-Node.js%2018%2B-374151?style=flat-square)

[Tentang Skill](#tentang-skill) · [Kegunaan Skill](#kegunaan-skill) · [Instalasi Skill](#instalasi-skill) · [Tentang LUT Pack](#tentang-lut-pack) · [Pack 1: LUT_Pack_Rec709](#pack-1-lut_pack_rec709) · [Pack 2: LUT_Pack_2_Rec709](#pack-2-lut_pack_2_rec709) · [Cara Pasang di DaVinci Resolve](#cara-pasang-di-davinci-resolve-after-cst-out)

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

Selain skill generator, repositori ini menyertakan arsip unduhan tunggal [`LUT_Pack_Rec709_All.rar`](LUT_Pack_Rec709_All.rar) (**83.7 MB**, RAR5 solid) yang berisi kedua paket LUT siap pakai: `LUT_Pack_Rec709` dan `LUT_Pack_2_Rec709`. Kedua folder hasil ekstrak dimasukkan ke `.gitignore` agar repositori tetap ringan.

| Spesifikasi | Detail |
| :--- | :--- |
| Arsip unduhan | [`LUT_Pack_Rec709_All.rar`](LUT_Pack_Rec709_All.rar) (83.7 MB) |
| Jumlah total | **244 file `.cube`** dalam **36 folder** (Pack 1: 143 LUT / 23 folder · Pack 2: 101 LUT / 13 folder) |
| Resolusi grid | 33x33x33 (standar look DaVinci Resolve) & sebagian 65x65x65 di `13_ThreadLUT` |
| Domain | `0.0` sampai `1.0` |
| Input & output | Display-referred Rec.709 Gamma 2.4 atau sRGB |
| Posisi di node tree | Setelah node CST Out |
| Interpolasi disarankan | Tetrahedral |

> [!NOTE]
> Karena format `.cube` tidak memiliki informasi spasial, efek seperti film grain, halation, dan vignette perlu ditambahkan melalui efek bawaan DaVinci Resolve setelah node LUT.

---

## Pack 1: `LUT_Pack_Rec709`

Pack pertama berisi **143 file `.cube`** dalam **23 folder look** yang dibangun dari generator `creative-lut-rec709`. Untuk folder `01` hingga `22`, setiap look membawa **6 variasi**:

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

---

## Pack 2: `LUT_Pack_2_Rec709`

Pack tambahan ini berisi **101 file `.cube`** yang dikelompokkan ke dalam **13 folder kategori**, mencakup estetika modern media sosial, kamera CCD/digicam, simulasi Dazzcam & Fujifilm, preset kafe/travel/portrait/landscape, look sinematik viral, serta koleksi `13_ThreadLUT` (`Thread_*.cube`).

| # | Folder | Jumlah | Daftar LUT / Karakter |
| :---: | :--- | :---: | :--- |
| 01 | `01_Dark_Aesthetic` | 5 | `Cyber_Neon_Night_709`, `Dark_Academia_709`, `Dark_Mono_Cinematic_709`, `Dark_Noir_Teal_709`, `Midnight_Blue_709` |
| 02 | `02_Dazzcam_Inspired` | 4 | `Dazz_135_NS_709`, `Dazz_CCD_Flash_709`, `Dazz_Classic_D_709`, `Dazz_Night_Pop_709` |
| 03 | `03_Fuji_Film_Inspired` | 6 | `Fuji_Classic_Neg_709`, `Fuji_Eterna_Cinema_709`, `Fuji_Pro_400H_Pastel_709`, `Fuji_Provia_Natural_709`, `Fuji_Superia_400_709`, `Fuji_Velvia_Vivid_709` |
| 04 | `04_Digicam` | 4 | `Digicam_CCD_2005_709`, `Digicam_Compact_Cool_709`, `Digicam_Flash_Snapshot_709`, `Digicam_Y2K_Soft_709` |
| 05 | `05_Moody_Grain` | 4 | `Moody_Blue_Hour_709`, `Moody_Desat_Matte_709`, `Moody_Forest_709`, `Moody_Warm_Ember_709` |
| 06 | `06_Cozy_Cafe` | 5 | `Brown_Sugar_Film_709`, `Creamy_Matcha_709`, `Golden_Hour_Cafe_709`, `Rainy_Cafe_Window_709`, `Warm_Latte_709` |
| 07 | `07_Retro` | 4 | `Retro_70s_Sunburn_709`, `Retro_80s_Kodachrome_709`, `Retro_90s_Polaroid_709`, `Retro_Faded_Magenta_709` |
| 08 | `08_Vintage` | 4 | `Vintage_Kodak_Gold_200_709`, `Vintage_Old_Photograph_709`, `Vintage_Portra_Fade_709`, `Vintage_Sepia_Warm_709` |
| 09 | `09_Portrait_Preset` | 6 | `Portrait_Bright_Airy_709`, `Portrait_Cinematic_Skin_709`, `Portrait_Clean_Natural_709`, `Portrait_Moody_Teal_Orange_709`, `Portrait_Soft_Pastel_Matte_709`, `Portrait_Warm_Glow_709` |
| 10 | `10_Landscape` | 6 | `Landscape_Autumn_Warm_709`, `Landscape_Golden_Hour_709`, `Landscape_Misty_Forest_709`, `Landscape_Moody_Mountain_709`, `Landscape_Tropical_Ocean_709`, `Landscape_Vivid_Nature_709` |
| 11 | `11_Travel` | 6 | `Travel_Bali_Tropical_709`, `Travel_City_Night_Lights_709`, `Travel_Mediterranean_Sun_709`, `Travel_Nordic_Cool_709`, `Travel_Vibrant_Journal_709`, `Travel_Warm_Film_Diary_709` |
| 12 | `12_Cinematic_Viral` | 12 | `Aesthetic_Sunset_Orange_Pink_709`, `Aesthetic_Vlog_Clean_Bright_709`, `Cine_Bleach_Bypass_709`, `Cine_Film_Noir_BW_709`, `Cine_Golden_Hollywood_709`, `Cine_Green_Teal_Sci_Fi_709`, `Cine_Kodak_Vision_Warm_709`, `Cine_Matte_Fade_709`, `Cine_Neon_Noir_Night_709`, `Cine_Netflix_Moody_709`, `Cine_Pastel_Symmetry_709`, `Cine_Teal_Orange_Blockbuster_709` |
| 13 | `13_ThreadLUT` | 35 | Koleksi 35 LUT `Thread_*.cube` (termasuk `Thread_airy`, `Thread_daylight neutral`, `Thread_warm`, `Thread_insta`, `Thread_insta2`, serta seri lokasi `Thread_*Rec709.cube`) |

<details>
<summary>Lihat daftar lengkap 35 LUT di <code>13_ThreadLUT</code></summary>

- `Thread_airy.cube`
- `Thread_AnonRec709.cube`
- `Thread_BayaganRec709.cube`
- `Thread_BayamonRec709.cube`
- `Thread_BukanaRec709.cube`
- `Thread_CamuyRec709.cube`
- `Thread_CoamoRec709.cube`
- `Thread_CocalRec709.cube`
- `Thread_ColoradoRec709.cube`
- `Thread_CruzRec709.cube`
- `Thread_CulebraRec709.cube`
- `Thread_CuyonRec709.cube`
- `Thread_daylight neutral.cube`
- `Thread_DeseadoRec709.cube`
- `Thread_DulceRec709.cube`
- `Thread_FajardoRec709.cube`
- `Thread_GrandeRec709.cube`
- `Thread_Guayo Rec709.cube`
- `Thread_GuraboRec709.cube`
- `Thread_IndioRec709.cube`
- `Thread_insta.cube`
- `Thread_insta2.cube`
- `Thread_JuanRec709.cube`
- `Thread_LimayRec709.cube`
- `Thread_LoizaRec709.cube`
- `Thread_MajadaRec709.cube`
- `Thread_MaltildeRec709.cube`
- `Thread_PastilloRec709.cube`
- `Thread_PlataRec709.cube`
- `Thread_SabanaRec709.cube`
- `Thread_SantoRec709.cube`
- `Thread_TanamaRec709.cube`
- `Thread_UsabonRec709.cube`
- `Thread_ViviRec709.cube`
- `Thread_warm.cube`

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

1. **Unduh & Ekstrak LUT ke folder DaVinci Resolve**
   - Unduh [`LUT_Pack_Rec709_All.rar`](LUT_Pack_Rec709_All.rar) lalu ekstrak menggunakan WinRAR / 7-Zip. Hasil ekstrak akan menghasilkan dua folder: `LUT_Pack_Rec709/` dan `LUT_Pack_2_Rec709/`.
   - Di DaVinci Resolve, buka **Project Settings > Color Management > Lookup Tables**, lalu klik **Open LUT Folder**.
   - Salin folder `LUT_Pack_Rec709` dan `LUT_Pack_2_Rec709` ke dalam folder LUT Resolve tersebut.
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
   - Klik kanan node tersebut > **LUTs** > pilih folder `LUT_Pack_Rec709` atau `LUT_Pack_2_Rec709` dan file `.cube` yang diinginkan.

5. **Sesuaikan Intensitas & Finishing**
   - Jika tampilan terlalu kuat, buka panel **Key** di bawah viewer lalu turunkan **Key Output Gain** (misalnya ke `0.60`), atau ganti file ke varian `02_Soft`.
   - Bila butuh nuansa film analog yang lebih utuh, tambahkan serial node baru setelah node LUT untuk **Film Grain**, **Halation**, atau **Vignette**.

> [!TIP]
> Seimbangkan eksposur dan white balance terlebih dahulu sebelum menilai hasil LUT. Setiap resep dirancang untuk klip Rec.709 dengan eksposur dan white balance yang sudah netral.

---

## Struktur Repositori

```text
LUT-agent-skill/
├── .gitignore                     # Mengabaikan folder hasil ekstrak LUT_Pack_Rec709 & LUT_Pack_2_Rec709
├── README.md
├── LUT_Pack_Rec709_All.rar        # Arsip unduhan gabungan Pack 1 & Pack 2 (83.7 MB, 244 file .cube)
└── creative-lut-rec709/           # Agent skill & generator Node.js
    ├── SKILL.md
    ├── PACK_README.md
    └── scripts/
        ├── lut-engine.mjs
        ├── looks.mjs
        └── build-pack.mjs
```
