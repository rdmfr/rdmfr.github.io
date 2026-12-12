// Snapshot statis data GitHub publik (dipakai bila API gagal / kena rate-limit).
// Perbarui sesekali dengan data terbaru dari https://api.github.com/users/Rdmfr.
export const GITHUB_FALLBACK = {
  "snapshotAt": "2026-12-12",
  "profile": {
    "public_repos": 30,
    "followers": 3,
    "following": 4
  },
  "stats": {
    "total_stars": 2
  },
  "repos": [
    {
      "name": "atap",
      "description": "ATAP: aplikasi kasir & stok Android untuk usaha kecil.",
      "html_url": "https://github.com/rdmfr/atap",
      "language": "HTML",
      "stars": 0,
      "forks": 0,
      "pushed_at": "2026-11-19T11:30:27Z"
    },
    {
      "name": "SkolaOne-Apk",
      "description": "Ini adalah apk skola one.",
      "html_url": "https://github.com/rdmfr/SkolaOne-Apk",
      "language": null,
      "stars": 0,
      "forks": 0,
      "pushed_at": "2026-11-19T00:30:54Z"
    },
    {
      "name": "AppStockUI",
      "description": "Ini adalah app stock UI.",
      "html_url": "https://github.com/rdmfr/AppStockUI",
      "language": "Kotlin",
      "stars": 0,
      "forks": 0,
      "pushed_at": "2026-11-18T23:25:15Z"
    },
    {
      "name": "pbo-alfalah",
      "description": "Ini adalah modul ajar / materi PBO untuk sekolah SMK Al - Falah",
      "html_url": "https://github.com/rdmfr/pbo-alfalah",
      "language": null,
      "stars": 0,
      "forks": 0,
      "pushed_at": "2026-11-11T04:00:00Z"
    },
    {
      "name": "RdMarket",
      "description": "RdMarket Intelligence: monitoring & analisis statistik kurs USD/IDR (Go Fiber, Vue 3, forecasting Python).",
      "html_url": "https://github.com/rdmfr/RdMarket",
      "language": "Go",
      "stars": 0,
      "forks": 0,
      "pushed_at": "2026-10-08T06:50:44Z"
    },
    {
      "name": "rdmfr",
      "description": "Profil GitHub M. Fadhilatur Ramadhan: web development, data, dan machine learning.",
      "html_url": "https://github.com/rdmfr/rdmfr",
      "language": null,
      "stars": 0,
      "forks": 0,
      "pushed_at": "2026-09-29T15:05:10Z"
    }
  ]
};

// Deskripsi pengganti untuk repo yang di GitHub masih kosong ("No description provided").
// Dipakai juga untuk data live. Hapus entri bila deskripsi sudah diisi langsung di GitHub.
export const REPO_DESCRIPTIONS = {
  atap: "ATAP: aplikasi kasir & stok Android untuk usaha kecil.",
  RdMarket: "RdMarket Intelligence: monitoring & analisis statistik kurs USD/IDR (Go Fiber, Vue 3, forecasting Python).",
  rdmfr: "Profil GitHub M. Fadhilatur Ramadhan: web development, data, dan machine learning.",
};
