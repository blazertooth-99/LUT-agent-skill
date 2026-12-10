# LUT Agent Skill, Rec.709 Creative LUT Pack & Lightroom Mobile Presets

> **Made by [Lancea](https://github.com/blazertooth-99)** · Co-built & documented with **Gemini AI Agent**

Repository ini berisi agent skill `creative-lut-rec709` untuk membuat, memodifikasi, dan mengonversi 3D LUT `.cube` ke preset Adobe Lightroom Mobile (`.xmp`), serta tiga paket siap pakai berisi **244 LUT / Preset** (**36 folder kategori**): dua pack `.cube` (`LUT_Pack_Rec709` dan `LUT_Pack_2_Rec709`) untuk DaVinci Resolve (setelah node CST Out ke Rec.709 / sRGB) dan satu pack gabungan `.xmp` (`LUT_Pack_LightRoomMobile`) untuk Adobe Lightroom Mobile (Android & iOS) maupun Lightroom Desktop / Camera Raw.

![LUT Count](https://img.shields.io/badge/LUTs%20%26%20Presets-244%20looks-111827?style=flat-square)
![Looks](https://img.shields.io/badge/Folders-36%20categories-1f2937?style=flat-square)
![Format](https://img.shields.io/badge/DaVinci%20Resolve-.cube%2033%20%26%2065--point-0f766e?style=flat-square)
![Lightroom Mobile](https://img.shields.io/badge/Lightroom%20Mobile-244%20.xmp%20Presets-0284c7?style=flat-square)
![Color Space](https://img.shields.io/badge/Target-Rec.709%20%2F%20sRGB-b45309?style=flat-square)
![Runtime](https://img.shields.io/badge/Generator-Node.js%2018%2B-374151?style=flat-square)
![Made by](https://img.shields.io/badge/Made%20by-Lancea-4f46e5?style=flat-square)
![AI Agent](https://img.shields.io/badge/AI%20Agent-Gemini-2563eb?style=flat-square)

[Visual Showcase (Top 5 Picks)](#visual-showcase--top-5-editors-picks) · [Tentang Skill](#tentang-skill) · [Kegunaan Skill](#kegunaan-skill) · [Instalasi Skill](#instalasi-skill) · [Tentang LUT Pack](#tentang-lut-pack) · [Pack 1: LUT_Pack_Rec709](#pack-1-lut_pack_rec709) · [Pack 2: LUT_Pack_2_Rec709](#pack-2-lut_pack_2_rec709) · [Pack 3: LUT_Pack_LightRoomMobile](#pack-3-lut_pack_lightroommobile) · [Cara Pasang di DaVinci Resolve](#cara-pasang-di-davinci-resolve-after-cst-out) · [Cara Pasang & Aplikasi di Lightroom Mobile](#cara-pasang--aplikasi-di-lightroom-mobile) · [Credits](#credits)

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

| # | Top Pick Look | Karakter Utama | File DaVinci Resolve (`.cube`) | Grup & Preset Lightroom Mobile (`.xmp`) |
| :---: | :--- | :--- | :--- | :--- |
| **01** | **Kodak Portra 400** | Peach skin lembut, highlight pastel, hijau olive | `LUT_Pack_Rec709/03_Portra_400/Portra400_01_Standard.cube` | `P1 - 03 Portra 400` → `Portra400_01_Standard.xmp` |
| **02** | **Kodachrome 64** | Kontras slide padat, merah/kuning kuat, langit cobalt | `LUT_Pack_Rec709/01_Kodachrome_64/Kodachrome64_01_Standard.cube` | `P1 - 01 Kodachrome 64` → `Kodachrome64_01_Standard.xmp` |
| **03** | **Fujifilm Classic Neg** | Kontras street tegas, amber hangat & shadow cyan | `LUT_Pack_Rec709/23_Fujifilm_Simulations/Fujifilm_05_Classic_Negative.cube` | `P1 - 23 Fujifilm Simulations` → `Fujifilm_05_Classic_Negative.xmp` |
| **04** | **Hollywood Blockbuster** | Split-tone teal & golden amber, skin-tone aman | `LUT_Pack_Rec709/15_Hollywood/Hollywood_04_Action_Blockbuster.cube` | `P1 - 15 Hollywood` → `Hollywood_04_Action_Blockbuster.xmp` |
| **05** | **Cozy Cafe: Warm Latte** | Lifted mocha matte, krem karamel hangat | `LUT_Pack_2_Rec709/06_Cozy_Cafe/Warm_Latte_709.cube` | `P2 - 06 Cozy Cafe` → `Warm_Latte_709.xmp` |

> **Masih ada 239 variasi warna lainnya!** Kelima sampel di atas baru sebagian kecil dari total **244 LUT & Preset** (mulai dari *Portra 800*, *Velvia*, *Eterna*, *Dazzcam CCD*, *Digicam Y2K*, *Moody Aqua*, *Cine Netflix*, hingga *35 koleksi ThreadLUT*) yang bisa langsung kamu unduh di bagian [**Tentang LUT Pack**](#tentang-lut-pack).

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
| [`scripts/build-lightroom-mobile.mjs`](creative-lut-rec709/scripts/build-lightroom-mobile.mjs) | Konverter seluruh file `.cube` (Pack 1 & Pack 2) menjadi preset `.xmp` Lightroom Mobile (`crs:Look` / `RGBTable` 32³) beserta arsip `.zip` siap impor |

---

## Kegunaan Skill

Skill ini dipakai saat kamu ingin memproduksi atau menyempurnakan LUT lewat AI coding agent maupun langsung dari terminal:

- Membuat resep look `.cube` baru dari deskripsi warna, referensi film analog, atau gaya grading tertentu tanpa menulis ulang kode engine.
- Memodifikasi LUT yang sudah ada, misalnya meredam saturasi hijau, mengangkat black level, atau menghangatkan skin tone, lalu membangun ulang satu folder look saja.
- Menghasilkan beberapa tingkat kekuatan (`Soft`, `Standard`, `Strong`) dan varian rasa dari satu resep dasar secara konsisten.
- Memeriksa kualitas matematis tiap file `.cube` secara otomatis (nilai finite di rentang `0..1` dan kurva abu-abu yang monotonik tanpa inversi tonal) sebelum dicoba di Resolve.
- Mengekspor ulang seluruh pack ke grid 65 titik untuk kebutuhan mastering jika ukuran file lebih besar tidak menjadi masalah.
- Mengonversi seluruh koleksi `.cube` menjadi preset `.xmp` Adobe Lightroom Mobile (dengan 3D `RGBTable` 32³ tersemat dan validasi *round-trip* 16-bit) dalam satu perintah.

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

Selain skill generator, repositori ini menyertakan **tiga arsip `.rar` terpisah** (dikompresi menggunakan RAR5 Solid agar masing-masing berada jauh di bawah batas 100 MB GitHub sehingga dapat langsung diunduh tanpa Git LFS). Ketiga folder hasil ekstrak (`LUT_Pack_Rec709/`, `LUT_Pack_2_Rec709/`, dan `LUT_Pack_LightRoomMobile/`) dimasukkan ke `.gitignore` agar repositori tetap ringan dan bersih.

| Arsip Unduhan | Ukuran | Target Aplikasi | Isi Paket |
| :--- | :---: | :--- | :--- |
| [`LUT_Pack_Rec709.rar`](LUT_Pack_Rec709.rar) | **48.6 MB** | DaVinci Resolve / NLE (`.cube`) | **143 file `.cube`** dalam **23 folder** look hasil generator `creative-lut-rec709` |
| [`LUT_Pack_2_Rec709.rar`](LUT_Pack_2_Rec709.rar) | **34.7 MB** | DaVinci Resolve / NLE (`.cube`) | **101 file `.cube`** dalam **13 folder** kategori tambahan (Digicam, Fuji, Cafe, Cinematic Viral, ThreadLUT) |
| [`LUT_Pack_LightRoomMobile.rar`](LUT_Pack_LightRoomMobile.rar) | **43.6 MB** | Adobe Lightroom Mobile & Desktop (`.xmp`) | **244 file preset `.xmp`** gabungan Pack 1 (`LUT_Pack_1_Rec709`) & Pack 2 (`LUT_Pack_2_Rec709`) dalam **36 folder** kategori |

| Spesifikasi Teknis | DaVinci Resolve (`.cube`) | Lightroom Mobile (`.xmp`) |
| :--- | :--- | :--- |
| Jumlah total | **244 file `.cube`** (36 folder) | **244 file `.xmp`** (36 grup preset `P1 - ...` & `P2 - ...`) |
| Resolusi grid 3D LUT | 33×33×33 & sebagian 32³ / 64³ / 65³ di `13_ThreadLUT` | 32×32×32 (`kMaxDivisions3D` Adobe DNG SDK `RGBTable` via interpolasi tetrahedral) |
| Domain & ruang warna | `0.0` – `1.0`, Display-referred Rec.709 Gamma 2.4 / sRGB | Display-referred sRGB / Rec.709 (kompatibel JPEG, HEIC, PNG, maupun RAW/DNG) |
| Pengaturan intensitas | `Key > Key Output Gain` di node LUT | Slider **Amount / Intensitas (`0%` – `200%`)** bawaan preset Lightroom |
| Interpolasi disarankan | Tetrahedral (setelah node CST Out) | Otomatis oleh mesin Adobe Camera Raw (`ProcessVersion 11.0`) |

> [!NOTE]
> Karena 3D LUT hanya memetakan warna dan kontras per piksel tanpa informasi spasial, efek seperti *film grain*, *halation*, dan *vignette* dapat ditambahkan melalui efek bawaan DaVinci Resolve atau tab **Effects** di Lightroom Mobile setelah menerapkan LUT/preset.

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

## Pack 3: `LUT_Pack_LightRoomMobile`

`LUT_Pack_LightRoomMobile` menyatukan seluruh **244 LUT** dari `LUT_Pack_Rec709` (143 LUT) dan `LUT_Pack_2_Rec709` (101 LUT) ke dalam satu folder preset **`.xmp`** siap pakai untuk **Adobe Lightroom Mobile (Android & iOS/iPadOS)**, **Lightroom Desktop**, dan **Adobe Camera Raw (Photoshop)**.

### Keunggulan Format Preset `.xmp` Ini

- **Bisa Diimpor Langsung di Lightroom Mobile Gratis:** Tidak memerlukan akun berbayar atau sinkronisasi cloud dari Lightroom Desktop.
- **3D LUT Tersemat sebagai Creative Look (`crs:RGBTable`):** Seluruh transformasi warna 3D LUT disematkan langsung di dalam tag `<crs:Look>` sesuai spesifikasi Adobe DNG SDK (`32×32×32`, 16-bit delta).
- **Semua Slider Edit Dasar Tetap Netral (`0`):** Berbeda dengan preset biasa yang mengubah angka *Exposure*, *Contrast*, *Temp/Tint*, atau *HSL*, seluruh slider pengeditan di Lightroom tetap berada di posisi `0`. Kamu bebas mengoreksi pencahayaan dan *white balance* foto tanpa merusak struktur warna LUT.
- **Mendukung Slider Intensitas (`0%` – `200%`):** Setiap preset mendukung pengaturan kekuatan efek secara halus langsung dari slider **Amount** di Lightroom Mobile.
- **Pengelompokan Grup Otomatis:** Saat diimpor, preset otomatis tersusun rapi ke dalam **36 grup kategori** dengan awalan `P1 - ...` (untuk Pack 1, 23 grup) dan `P2 - ...` (untuk Pack 2, 13 grup).

| Subfolder di `LUT_Pack_LightRoomMobile/` | Grup di Lightroom Mobile | Jumlah Preset | Sumber Konversi |
| :--- | :--- | :---: | :--- |
| `LUT_Pack_1_Rec709/01_Kodachrome_64` s/d `23_Fujifilm_Simulations` | `P1 - 01 Kodachrome 64` s/d `P1 - 23 Fujifilm Simulations` | **143 `.xmp`** | `LUT_Pack_Rec709` |
| `LUT_Pack_2_Rec709/01_Dark_Aesthetic` s/d `13_ThreadLUT` | `P2 - 01 Dark Aesthetic` s/d `P2 - 13 ThreadLUT` | **101 `.xmp`** | `LUT_Pack_2_Rec709` |
| `_daftar_preset.json` | — | Manifest JSON | Daftar pemetaan 244 preset & status validasi |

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
   - Unduh [`LUT_Pack_Rec709.rar`](LUT_Pack_Rec709.rar) dan/atau [`LUT_Pack_2_Rec709.rar`](LUT_Pack_2_Rec709.rar), lalu ekstrak menggunakan WinRAR / 7-Zip untuk mendapatkan folder `LUT_Pack_Rec709/` dan `LUT_Pack_2_Rec709/`.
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

## Cara Pasang & Aplikasi di Lightroom Mobile

Panduan ini berlaku untuk **Adobe Lightroom Mobile** di **Android** maupun **iOS / iPadOS** (juga kompatibel di Lightroom Desktop & Photoshop Camera Raw).

```mermaid
flowchart LR
    A["Unduh & Ekstrak LUT_Pack_LightRoomMobile.rar"] --> B["Pilih File .xmp atau Bungkus Folder ke .zip"]
    B --> C["Lightroom Mobile: Presets > Yours > ⋯ > Import Presets"]
    C --> D["Pilih Preset di Grup P1 / P2 & Atur Slider Amount"]
    D --> E["Sesuaikan Light/WB & Tambah Grain/Vignette"]
```

### A. Langkah Pemasangan (Import Preset ke Lightroom Mobile)

1. **Unduh & Ekstrak Arsip**
   - Unduh [`LUT_Pack_LightRoomMobile.rar`](LUT_Pack_LightRoomMobile.rar) ke HP atau PC kamu.
   - Ekstrak file `.rar` tersebut:
     - **Android:** Gunakan aplikasi **RAR** atau **ZArchiver**.
     - **iOS / iPadOS:** Gunakan aplikasi **iZip**, **Documents**, atau ekstrak di PC/Mac terlebih dahulu lalu kirim ke aplikasi **Files** (via AirDrop / kabel / Google Drive).
     - **Windows / macOS:** Gunakan **WinRAR**, **7-Zip**, atau **The Unarchiver**.

2. **Metode 1 — Import Sekaligus Banyak Preset via File `.zip` (Paling Cepat & Disarankan)**
   Lightroom Mobile mendukung impor ratusan file `.xmp` sekaligus dalam satu langkah apabila dikemas ke dalam format **`.zip`**:
   - Pilih satu folder kategori (misalnya `03_Portra_400`) atau seluruh folder `LUT_Pack_1_Rec709` / `LUT_Pack_2_Rec709`, lalu kompres menjadi file **`.zip`**:
     - *Di Android (ZArchiver):* Tahan folder > pilih **Compress to `*.zip`**.
     - *Di iOS (aplikasi Files):* Tahan folder > pilih **Compress** (*Kompres*).
     - *Di PC (opsional):* Klik kanan folder > **Compress to ZIP file** (atau jalankan `node creative-lut-rec709/scripts/build-lightroom-mobile.mjs` yang otomatis membuat file siap impor `00_IMPORT_SEKALIGUS_ZIP/LUT_Pack_1_Rec709_ALL.zip` dan `LUT_Pack_2_Rec709_ALL.zip`), lalu pindahkan file `.zip` ke HP.
   - Buka aplikasi **Adobe Lightroom Mobile** dan buka satu foto apa saja di ruang edit.
   - Geser menu bagian bawah ke kanan, ketuk **Presets** (*Preset*, ikon dua lingkaran bertumpuk).
   - Pilih tab **Yours** (*Milik Anda*), lalu ketuk ikon titik tiga **`⋯`** di pojok kanan atas panel Preset > pilih **Import Presets** (*Impor Preset*).
   - Pilih file **`.zip`** yang sudah dibuat. Lightroom akan otomatis mengimpor seluruh preset di dalamnya dan mengelompokkannya rapi ke dalam grup `P1 - ...` atau `P2 - ...`.

3. **Metode 2 — Import File `.xmp` Secara Langsung (Per Kategori / Pilihan)**
   - Buka foto apa saja di **Lightroom Mobile** > ketuk menu **Presets** > tab **Yours** > ketuk **`⋯`** > **Import Presets**.
   - Arahkan ke folder hasil ekstrak `LUT_Pack_LightRoomMobile/LUT_Pack_1_Rec709/<kategori>/` atau `LUT_Pack_2_Rec709/<kategori>/`.
   - Pilih satu atau beberapa file **`.xmp`** sekaligus (tahan satu file lalu centang file lainnya dalam folder tersebut) > ketuk **Select / Open**.
   - Preset langsung tersimpan secara permanen di akun/aplikasi Lightroom Mobile kamu di bawah grup kategorinya.

### B. Cara Pengaplikasian & Tips Grading di Lightroom Mobile

1. **Gunakan pada Foto Standar (JPEG / HEIC / PNG) atau RAW/DNG**
   - Seluruh preset berbasis ruang warna *display-referred* Rec.709 / sRGB, sehingga langsung bekerja akurat pada foto **JPEG / HEIC** dari kamera maupun smartphone, serta file **RAW / DNG** (disarankan profil dasar tetap `Adobe Color` atau `Camera Standard`, bukan profil flat/log mentah).

2. **Terapkan Preset & Atur Slider Intensitas (Amount `0` – `200`)**
   - Buka foto > buka menu **Presets** > tab **Yours** > ketuk salah satu grup (misalnya `P1 - 03 Portra 400` atau `P2 - 06 Cozy Cafe`).
   - Ketuk nama preset untuk melihat pratinjau langsung pada foto.
   - **Ketuk sekali lagi pada preset yang sedang aktif** untuk membuka **Slider Amount (Intensitas)**:
     - Geser ke **`50` – `75`** bila ingin tampilan lebih lembut dan natural (terutama untuk foto yang kontras aslinya sudah tinggi).
     - Biarkan di **`100`** untuk karakter standar sesuai resep LUT.
     - Geser di atas **`100` (hingga `200`)** untuk efek warna yang lebih dramatis, atau pilih varian `02 Soft` / `03 Strong` pada grup `P1`.
   - Ketuk tanda centang **`✓`** untuk menerapkan preset.

3. **Koreksi Exposure & White Balance Sesuai Kondisi Foto**
   - Karena LUT tertanam di lapisan *Creative Look* tanpa mengubah slider dasar, buka tab **Light** (*Cahaya*) dan **Color** (*Warna*) untuk menyeimbangkan foto:
     - Atur **Exposure**, **Highlights**, dan **Shadows** jika foto awal terlalu gelap (*underexposed*) atau terlalu terang (*overexposed*).
     - Atur **Temp** dan **Tint** jika *white balance* foto asli terlalu kuning (lampu indoor) atau terlalu kebiruan (bayangan siang hari) agar *skin tone* jatuh tepat pada karakter preset.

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
├── .gitignore                              # Mengabaikan folder hasil ekstrak LUT_Pack_Rec709, LUT_Pack_2_Rec709 & LUT_Pack_LightRoomMobile
├── README.md
├── Preview/                                # Sample showcase Before/After + kurva warna Top 5 Editor's Picks
│   ├── 01_Kodak_Portra_400.jpg
│   ├── 02_Kodachrome_64.jpg
│   ├── 03_Fujifilm_Classic_Negative.jpg
│   ├── 04_Hollywood_Teal_Orange.jpg
│   └── 05_Cozy_Cafe_Warm_Latte.jpg
├── LUT_Pack_Rec709.rar                     # Arsip RAR5 Pack 1 untuk DaVinci Resolve (48.6 MB, 143 file .cube)
├── LUT_Pack_2_Rec709.rar                   # Arsip RAR5 Pack 2 untuk DaVinci Resolve (34.7 MB, 101 file .cube)
├── LUT_Pack_LightRoomMobile.rar            # Arsip RAR5 Preset Lightroom Mobile (43.6 MB, 244 file .xmp)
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
