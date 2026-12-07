# Laporan Build & Verifikasi — `STUDIO 45: The Groove Between`

Bounty: **Make the best point and click game** (`best-point-and-click-game-20261206-2000`)  
Link Bounty: https://make.fun/bounty/best-point-and-click-game-20261206-2000  
Folder Entry: `point-and-click-game-agy-20261207/`

---

## (a) Strategi dari Riset Judul & Kondisi Lapangan

Pengambilan data API kompetisi dilakukan pada `2026-12-07T09:24:27Z` (`16:24 WIB`):
- Total submission saat snapshot: **13.755** (`submissionsPassed`: **13.401**).
- Leaderboard bersifat **blind** (`metrics_withheld: true`, `entries: []` di endpoint `/leaderboard`): rank, skor, screenshot, dan kode kompetitor tidak terlihat. Ronde 1 telah dinilai (`8.041` entri terperingkat), Ronde 2 (`08:00 UTC` / `15:00 WIB`) sedang dinilai, Ronde 3 cutoff `14:00 UTC` (`21:00 WIB`), dan Ronde Final `20:00 UTC` (`8 Des 03:00 WIB`).

Analisis **2.000 judul unik terbaru** dari `/submissions` (`2026-12-07T06:38:29.523Z` – `2026-12-07T09:24:27.854Z`; `1.633` finished, `295` preparing, `71` running, `1` submitting; `2.000/2.000` non-empty):

| Kategori Tema / Pola Judul | Jumlah (dari 2.000) | Persentase |
|---|---:|---:|
| Lantern / lamp / wick / candle / flame / ember / light | 824 | 41,2% |
| Lighthouse / beacon / keeper / gull / harbor / sea / tide / ferry | 762 | 38,1% |
| Clock / clockwork / watch / tower / bell / brass / gear | 385 | 19,2% |
| Gabungan OR (lighthouse / lantern / clockwork / keeper / tide / bell) | 1.228 | 61,4% |
| Nama klise AI (`Wren/Mira/Pip/Pippa/Mara/Nara/Orin/Sorrel/Bramble*/Emberwick/Brinewick/Mothlight`) | 361 | 18,1% |
| Kitchen / bakery / cafe / tea / soup / spice / market | 62 | 3,1% |
| Detective / mystery / noir / safe / cipher / escape | 60 | 3,0% |
| Post / letter / telegraph / radio / broadcast | 54 | 2,7% |
| Ghost / haunted / witch / spirit / owl / crow / cat | 42 | 2,1% |
| Judul mengandung angka spesifik (mis. `45`, `1993`, `88.4`) | 78 | 3,9% |
| **Music / vinyl / record / turntable / jazz / piano / violin / acoustic** | **1** | **0,1%** |

Judul verbatim yang paling banyak berulang di 2.000 entri tersebut:
- `"The Last Light of Gull Rock"`: **135** kali
- `"The Lantern Keeper's Last Night"`: **47** kali
- `"The Lantern Keeper's Attic"`: **25** kali
- `"The Clockwork Lighthouse"`: **23** kali
- `"The Lantern Keeper's Last Tide"`: **21** kali
- Kata teratas: `lantern` (381), `light` (362), `keeper` (336), `gull` (188), `rock` (174), `clockwork` (148), `tide` (143), `lighthouse` (132), `wren` (104), `bell` (86).

**Keputusan Strategi:**
1. Menghindari 100% tema jenuh (mercusuwar, lentera malam biru gelap, clockwork, dan nama tokoh klise) yang menguasai **61,4%** sampel.
2. Masuk ke ceruk kosong **studio rekaman vinyl & pressing analog** (hanya **1 / 2.000 = 0,1%** entri bertema musik, dan **0** entri bertema studio vinyl), dengan palet hangat kontras tinggi (kayu mahoni, kuningan, krem hangat, merah beret, pirus vinyl, neon senja).
3. Judul bernomor spesifik **STUDIO 45: The Groove Between**, serta memastikan **cover adalah frame gameplay aktif** (bukan splash teks polos) yang terbaca jelas di ukuran `768 px` maupun thumbnail `300 px`.

---

## (b) Konsep Game, Twist 1 Kalimat, Sistem & Misi

- **Judul Game:** `STUDIO 45: The Groove Between`
- **Judul Submit yang Disarankan:** `STUDIO 45: The Groove Between — 3-Speed Vinyl Time-Shift Point & Click`
- **Hook 1 Kalimat (Twist Aturan Main):** *Menggeser kecepatan turntable utama antara `33 RPM` (1968 Dusk), `45 RPM` (1974 Noon), dan `78 RPM` (1999 Night) mengubah zaman di kedua ruangan secara langsung — meremajakan/menua-kan hotspot serta NPC Oskar (yang mengingat tindakanmu), sehingga kamu membawa objek lintas dekade untuk memotong `3/3` track master.*
- **Misi Berangka:** `TRACKS 0/3 → 3/3`:
  1. **Track 1/3 (`Lathe Head`):** Ambil `Brass Key` (`33 RPM`, radiator) → buka `Brass Cabinet` (`33/45 RPM`, tetap terbuka lintas era) untuk `Ruby Stylus` → ambil `Copper Wire` (`45 RPM`, LP shelf) → **gabung `Ruby Stylus + Copper Wire → Lathe Head`** → pasang di `Brass Lathe`.
  2. **Track 2/3 (`Master Reel`):** Seduh `Hot Espresso` (`33 RPM`, siphon) → bawa melintasi waktu ke `78 RPM` (`1999`) untuk menghangatkan **Oskar** melalui dialog bermemori → dapatkan `Torn Reel` → ambil `Splicing Tape` (`45 RPM` Reel Vault) → **gabung `Torn Reel + Splicing Tape → Master Reel`** (di tas atau di `Tape Splicer`) → potong di `Brass Lathe`.
  3. **Track 3/3 (`Gold Stamp #45`):** Ambil `Fresh Wax` (`33 RPM` Reel Vault) → nyalakan `Tube Amplifier` (`45 RPM` Reel Vault) → cetak `Wax` pada `Foil Sleeve Press` yang telah panas (`45 RPM`) → pilih kecepatan final di `Brass Lathe` → **3 Ending** berdasarkan memori (`1968 Poster`, `Lathe Fixed`, `Espresso`, `Skylight Note`).
- **Kontrol:** Mouse penuh (klik lantai untuk berjalan, klik hotspot/NPC/pintu, klik 2 objek inventori untuk gabung, klik kanan batal pilih) + Keyboard (`1`/`2`/`3` ganti RPM, `Tab` pindah ruangan, `A`/`D` atau panah berjalan, `4`–`9` & `Q`/`E` inventori, `J` Studio Notes, `H` How To Play, `M` mute WebAudio SFX, `R` restart instan tanpa reload).
- **4 Screenshot (semua render asli Canvas 2D di desktop Chrome `1280×720`):**
  1. `1-cover-play.jpg` *(Cover)*: Gameplay aktif di `BOOTH 45` (`45 RPM · '74`), `TRACKS 1/3`, Nadia & Oskar terlihat jelas, Brass Cutting Lathe di tengah, tepat **5** label hotspot terbaca tanpa duplikat tooltip (`POSTER · READ`, `BRASS LATHE · INSPECT`, `CABINET · OPEN`, `RADIATOR · FOUND`, `VAULT · ENTER`), baris dialog Oskar dengan lencana memori `REMEMBERS: 1968 POSTER · LATHE FIXED`, dan inventory strip berisi **2 objek** (`TORN REEL` + `+` + `TAPE`).
  2. `2-title.jpg`: Layar judul kompak di kiri (`30,0%` lebar layar / `384 px`) dengan backing semi-transparan sehingga hampir seluruh studio (`ON AIR · 45`, Brass Lathe, Nadia, rak LP, jendela senja `'68`, radiator) di kanan tetap terlihat utuh.
  3. `3-combine-action.jpg`: Aksi di ruangan ke-2 `REEL VAULT` (`78 RPM · '99`) dengan dinding mauve-coral lebih terang, lantai kayu bervariasi, pendar `TUBE AMP` hangat, `TRACKS 2/3`, hanya **4** label hotspot aktif yang relevan (`BOOTH 45 · ENTER`, `SLEEVE PRESS · USE WAX`, `SPLICER · USE`, `SKYLIGHT · READ`), 2 objek inventori (`WAX`, `KEY`), dan dialog Oskar.
  4. `4-finale-complete.jpg`: Kartu akhir horizontal kompak (`20,4%` area scene, `560×212` di bawah Brass Lathe) sehingga `ON AIR · 45`, Brass Lathe, Nadia (kiri), dan Oskar merayakan dengan saksofon (kanan) tetap terlihat utuh; statistik 1 baris (`3/3`, `19`, `6`, `4/4`, `2:48`), dialog finale baru, serta piringan trofi `GOLD #45 LP` di slot tas (`BAG 1/6`).

---

## (c) Hasil Playtest, Determinisme Dossier & Audit Teknis

### 1. Playtest End-to-End di Headless Chrome (`1280×720`)
Dijalankan setelah edit terakhir terhadap game statis di `http://127.0.0.1:<port>/`:
- **Total langkah playtest otomatis:** **25/25 PASS** (Title screen → How To Play → Start `0/3` → Poster memory → Copper Wire → `1` (`33 RPM`) → Brass Key + Hot Espresso → Unlock Cabinet (`Ruby Stylus`) → `3` (`78 RPM`, cabinet tetap terbuka) → Talk & Give Espresso to Oskar (`Torn Reel`) → Combine `Ruby Stylus + Copper Wire` → Mount `Lathe Head` (`1/3`) → Masuk `Reel Vault` → `45 RPM` ambil `Splicing Tape` + nyalakan `Tube Amp` → Combine `Torn Reel + Splicing Tape` (`Master Reel`) → `33 RPM` ambil `Fresh Wax` → `78 RPM` baca `Skylight` → `45 RPM` cetak `Gold Stamp #45` → `Tab` kembali ke `Booth 45` → potong `Master Reel` (`2/3`) → pakai `Gold Stamp #45` + pilih ending (`3/3 Golden B-Side Ending`) → `M` mute → `PLAY AGAIN` reset instan ke `0/3` → `J` Studio Notes).
- **Console errors:** **0**
- **Uncaught page exceptions:** **0**
- **External network requests:** **0**
- **Failed local requests:** **0**
- **Overlap audit (`getLayoutBoxes()`):** **0** tabrakan pada seluruh 4 screenshot maupun HUD/tombol.

### 2. Audit Gate & Determinisme `main.ts` (2× Run)
- `vendor/makefun-game.ts`: **56.282 bytes**, SHA-256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129` (byte-identik dengan starter kit).
- `game/` total: **19** file & direktori (batas max `993`), **141.364 bytes** (batas max `48 MiB`), `game/index.html` **493 bytes** (batas max `1 MiB`), `0` symlink, `0` pola terlarang (`http://`, `https://`, `Math.random`, `eval`, `new Function`, `document.cookie`), semua file `.js` lolos `node --check` sebagai ES module.
- `main.ts` Run 1 (`MAKEFUN_OUTPUT_DIR=out1`) SHA-256 `dossier.json`: `207dfcab36805f38ee0695d2781099d2699045af13699756f4557e44bbfe0e40`
- `main.ts` Run 2 (`MAKEFUN_OUTPUT_DIR=out2`) SHA-256 `dossier.json`: `207dfcab36805f38ee0695d2781099d2699045af13699756f4557e44bbfe0e40` (**IDENTIK 100%**)
- Ukuran `dossier.json`: **1.076.651 bytes** (`~1,03 MiB`, batas max `1.5 MiB` / `1.572.864 bytes`).
- Panjang blok teks sumber di `dossier.json`: **142.565 bytes UTF-8** dari batas `163.840` (`Truncated: False` — seluruh 18 file sumber masuk utuh).
- Rincian 4 screenshot (`1280×720`, semua `≤ 256 KiB`):
  - `1-cover-play.jpg`: **185.124 bytes** (quality `88`, SHA-256 `1f13db039f31ea2cb59fab825e947d93b89dbefec14b9022c4c82754e18135fc`)
  - `2-title.jpg`: **168.276 bytes** (quality `88`, SHA-256 `3b0b0087fe4a209347ded1cefb0812af75530cab166f81612fd5cb854a9fc3de`)
  - `3-combine-action.jpg`: **170.602 bytes** (quality `88`, SHA-256 `8d309b8e5e8375bdd1bcb1f49c17cf97079aa076ef731b80dd03fcdb6de433cd`)
  - `4-finale-complete.jpg`: **172.645 bytes** (quality `88`, SHA-256 `5f461d4b911db3dd9d19ce06b5be66dc6c539c1b93562d96e772054f995468b5`)
- **Catatan README untuk submit GitHub:** `README.md` memakai placeholder `YOUR_GITHUB_OWNER` (tanpa kurung kurawal) pada URL badge `rank.svg` dan `reward.svg`; ganti `YOUR_GITHUB_OWNER` dengan username GitHub Anda sebelum melakukan push.

---

## (d) Penilaian Sendiri (Bukan Skor Juri make.fun)

> **Catatan:** Ini adalah **penilaian sendiri** berdasarkan inspeksi langsung contact sheet, thumbnail 300 px, dan outline kode — **bukan** skor resmi juri make.fun.

1. **Complete Point-and-Click Game in Screenshots — 9,0 / 10**  
   Cover `1-cover-play.jpg` langsung menampilkan adegan studio hangat dengan Nadia + Oskar, Brass Lathe di tengah, 3+ hotspot berlabel jelas, kursor aktif `USE TORN REEL · BRASS LATHE`, dialog Oskar bermemori, dan inventory strip dengan tepat 2 objek yang jelas terbaca bahkan di thumbnail 300 px.
2. **Fun and Depth — 8,5 / 10**  
   Teka-teki berakar pada cerita lintas era (`33/45/78 RPM`), ada 2 kombinasi kausal (`Stylus + Wire`, `Torn Reel + Tape`), Oskar mengingat 4 tindakan (`Poster`, `Lathe`, `Espresso`, `Skylight`) dan mengubah dialog/ending.
3. **Feel and Polish — 8,5 / 10**  
   Berjalan mulus (`560 px/s`), kursor kontekstual dengan label verb real-time, suara WebAudio untuk tiap aksi, kontrol keyboard+mouse lengkap, dan restart instan tanpa reload.
4. **Look and Originality — 8,5 / 10**  
   Tema studio rekaman vinyl sangat kontras dengan dominasi 61,4% tema mercusuwar/lentera/clockwork di lapangan, dengan palet hangat kontras tinggi, siluet Nadia & Oskar yang detail (beret, jas tweed, kacamata, saksofon lengkung), pencahayaan sconce/sunbeam, serta 2 ruangan × 3 era yang berbeda.
5. **Structure — 9,0 / 10**  
   Kode modular terpisah rapi di 16 file JS (`config`, `random`, `story`, `dialogue`, `world`, `audio`, `input`, `painter`, `scene-booth`, `scene-vault`, `characters`, `icons`, `hud`, `render`, `shots`, `main`) dan 100% masuk ke `dossier.json` tanpa terpotong.

**Rata-rata penilaian sendiri:** **8,7 / 10**

---

## (e) 1 Kelemahan Terbesar yang Masih Ada

**Seluruh gambar masih dirender lewat primitif Canvas 2D prosedural (outline sepia + gradien bersih) sehingga belum memiliki kedalaman sapuan kuas *hand-painted* organik (tekstur kanvas tebal, lipatan kain kompleks, dan perspektif ruang yang dramatis) seperti ilustrasi bitmap digital khusus.** Meski siluet karakter, prop, dan keterbacaan thumbnail 300 px sudah sangat jelas, game dengan aset seni lukis resolusi tinggi berpotensi tetap unggul pada kriteria estetika murni.
