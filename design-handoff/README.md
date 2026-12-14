# Design handoff: redesign portfolio RDMFR

Folder ini berisi desain baru portfolio (tema hangat, personal, profesional) untuk dikerjakan Claude Code di VS Code.

## Cara pakai di VS Code

Buka panel Claude Code, lalu ketik:

> Baca `design-handoff/README.md`, lihat semua gambar di `design-handoff/screenshots/`, lalu kerjakan `design-handoff/PROMPT-claude-code-portfolio-rddev.md` mulai dari Plan Mode.

## Isi folder

| Path | Isi |
|---|---|
| `PROMPT-claude-code-portfolio-rddev.md` | Instruksi lengkap untuk Claude Code (aturan, aset, perbaikan, SEO, QA). |
| `screenshots/desktop.png` | Beranda versi desktop, satu halaman penuh (lebar 1440px). |
| `screenshots/mobile.png` | Beranda versi HP (lebar 390px), bagian atas sampai project. |
| `screenshots/wireframe.png` | Wireframe kasar: urutan section, isi lama (abu) vs tambahan baru (kuning). |
| `preview/*.html` | Versi HTML statis dari tiga desain di atas. Buka di browser untuk melihat ukuran, warna, dan font asli. |
| `preview/img/` | Foto yang dipakai di mockup (Atap, foto pelatihan), sudah dikompres. |
| `preview/fonts/` | Bricolage Grotesque, Plus Jakarta Sans, JetBrains Mono (lisensi OFL). |
| `source/*.dc.html`, `source/canvas.json` | Source asli dari canvas desain, sebagai rujukan nilai style (warna, ukuran, jarak). |

## Hal penting

- Desain ini **menggantikan** `design_guidelines.json` (tema gelap lama). Jangan ikuti file lama itu.
- Aplikasi React ada di folder `frontend/`.
- **Semua isi portfolio lama tetap dipertahankan**; hanya tampilan yang diganti, ditambah project Website SMKS Al-Falah, Atap, dan foto pelatihan.
- **Tidak ada label jabatan "Instruktur"** di mana pun.
- Badge "Available for Projects" di hero sudah dihapus.
- Website SMKS Al-Falah statusnya **akan rilis**, belum live.
- Kotak bergaris putus-putus di gambar (foto profil, screenshot Al-Falah) adalah tempat foto. Pakai foto profil yang sudah ada di repo. Screenshot Al-Falah diambil sesuai petunjuk di prompt.
- Tombol filter di `preview/desktop.html` tidak bisa diklik karena versinya statis. Di website asli, tombol itu harus berfungsi seperti sekarang.
