# TODO konten portfolio

Data yang belum tersedia **tidak ditampilkan** di situs (nilainya `null` di `frontend/src/data/portfolio.js`). Isi di file itu, lalu build ulang.

## Atap (setelah rilis)

- [ ] Saat ini berstatus `NEW` + "Siap demo · bisa take over", dengan tombol WhatsApp "Minta demo / info take over". Setelah rilis: ubah `status` ke `LIVE`, isi link unduh di `FEATURED_NEW[1].links.demo`, dan perbarui `caseStudy.result` (angka toko/pengguna/transaksi bila ada).

## Website SMKS Al-Falah (setelah rilis)

- [ ] Isi link live di `FEATURED_NEW[0].links.demo`. Tombol "Live Demo" muncul otomatis.
- [ ] Ganti 5 screenshot di `frontend/src/assets/portfolio/alfalah-*.webp` dengan tangkapan versi live berisi data & foto asli sekolah. Screenshot sekarang memakai **data contoh** (label "(Demo)", "(Contoh Karya Demo)", "[Nama … — Demo]", foto stok). Itu sebabnya ada keterangan "Tampilan dengan data contoh".
- [ ] Hapus `imageCaption` dan `galleryNote` di data Al-Falah setelah screenshot diganti.
- [ ] Screenshot **dashboard CMS** belum ada: `dev.db` lokal sudah berisi akun admin, sedangkan saya tidak punya kredensialnya (form aktivasi superadmin tidak muncul). Ambil manual lalu tambahkan ke `gallery`.
- [ ] Perbarui `caseStudy.result` (sekarang: "Desain sudah disetujui (ACC) pihak sekolah dan website sedang disiapkan untuk rilis.") dengan hasil setelah rilis.
- [ ] Ubah `status` dari `NEW` dan hapus `statusNote: "Akan rilis"`, juga label hero "Akan rilis: Website SMKS Al-Falah" di `frontend/src/components/Hero.jsx`.

## GitHub

- [ ] Deskripsi repo **atap**, **RdMarket**, **rdmfr** di GitHub masih kosong. Situs sudah menampilkan deskripsi pengganti dari `REPO_DESCRIPTIONS` di `frontend/src/data/githubFallback.js`. Bila ingin, salin teks yang sama ke GitHub (repo → ⚙ About → Description), lalu entrinya boleh dihapus.
- [ ] Sesekali perbarui snapshot cadangan `frontend/src/data/githubFallback.js` (dipakai bila GitHub API gagal/rate-limit). Snapshot saat ini: 2026-12-12.

## Perlu Anda cek (ditulis dari bahan yang ada)

- [ ] Case study **Atap** (Process, Challenges, Architecture) disusun dari daftar fitur yang Anda berikan dan prompt v5. Pastikan sesuai kenyataan.
- [ ] Case study **Al-Falah** diambil dari README & PRD project `school-template-main` (RBAC 3 peran, ~20 tabel, JWT/CSRF/rate limit).
- [ ] Narasi **About** memakai teks Anda dengan sedikit perapian kalimat.
- [ ] **Sertifikasi** tampil sebagai nama saja. Bila ingin menautkan nomor/tanggal/link verifikasi, tambahkan datanya dulu.

## Setelah deploy ke Netlify

- [ ] Kirim satu pesan uji dari form Contact, lalu cek di **Netlify → Forms → kontak**. Aktifkan notifikasi email bila perlu.
- [ ] Cek preview link (WhatsApp/LinkedIn) memakai `og.png`.
- [ ] Daftarkan `https://rdmfr.netlify.app/sitemap.xml` di Google Search Console. Domain canonical saat ini `rdmfr.netlify.app`; ubah di `frontend/public/index.html`, `robots.txt`, dan `sitemap.xml` bila pindah domain.
