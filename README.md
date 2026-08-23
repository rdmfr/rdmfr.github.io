# Portfolio

Portfolio pribadi berbasis React dengan katalog proyek OmniPOS ERP, BERT, Moment, SkolaOne, Website Sekolah, dan RdCloth.

## Menjalankan frontend

Prasyarat: Node.js dan npm.

```powershell
cd frontend
npm install
npm start
```

Buka `http://localhost:3000` setelah server selesai melakukan compile.

Pada Windows PowerShell yang memblokir `npm.ps1`, gunakan perintah berikut:

```powershell
npm.cmd start
```

## Build production

```powershell
cd frontend
npm run build
```

Hasil build tersedia di `frontend/build`.

## Deploy ke `rdmfr.github.io`

Repository ini sudah memiliki workflow GitHub Pages di `.github/workflows/deploy-pages.yml`.

1. Commit dan push perubahan ke branch `main`:

```powershell
git add .
git commit -m "Deploy portfolio to GitHub Pages"
git push origin main
```

2. Buka repository `https://github.com/rdmfr/rdmfr.github.io`.
3. Masuk ke **Settings > Pages**.
4. Pada **Build and deployment > Source**, pilih **GitHub Actions**.
5. Buka tab **Actions** dan tunggu workflow **Deploy portfolio to GitHub Pages** selesai.
6. Akses `https://rdmfr.github.io`.

Setiap push baru ke branch `main` akan menjalankan deployment otomatis. Pada GitHub Pages, GitHub Activity memakai GitHub API langsung dari browser. Form kontak akan membuka draft email; backend FastAPI hanya digunakan jika `REACT_APP_BACKEND_URL` production dikonfigurasi.

## Menjalankan backend

Backend FastAPI diperlukan agar section GitHub Activity dapat mengambil repository terbaru. File `backend/.env` minimal perlu berisi `MONGO_URL`, `DB_NAME`, `CORS_ORIGINS`, dan `GITHUB_USERNAME`. Konfigurasi email hanya diperlukan jika form kontak digunakan.

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn server:app --reload
```

## Mengubah proyek

Edit data proyek di `frontend/src/data/portfolio.js`. Gambar proyek lokal berada di `frontend/src/images/projects` dan sumber aslinya tersedia di folder `assets`.
