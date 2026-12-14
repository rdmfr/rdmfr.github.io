# PROMPT CLAUDE CODE — Redesign Portfolio rdmfr.netlify.app (versi 5)

> Cara pakai: buka folder repo portfolio (React + Tailwind, deploy Netlify) di Claude Code, aktifkan Plan Mode (Shift+Tab), lalu tempel seluruh isi di bawah garis ini.

---

## Peran & tujuan

Kamu adalah senior frontend engineer + conversion designer. Tugasmu **mengganti tampilan** portfolio saya menjadi tema hangat, personal, dan profesional, **menambahkan** karya terbaru, dan **memperbaiki** bug serta hal teknis yang merusak kepercayaan calon klien.

## ATURAN UTAMA (jangan dilanggar)

1. **Jangan menghapus isi yang sudah ada.** Semua section dan teks di bawah ini tetap ada (boleh di-restyle, disusun ulang posisinya, dan dirapikan tampilannya; teksnya tidak diganti kecuali yang saya sebut eksplisit di bagian "Perbaikan"):
   - Navbar: Home, About, Projects, Services, Building, Contact + tombol "Let's Work Together"
   - Hero: judul "Building Digital Products That Actually Solve Problems.", subjudul, tombol "View My Work" & "Let's Work Together", ikon sosial, **widget terminal** (`rdmfr@portfolio: ~/terminal.sh`, copy email, perintah `help`)
   - **Marquee** tech (LARAVEL ◆ REACT.JS ◆ … ◆ DIGITAL PRODUCTS)
   - About Me: judul, 2 paragraf, 6 chip bidang, 4 kartu statistik (5+, 20+, ∞, Always), kartu profil mini (Available / Contact)
   - Tech Stack: filter (All Stack, Frontend, Backend, Database, Tools, Data & AI) + 20 teknologi beserta deskripsinya
   - Featured Projects: OmniPOS ERP, Moment, SkolaOne, Website Sekolah, BERT Sentiment Analysis, RdCloth — lengkap dengan modal case study (problem, solution, process, challenges, result, architecture)
   - Services: 01 Web Development, 02 Custom Business System, 03 Automation, 04 Data & Analytics, 05 Digital Products
   - The Lab: OmniPOS, RdCloth, Developer Tools, Templates, Automation Tools + panel "Currently Building"
   - Experience (3 item)
   - GitHub Activity (live dari GitHub API: statistik + repo terbaru)
   - Teaching & Sharing: paragraf + 5 topik (OOP / PBO, PHP, Laravel, Basic Programming, Web Development)
   - Contact: judul, teks, kartu "Start a Conversation", email, GitHub, LinkedIn, form (Nama, Email, Keperluan, Pesan, Kirim Pesan)
   - Footer: "Designed & Built by M. Fadhilatur Ramadhan" + copyright
2. **Jangan menampilkan label/tag jabatan "Instruktur"** di mana pun (tidak di hero, badge, kartu melayang, judul section, meta tag, maupun JSON-LD). Foto pelatihan BBPVP cukup tampil sebagai dokumentasi di section Teaching & Sharing dengan keterangan netral: "Pelatihan Digital Marketing Dasar · BBPVP Bandung".
3. Jangan ganti framework/stack. Tetap React + Tailwind + Netlify. Jangan tambah backend.
4. Kerjakan di branch `redesign-hangat`, commit per fase.
5. Data yang belum ada → placeholder `[[ISI: ...]]` dan catat di `TODO-KONTEN.md`. Jangan mengarang testimoni, angka, nama klien, atau harga.
6. Setelah tiap fase: build, cek di 375px, 768px, 1280px.

## Referensi desain (WAJIB diikuti)

Mockup ada di folder `design-handoff/` di repo ini: lihat `design-handoff/screenshots/*.png` dan buka `design-handoff/preview/*.html` di browser. Desain ini MENGGANTIKAN `design_guidelines.json` lama (tema gelap) — jangan ikuti file lama itu. Aplikasi React ada di folder `frontend/` (jadi `public/index.html` = `frontend/public/index.html`, dst.). Urutan section di mockup = urutan yang dipakai.

| Token | Nilai |
|---|---|
| Latar utama | `#F1F0E8` (kertas beras, sedikit kehijauan) |
| Latar section selang-seling | `#FBFBF6` |
| Teks utama | `#20241F` |
| Teks sekunder | `#4A564C`, keterangan `#5E6B5F` |
| Hijau zaitun (brand, senada aplikasi Atap) | `#3E5641` |
| Kuning kunyit (tombol utama, teks tombol `#20241F`) | `#E0A12E` |
| Kunyit tua (judul kecil section, angka layanan) | `#8A5F12` |
| Pasir (chip/kartu/badge) | `#E3E4D6`, garis `#DADCCB` |
| Panel gelap (terminal, Currently Building, kartu kontak) | `#20241F` |
| Badge status | LIVE `#DCEBD6/#2F5A36`, BUILDING `#F4E3B5/#7A4520`, EXPERIMENT `#E3E0F0/#474075`, COMING SOON `#E9E1D0/#4A564C` |
| Font judul | Bricolage Grotesque 700/800 (judul hero besar, letter-spacing rapat) |
| Font isi | Plus Jakarta Sans 400–700 (font buatan Indonesia) |
| Font terminal | JetBrains Mono |
| Radius | kartu 16–28px, tombol 12px / pill |

Prinsip: foto nyata lebih menonjol daripada efek. Terminal dan marquee tetap ada tapi disesuaikan ke palet hangat (terminal latar `#20241F`, teks krem, prompt hijau `#8DB07E`, aksen `#E9C46A`). Hapus grid neon / glow indigo. Animasi halus saja dan hormati `prefers-reduced-motion`. Judul kecil section memakai format "01 About me" (sentence case, tanpa huruf kapital semua, tanpa titik tengah), warna kunyit tua, penomoran urut 01–09. Kategori project memakai huruf asli dari data (mis. "ERP / POS / Laravel"), bukan kapital semua. Daftar tag dipisah koma, bukan " · ".

Satu elemen yang paling diingat: di hero, screenshot HP Atap menempel miring di sudut foto profil, plus label kecil "Akan rilis: Website SMKS Al-Falah" di pojok kanan atas foto (tidak miring). Badge "Available for Projects" di hero DIHAPUS (keputusan saya di mockup), di desktop maupun HP. Bagian lain dibuat tenang.

Mockup juga punya artboard **Beranda — HP** (390px) dan **Wireframe kasar** (urutan section, isi lama vs tambahan baru). Ikuti keduanya untuk tampilan mobile dan urutan section.

## Yang DITAMBAHKAN

### A. Dua project baru di atas grid Featured Projects (kartu besar, lebar penuh)
1. **Website SMKS Al-Falah** — status: akan rilis (belum live; jangan tampilkan tombol "Lihat website" sampai ada link live), badge NEW, kategori "SCHOOL WEBSITE / CMS". Deskripsi: "Website profil resmi sekolah dengan CMS: jurusan DKV & PPLG, portfolio karya siswa, direktori guru, struktur organisasi dinamis, berita, galeri, dan tombol PPDB." Tag: React, TypeScript, Express, Prisma, MySQL. Screenshot dalam bingkai browser. Tambahkan juga case study di modal (problem/solution/process/challenges/result/architecture) — ambil faktanya dari `F:\project\school-template-main\README.md` dan PRD di `public/assets/aistudio/prd_smks_al_falah_*.md`; bagian hasil yang belum diketahui → `[[ISI]]`.
2. **Atap — Aplikasi Kasir & Stok** — badge LIVE, kategori "ANDROID / POS". Deskripsi: "Kasir Android untuk usaha kecil yang tetap jalan tanpa internet: tunai, QRIS, atau campuran; struk sesuai identitas toko; stok opname; tukar barang; laporan PDF; akun Owner, Supervisor, Kasir." Tag: Kotlin, Android, Offline-first. Tampilkan 2 poster + 1 screenshot HP berbingkai ponsel. Tambahkan case study di modal.

### B. Foto dokumentasi di Teaching & Sharing
Section Teaching & Sharing jadi kartu besar hijau zaitun: foto BBPVP di kiri (object-fit cover) dengan keterangan kecil "Pelatihan Digital Marketing Dasar · BBPVP Bandung", teks & 5 topik lama di kanan. Tanpa kata "Instruktur".

### C. Kontak
- Tombol **Chat WhatsApp** (https://wa.me/6282219077215 dengan `?text=` terisi) di kartu "Start a Conversation", di baris ikon sosial hero, dan sebagai tombol melayang kanan bawah (jangan menutupi badge Netlify).
- Tombol "Let's Work Together" di navbar & hero diarahkan ke WhatsApp.
- Field baru di form: "No. WhatsApp".

## Aset (ambil langsung dari komputer saya)

Salin ke `src/assets/portfolio/`, kompres ke WebP (foto ≤1600px, poster ≤800px), nama file tanpa spasi.

1. **Atap** — `E:\VIDEO-DHYL\Atap - Aplikasi Kasir dan Stok\`
   - Poster: `Carousel\Kenalan dengan ATAP.png`, `Carousel\Laporan Usaha.png` (cadangan: `Kasir Lebih Praktis.png`, `Pilihan Pembayaran.png`)
   - Screenshot HP: `Final\Screenshot\01 - Masuk dan Beranda\07-beranda-atas.png`; untuk modal case study: `04 - Pembayaran\03-qris.png`, `07 - Stok Opname\05-review-selisih.png`, `09 - Laporan\05-pdf-laporan.png`
   - Logo: `Logo Atap\atap-logo-nama-gelap.svg`
2. **SMKS Al-Falah** — project di `F:\project\school-template-main`. Jalankan lokal tanpa mengubah file project itu (`npm install`, `npx prisma generate`, `npx prisma db push`, `npm run dev` → `http://localhost:3000`), lalu screenshot dengan Playwright: beranda desktop 1440px + mobile 390px, halaman jurusan, portfolio siswa, struktur organisasi, dashboard CMS.
   - PERHATIAN: data bawaan berlabel `[DATA DEMO]` dan foto di `src/assets/images` adalah gambar contoh, bukan foto asli sekolah. Jangan pajang screenshot yang memperlihatkan label `[DATA DEMO]` atau foto contoh sebagai foto sekolah. Crop atau beri keterangan "tampilan dengan data contoh", dan catat di `TODO-KONTEN.md` supaya saya ganti dengan screenshot versi live berisi data asli.
3. **Foto pelatihan BBPVP** — file `BBPVP.jpeg` di folder Downloads saya (`C:\Users\<user>\Downloads\`, cek nama persisnya).
4. **Foto profil** — pakai foto yang sudah ada di repo, bingkai radius 28px.

## Perbaikan (tanpa menghapus isi)

- [ ] Experience: ganti teks "Placeholder — …" dengan data asli:
  - Teacher / Informatics Educator — MA Plus Al-Furqon (Jun 2025 – sekarang) · SMKS Al-Falah Nagreg (Jun 2026 – sekarang)
  - Web Developer — `[[ISI: organisasi & periode]]`
  - Freelance / Digital Projects — Independent · RdDev (Sep 2022 – sekarang)
- [ ] Penomoran section: sekarang "02" dipakai dua kali dan "07" muncul sebelum "06". Urutkan 01–09.
- [ ] Ikon "Portfolio" di hero saat ini menuju masypipulosari.sch.id — beri label jelas "Website Sekolah" atau arahkan ke kartu project-nya.
- [ ] Bug layout: tombol hero saling menimpa di lebar ±800px; tombol navbar pecah 3 baris. Pakai `flex-wrap` + `gap` + `white-space: nowrap`.
- [ ] Form kontak sekarang hanya membuka `mailto:` (pesan hilang di HP tanpa aplikasi email). Ganti ke **Netlify Forms**: form statis tersembunyi `name="kontak"` + `data-netlify="true"` + honeypot di `public/index.html`; submit dari React via `fetch('/', {method:'POST', headers:{'Content-Type':'application/x-www-form-urlencoded'}, body})` dengan `form-name=kontak`; pesan sukses + tombol "Atau chat WhatsApp". Opsi Keperluan tetap: Web App, Automation, Consultation, Full-Time Hire, Other.
- [ ] Link demo/source di data project yang `null`: sembunyikan tombolnya bila kosong (jangan tampil tombol mati).
- [ ] Hapus script pihak ketiga bawaan builder (emergent.sh: `array.js`, `emergent-main.js`, `surveys.js`, `posthog-recorder.js`, `dead-clicks-autocapture.js`, web-vitals) — ini bukan konten, ini pelacak yang merekam pengunjung.
- [ ] Gambar BERT di-hotlink dari `static.prod-images.emergentagent.com` → simpan versi lokal.
- [ ] GitHub Activity tetap live; tambahkan fallback statis bila API gagal/rate-limit. (Deskripsi repo "No description provided" akan saya perbaiki langsung di GitHub — catat di TODO.)

## SEO & share preview

- [ ] **og:image belum ada** → buat `public/og.png` 1200×630 (nama, RDMFR, tagline, palet hangat), pasang `og:image`, `og:title`, `og:description`, `og:url`, `twitter:card=summary_large_image`.
- [ ] `link rel="canonical"`, `robots.txt`, `sitemap.xml`, `public/_redirects` (`/* /index.html 200`).
- [ ] JSON-LD `Person` (nama, jobTitle "Full Stack Developer", url, sameAs GitHub/LinkedIn, alamat Nagreg, Kabupaten Bandung). Tanpa jabatan instruktur.
- [ ] Alt text deskriptif, gambar WebP + `loading="lazy"` (kecuali hero).
- [ ] Situs client-side rendering; evaluasi prerender ringan — **tanya saya dulu** sebelum menambah dependency.

## Skill yang dipakai (sesuai urutan)

| Fase | Skill |
|---|---|
| Struktur & penempatan section baru | `marketing-skills:site-architecture` |
| Tampilan / tema hangat | `frontend-design` |
| Konversi (WA, form, CTA) | `marketing-skills:cro` |
| Teks untuk 2 project baru + case study | `marketing-skills:copywriting` lalu `marketing-skills:copy-editing` (jangan ubah teks lama) |
| SEO teknis | `marketing-skills:seo-audit` + `marketing-skills:schema` |
| QA akhir | `engineering:code-review` + Lighthouse (`parallax-threejs:ship-check` bila ada) |

Kalau skill tidak terpasang, lanjutkan dengan prinsip yang sama dan sebutkan di ringkasan.

## QA akhir

- [ ] Bandingkan dengan daftar "ATURAN UTAMA" poin 1: semua section & teks lama masih ada (buat checklist di ringkasan).
- [ ] `grep -ri "instruktur" src/ public/` → tidak boleh ada yang tampil di UI/meta.
- [ ] `grep -ri "placeholder" src/` → tidak ada teks placeholder yang tampil, kecuali `[[ISI]]` yang tercatat.
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95, Best Practices ≥ 95.
- [ ] Semua link WA benar, form masuk ke dashboard Netlify Forms, filter Tech Stack & modal case study jalan, tidak ada error console.

## Output akhir

1. Ringkasan perubahan per fase + checklist konten lama yang dipertahankan.
2. `TODO-KONTEN.md` (semua `[[ISI]]`, screenshot Al-Falah versi live, deskripsi repo GitHub).
3. Skor Lighthouse sebelum vs sesudah.
