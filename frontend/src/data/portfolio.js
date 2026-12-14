import erpImage from "../assets/portfolio/erp-dashboard.webp";
import momentImage from "../assets/portfolio/moment-dashboard.webp";
import rdclothImage from "../assets/portfolio/rdcloth-dashboard.webp";
import sekolahImage from "../assets/portfolio/sekolah-main.webp";
import skolaOneImage from "../assets/portfolio/skolaone-dashboard.webp";
import bertImage from "../assets/portfolio/bert-sentiment.webp";
import alfalahHome from "../assets/portfolio/alfalah-beranda.webp";
import alfalahMobile from "../assets/portfolio/alfalah-mobile.webp";
import alfalahJurusan from "../assets/portfolio/alfalah-jurusan.webp";
import alfalahPortfolio from "../assets/portfolio/alfalah-portfolio.webp";
import alfalahStruktur from "../assets/portfolio/alfalah-struktur.webp";
import alfalahCmsDashboard from "../assets/portfolio/alfalah-cms-dashboard.webp";
import alfalahCmsStruktur from "../assets/portfolio/alfalah-cms-struktur.webp";
import alfalahProfil from "../assets/portfolio/alfalah-profil.webp";
import alfalahGuruStaf from "../assets/portfolio/alfalah-guru-staf.webp";
import alfalahFasilitas from "../assets/portfolio/alfalah-fasilitas.webp";
import atapBeranda from "../assets/portfolio/atap-beranda.webp";
import atapKenalan from "../assets/portfolio/atap-kenalan.webp";
import atapLaporan from "../assets/portfolio/atap-laporan.webp";
import atapQris from "../assets/portfolio/atap-qris.webp";
import atapStok from "../assets/portfolio/atap-stok.webp";
import atapPdf from "../assets/portfolio/atap-pdf.webp";
import atapLogo from "../assets/portfolio/atap-logo.webp";

// Central portfolio data — edit here to add/update content.
// Data yang belum tersedia ditulis `null` dan tidak ditampilkan; daftar lengkapnya ada di TODO-KONTEN.md.

export const IDENTITY = {
  name: "M. Fadhilatur Ramadhan",
  fullName: "M. Fadhilatur Ramadhan, S.Kom.",
  logo: "RDMFR",
  role: "Technology & Digital Skills Professional",
  roles: ["Web Developer", "Data Analyst", "IT Educator", "Digital Skills Trainer", "Founder of RdDev"],
  positioning:
    "Menghubungkan teknologi, data, pendidikan, dan solusi digital untuk menciptakan sesuatu yang bermanfaat.",
  availability: "Available for Projects",
  avatarUrl: "/images/profile-cutout.webp", // di public/ agar bisa di-preload dari index.html (LCP)
};

export const SITE_URL = "https://rdmfr.netlify.app/";

export const SOCIALS = {
  github: "https://github.com/Rdmfr",
  linkedin: "https://www.linkedin.com/in/rdmfr/",
  portfolio: "https://masypipulosari.sch.id",
  portfolioLabel: "Website Sekolah",
  email: "rdmfr59@gmail.com",
  whatsapp: "6282219077215",
};

export const WA_DEFAULT_TEXT =
  "Halo, saya melihat portfolio Anda di rdmfr.netlify.app dan ingin berdiskusi tentang project.";

export const waLink = (text = WA_DEFAULT_TEXT) =>
  `https://wa.me/${SOCIALS.whatsapp}?text=${encodeURIComponent(text)}`;

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "building", label: "Building" },
  { id: "contact", label: "Contact" },
];

// Penomoran section 01–09 sesuai urutan di halaman.
export const SECTIONS = {
  about: { index: "01", kicker: "About me" },
  stack: { index: "02", kicker: "Tech stack" },
  projects: { index: "03", kicker: "Featured projects" },
  services: { index: "04", kicker: "Services" },
  building: { index: "05", kicker: "The lab" },
  experience: { index: "06", kicker: "Experience" },
  github: { index: "07", kicker: "GitHub activity" },
  teaching: { index: "08", kicker: "Teaching & sharing" },
  contact: { index: "09", kicker: "Contact" },
};

export const HERO = {
  badge: "Available for Projects",
  headline: "Building Digital Products That Actually Solve Problems.",
  subheadline:
    "Full Stack Developer yang membangun website, aplikasi, automation, dan digital products menggunakan teknologi modern.",
};

export const ABOUT = {
  title: "Developer yang senang membangun sesuatu dari nol.",
  // Narasi diperbarui sesuai data profil terbaru.
  paragraphs: [
    "Saya adalah lulusan S1 Teknik Informatika dengan ketertarikan pada pengembangan teknologi, analisis data, dan pendidikan digital.",
    "Saya berpengalaman sebagai pendidik di bidang Informatika dan Pemrograman Berorientasi Objek (PBO), serta sebagai Web Developer dan Data Analyst melalui RdDev, inisiatif pengembangan solusi digital yang saya dirikan.",
    "Dalam perjalanan profesional, saya terlibat dalam pengembangan aplikasi, pengolahan dan analisis data, pemanfaatan teknologi AI, serta pembuatan solusi yang berangkat dari kebutuhan pengguna. Salah satunya ATAP, aplikasi kasir Android untuk membantu pengelolaan transaksi dan operasional usaha.",
    "Saya juga tertarik pada pengembangan kompetensi digital, khususnya bagaimana teknologi bisa dipahami dan dimanfaatkan berbagai kalangan lewat pembelajaran yang praktis dan aplikatif.",
    "Bagi saya, teknologi bukan sekadar kode atau sistem, melainkan cara menciptakan solusi yang memberi manfaat nyata.",
  ],
  fields: [
    "Web Development",
    "Software Development",
    "Data Analysis",
    "Automation",
    "Teaching / Education Technology",
    "Digital Product Development",
  ],
  stats: [
    { value: "5+", label: "Years Exploring Technology" },
    { value: "20+", label: "Projects / Experiments" },
    { value: "∞", label: "Multiple Technologies" },
    { value: "Always", label: "Building" },
  ],
};

// Skills & Expertise — tanpa persentase (tidak ada dasar pengukuran).
export const SKILLS = [
  { group: "Web Development", items: ["Website Development", "Frontend Development", "Backend Development"] },
  { group: "Data Analytics", items: ["Data Processing", "Data Analysis", "Microsoft Excel", "Excel VBA"] },
  { group: "Artificial Intelligence", items: ["Natural Language Processing", "Machine Learning", "AI Tools & Workflows"] },
  { group: "Software Development", items: ["Android Application Development", "Object-Oriented Programming", "System Development"] },
  { group: "IT Education", items: ["Computer Science Education", "Programming Instruction", "Digital Skills Training"] },
  { group: "Digital Marketing", items: ["Digital Promotion", "Content Strategy", "Digital Marketing Fundamentals"] },
];

export const TECH_GROUPS = [
  {
    key: "frontend",
    label: "Frontend",
    items: [
      { name: "React", desc: "Component-driven SPA & modern hooks" },
      { name: "JavaScript", desc: "ES6+, async, DOM, Web APIs" },
      { name: "HTML", desc: "Semantic, accessible markup" },
      { name: "CSS", desc: "Layouts, animations, responsive" },
      { name: "Tailwind CSS", desc: "Utility-first design systems" },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    items: [
      { name: "PHP", desc: "Core backend language" },
      { name: "Laravel", desc: "Eloquent, auth, queues, MVC" },
      { name: "Python", desc: "Scripting, automation, data" },
      { name: "REST API", desc: "Design, auth, documentation" },
    ],
  },
  {
    key: "database",
    label: "Database",
    items: [
      { name: "MySQL", desc: "Schema design & query tuning" },
      { name: "SQLite", desc: "Lightweight embedded storage" },
    ],
  },
  {
    key: "tools",
    label: "Tools",
    items: [
      { name: "Git", desc: "Version control & branching" },
      { name: "GitHub", desc: "PRs, Actions, collaboration" },
      { name: "VS Code", desc: "Primary editor & extensions" },
      { name: "Postman", desc: "API testing & collections" },
    ],
  },
  {
    key: "data-ai",
    label: "Data & AI",
    items: [
      { name: "Python", desc: "Analysis & ML workflows" },
      { name: "Pandas", desc: "Data wrangling & cleaning" },
      { name: "NumPy", desc: "Numerical computing" },
      { name: "Scikit-learn", desc: "Classic ML models" },
      { name: "PyTorch", desc: "Deep learning" },
      { name: "Transformers", desc: "NLP & BERT models" },
    ],
  },
];

// Dua project terbaru — tampil sebagai kartu besar di atas grid Featured Projects.
export const FEATURED_NEW = [
  {
    id: "alfalah",
    title: "Website SMKS Al-Falah",
    category: "School Website / CMS",
    status: "NEW",
    statusNote: "Akan rilis",
    image: alfalahHome,
    imageAlt: "Beranda Website SMKS Al-Falah versi desktop, tampilan dengan data contoh",
    imageCaption: "Tampilan dengan data contoh",
    description:
      "Website profil resmi sekolah dengan CMS: jurusan DKV & PPLG, portfolio karya siswa, direktori guru, struktur organisasi dinamis, berita, galeri, dan tombol PPDB.",
    tech: ["React", "TypeScript", "Express", "Prisma", "MySQL"],
    // Belum live: tombol "Lihat website" disembunyikan sampai ada link (lihat TODO-KONTEN.md).
    links: { project: null, source: null, demo: null },
    gallery: [
      { src: alfalahCmsDashboard, alt: "Dashboard CMS SMKS Al-Falah: ringkasan jumlah guru, portfolio, kegiatan, dan kelengkapan identitas sekolah", caption: "CMS: dashboard admin" },
      { src: alfalahHome, alt: "Beranda Website SMKS Al-Falah, desktop", caption: "Beranda (desktop)" },
      { src: alfalahMobile, alt: "Beranda Website SMKS Al-Falah di layar HP", caption: "Beranda (HP)", portrait: true },
      { src: alfalahJurusan, alt: "Halaman program keahlian DKV dan PPLG", caption: "Halaman jurusan" },
      { src: alfalahPortfolio, alt: "Halaman portfolio siswa dengan filter jurusan, kategori, dan tahun", caption: "Portfolio siswa" },
      { src: alfalahStruktur, alt: "Bagan struktur organisasi sekolah yang disusun dinamis dari CMS", caption: "Struktur organisasi" },
      { src: alfalahProfil, alt: "Halaman profil sekolah SMKS Al-Falah", caption: "Profil sekolah" },
      { src: alfalahGuruStaf, alt: "Direktori guru dan tenaga kependidikan dengan filter jabatan dan pencarian", caption: "Direktori guru & staf" },
      { src: alfalahFasilitas, alt: "Halaman fasilitas sekolah: studio DKV, laboratorium PPLG, dan ruang kolaborasi", caption: "Fasilitas" },
      { src: alfalahCmsStruktur, alt: "Halaman CMS untuk mengatur relasi atasan-bawahan struktur organisasi dengan pratinjau bagan", caption: "CMS: struktur organisasi" },
    ],
    galleryNote: "Semua tangkapan layar (situs publik dan dashboard CMS) memakai data contoh, bukan data dan foto asli sekolah.",
    caseStudy: {
      problem:
        "Sekolah butuh identitas digital resmi yang bisa diperbarui sendiri, mulai dari profil, jurusan DKV & PPLG, karya siswa, guru, struktur organisasi, berita, sampai akses PPDB, tanpa harus mengubah kode setiap ada informasi baru.",
      solution:
        "Website profil publik dengan CMS berbasis peran (Superadmin, Admin Konten, Editor). Teks hero, statistik, struktur organisasi, menu, hingga tombol PPDB diambil dari database lewat REST API, jadi perubahan di dashboard langsung tampil di situs.",
      process:
        "Dimulai dari PRD dan sitemap, lalu perancangan sekitar 20 tabel database dengan Prisma, REST API Express dengan validasi Zod, halaman publik React, dan dashboard CMS. Desain diajukan ke pihak sekolah sebelum rilis.",
      challenges:
        "Struktur organisasi harus dinamis (relasi atasan–bawahan, bukan bagan statis), file media tidak boleh terhapus selama masih dipakai, dan akses admin harus aman: JWT di cookie HttpOnly, pemeriksaan CSRF, rate limit, serta batas hak akses per peran.",
      result:
        "Desain sudah disetujui (ACC) pihak sekolah dan website sedang disiapkan untuk rilis.",
      architecture:
        "React 19 + TypeScript + Vite + Tailwind → Express REST API (/api/v1, Zod, Multer, JWT) → Prisma ORM → MySQL 8 (produksi) / SQLite (pengembangan lokal).",
    },
  },
  {
    id: "atap",
    title: "Atap: Aplikasi Kasir & Stok",
    category: "Android / POS",
    status: "NEW",
    statusNote: "Siap demo · bisa take over",
    image: atapBeranda,
    imageAlt: "Layar beranda aplikasi kasir Atap di HP Android",
    logo: atapLogo,
    posters: [
      { src: atapKenalan, alt: "Poster Kenalan dengan ATAP: aplikasi kasir Android untuk usaha kecil" },
      { src: atapLaporan, alt: "Poster Laporan Usaha ATAP: ringkasan penjualan dan stok" },
    ],
    description:
      "Kasir Android untuk usaha kecil yang tetap jalan tanpa internet: tunai, QRIS, atau campuran; struk sesuai identitas toko; stok opname; tukar barang; laporan PDF; akun Owner, Supervisor, Kasir.",
    tech: ["Kotlin", "Android", "Offline-first"],
    // Belum rilis publik: belum ada link unduh. CTA mengarah ke WhatsApp untuk demo / take over.
    links: { project: null, source: null, demo: null },
    cta: {
      label: "Minta demo / info take over",
      text: "Halo Fadhil, saya tertarik dengan aplikasi kasir Atap. Boleh minta demo atau info take over?",
    },
    features: [
      "Kasir & manajemen transaksi",
      "Pembayaran tunai, QRIS, dan campuran",
      "Hitung kembalian otomatis",
      "Manajemen produk & inventori",
      "Stok opname",
      "Manajemen shift",
      "Laporan penjualan & ekspor PDF",
    ],
    gallery: [
      { src: atapQris, alt: "Layar pembayaran QRIS di aplikasi Atap", caption: "Pembayaran QRIS", portrait: true },
      { src: atapStok, alt: "Layar review selisih stok opname di aplikasi Atap", caption: "Review selisih stok opname", portrait: true },
      { src: atapPdf, alt: "Laporan usaha Atap dalam format PDF", caption: "Laporan PDF", portrait: true },
    ],
    caseStudy: {
      problem:
        "Usaha kecil butuh kasir yang tetap jalan saat internet putus, menerima berbagai cara bayar, dan mencatat stok tanpa buku manual.",
      solution:
        "Aplikasi kasir Android yang offline-first: transaksi tunai, QRIS, atau campuran dengan kembalian otomatis, struk sesuai identitas toko, manajemen produk dan stok, stok opname, tukar barang, shift, serta laporan penjualan yang bisa diekspor ke PDF.",
      process:
        "Dirancang mengikuti alur kerja kasir harian (transaksi, pembayaran, struk, stok, laporan). Setiap peran, yaitu Owner, Supervisor, dan Kasir, mendapat akses sesuai tugasnya.",
      challenges:
        "Menjaga data transaksi dan stok tetap konsisten tanpa koneksi internet, serta membuat pembayaran campuran (tunai + QRIS) tetap cepat dijalankan di layar HP.",
      result:
        "Belum rilis publik. Modul kasir, stok, shift, dan laporan sudah berjalan; aplikasi siap didemokan dan tersedia untuk take over.",
      architecture:
        "Aplikasi Android native (Kotlin) dengan penyimpanan lokal di perangkat (offline-first); laporan PDF dibuat langsung dari aplikasi.",
    },
  },
];

// Kartu ringkas di bawah grid project (tanpa modal case study).
export const EXTRA_PROJECTS = [
  {
    id: "rddev",
    title: "RdDev — Digital Solutions",
    status: "BUILDING",
    description:
      "Inisiatif pengembangan solusi digital yang mencakup website, aplikasi, dan teknologi berbasis kebutuhan pengguna.",
  },
  {
    id: "data-ai",
    title: "Data Analytics & AI Projects",
    status: "EXPERIMENT",
    description: "Eksplorasi pengolahan data, analisis data, NLP, Machine Learning, dan pemanfaatan AI.",
    relatedProjectId: "elden-sentiment",
  },
];

export const PROJECTS = [
  {
    id: "omnipos",
    title: "OmniPOS ERP",
    category: "ERP / POS / Laravel",
    status: "BUILDING",
    image: erpImage,
    description:
      "ERP dan Point of Sale self-hosted untuk UMKM, dengan perhitungan HPP berdasarkan skala usaha agar penentuan harga jual lebih terukur.",
    tech: ["Laravel", "PHP", "MySQL", "HPP", "REST API", "Blade / JavaScript"],
    links: { project: null, source: null, demo: null }, // belum tersedia — jangan buat link palsu
    caseStudy: {
      problem:
        "Banyak bisnis kecil bergantung pada POS berbasis cloud yang mengunci data mereka dan menagih biaya langganan berulang. Developer juga kesulitan memodifikasi sistem tertutup untuk kebutuhan spesifik klien.",
      solution:
        "POS self-hosted berbasis Laravel yang memberi bisnis kendali penuh atas data, dilengkapi modul HPP untuk menghitung biaya berdasarkan skala UMKM dan membantu menentukan margin serta harga jual.",
      process:
        "Perancangan skema transaksi, inventori, dan komponen biaya; pembangunan modul multi-role, antarmuka kasir, perhitungan HPP, serta lapisan REST API.",
      challenges:
        "Menjaga performa transaksi tetap cepat, memastikan konsistensi stok secara real-time, dan merancang struktur kode agar mudah diperluas tanpa mengorbankan kejelasan.",
      result:
        "Fondasi ERP modular yang dapat di-deploy sendiri dan membantu UMKM mengambil keputusan harga jual berbasis biaya, siap dikembangkan menjadi produk resellable.",
      architecture:
        "Laravel (MVC) + Blade/JavaScript untuk UI kasir, MySQL sebagai data store, dan REST API untuk sinkronisasi/integrasi pihak ketiga.",
    },
  },
  {
    id: "moment",
    title: "Moment",
    category: "Digital Product / Invitation",
    status: "BUILDING",
    image: momentImage,
    description: "Platform undangan digital dengan dashboard admin dan pilihan template untuk membuat momen acara lebih mudah dibagikan.",
    tech: ["React", "Web Development", "Digital Product", "Dashboard"],
    links: { project: null, source: null, demo: null },
    caseStudy: {
      problem: "Membuat dan mengelola undangan acara sering membutuhkan proses manual serta aset desain yang terpisah.",
      solution: "Platform undangan digital yang menyatukan pembuatan undangan, template, galeri, dan pengelolaan konten dalam satu dashboard.",
      process: "Perancangan alur admin, katalog template, halaman undangan, galeri, dan pengalaman berbagi yang responsif.",
      challenges: "Menjaga pengalaman pembuatan konten tetap sederhana sambil memberi ruang untuk variasi tema acara.",
      result: "Produk undangan digital yang siap dikembangkan dengan lebih banyak template dan fitur personalisasi.",
      architecture: "React untuk antarmuka produk dan dashboard, dengan struktur konten yang disiapkan untuk integrasi backend.",
    },
  },
  {
    id: "skolaone",
    title: "SkolaOne",
    category: "Education Technology / Information System",
    status: "BUILDING",
    image: skolaOneImage,
    description: "Sistem pendataan sekolah untuk mengelola absensi dan kebutuhan operasional warga sekolah.",
    tech: ["Web Development", "Dashboard", "Attendance", "Education Technology"],
    links: { project: null, source: null, demo: null },
    caseStudy: {
      problem: "Pendataan absensi dan aktivitas sekolah membutuhkan informasi yang rapi serta mudah diakses oleh peran yang berbeda.",
      solution: "Sistem informasi sekolah dengan dashboard terpisah untuk admin, guru, dan wali agar data operasional lebih terarah.",
      process: "Pemetaan peran pengguna, perancangan dashboard, dan penyusunan alur absensi serta pendataan sekolah.",
      challenges: "Menyajikan data yang relevan untuk tiap peran tanpa membuat proses administrasi menjadi rumit.",
      result: "Fondasi sistem pendataan sekolah yang dapat diperluas ke laporan, notifikasi, dan modul akademik.",
      architecture: "Web application berbasis role-based dashboard dengan modul absensi dan data sekolah sebagai inti sistem.",
    },
  },
  {
    id: "sekolah",
    title: "Website Sekolah",
    category: "Web Development / Education",
    status: "LIVE",
    image: sekolahImage,
    description: "Website sekolah untuk menyampaikan profil, informasi, program, dan aktivitas sekolah kepada publik.",
    tech: ["Web Development", "CMS", "Responsive UI", "Education"],
    links: { project: "https://masypipulosari.sch.id", source: null, demo: "https://masypipulosari.sch.id" },
    caseStudy: {
      problem: "Sekolah membutuhkan pusat informasi publik yang mudah diperbarui dan nyaman diakses dari perangkat mobile.",
      solution: "Website sekolah yang menempatkan identitas, informasi utama, dan konten kegiatan dalam struktur navigasi yang jelas.",
      process: "Penyusunan struktur halaman, pengolahan konten sekolah, dan implementasi tampilan responsif.",
      challenges: "Menyeimbangkan kebutuhan informasi yang beragam dengan tampilan yang tetap mudah dipindai.",
      result: "Kanal digital sekolah yang membantu publik menemukan informasi resmi dengan cepat.",
      architecture: "Website responsif dengan halaman informasi terstruktur dan konten yang dapat dikelola sesuai kebutuhan sekolah.",
    },
  },
  {
    id: "elden-sentiment",
    title: "BERT Sentiment Analysis",
    category: "Machine Learning / NLP",
    status: "EXPERIMENT",
    image: bertImage,
    description:
      "Sentiment analysis system for Steam reviews using BERT with comparison against traditional machine learning approaches.",
    tech: ["Python", "BERT", "PyTorch", "Transformers", "Scikit-learn", "Pandas"],
    links: { project: null, source: null, demo: null },
    hasCharts: true,
    caseStudy: {
      problem:
        "Ribuan review Steam sulit dipahami secara manual. Dibutuhkan cara otomatis untuk mengukur sentimen pemain dan membandingkan pendekatan modern (BERT) dengan metode ML tradisional.",
      solution:
        "Pipeline NLP yang membersihkan review, melatih classifier BERT (PyTorch/Transformers), lalu membandingkannya dengan baseline ML klasik (Scikit-learn) pada metrik yang sama.",
      process:
        "Pengumpulan & pembersihan data review, tokenisasi, fine-tuning BERT, pelatihan model baseline, evaluasi dengan confusion matrix, dan analisis aspek.",
      challenges:
        "Menangani teks review yang bising, ketidakseimbangan kelas sentimen, serta biaya komputasi fine-tuning model transformer.",
      result:
        "Perbandingan yang jelas antara pendekatan transformer dan ML tradisional, disertai visualisasi distribusi sentimen dan analisis per-aspek.",
      architecture:
        "Data (Pandas) → Preprocessing → [BERT via PyTorch/Transformers] & [Baseline via Scikit-learn] → Evaluasi & Visualisasi.",
    },
    // Visualisasi bersifat ilustratif dari struktur eksperimen (bukan angka final yang diverifikasi).
    charts: {
      distribution: [
        { name: "Positive", value: 80 },
        { name: "Neutral", value: 24 },
        { name: "Negative", value: 18 },
      ],
      comparison: [
        { model: "Logistic Reg.", accuracy: 78 },
        { model: "SVM", accuracy: 81 },
        { model: "Random Forest", accuracy: 80 },
        { model: "BERT", accuracy: 99 },
      ],
    },
  },
  {
    id: "rdcloth",
    title: "RdCloth",
    category: "Digital Business / E-Commerce",
    status: "LIVE",
    image: rdclothImage,
    description:
      "A custom apparel business experiment combining physical products, social media marketing, marketplace distribution, and a custom-built website.",
    tech: ["React", "Web Development", "E-Commerce", "Digital Marketing"],
    links: { project: null, source: null, demo: null },
    caseStudy: {
      problem:
        "Membangun brand apparel bukan hanya soal produk — butuh kanal penjualan, pemasaran, dan pengalaman web yang menyatukan semuanya.",
      solution:
        "Eksperimen bisnis apparel end-to-end: produk fisik, marketing media sosial, distribusi marketplace, dan website custom untuk memperkuat brand.",
      process:
        "Riset produk & branding, pembuatan konten pemasaran, listing di marketplace, dan pengembangan website custom sebagai storefront brand.",
      challenges:
        "Menyeimbangkan operasional produk fisik dengan pengembangan web, serta menyatukan banyak kanal penjualan menjadi satu identitas brand.",
      result:
        "Pemahaman menyeluruh tentang menjalankan digital business nyata — dari produksi hingga distribusi dan pengalaman web.",
      architecture:
        "Website custom (React) sebagai hub brand + integrasi kanal marketplace & media sosial untuk distribusi dan pemasaran.",
    },
  },
];

export const SERVICES = [
  {
    number: "01",
    title: "Web Development",
    desc: "Website, web application, REST API, Laravel system.",
  },
  {
    number: "02",
    title: "Custom Business System",
    desc: "POS, inventory, management system, internal tools.",
  },
  {
    number: "03",
    title: "Automation",
    desc: "Automation workflow, data processing, repetitive task automation.",
  },
  {
    number: "04",
    title: "Data & Analytics",
    desc: "Data cleaning, analysis, visualization, machine learning.",
  },
  {
    number: "05",
    title: "Digital Products",
    desc: "Source code, templates, tools, scripts, and web-based products.",
  },
];

export const PRODUCTS = [
  {
    name: "OmniPOS",
    status: "BUILDING",
    desc: "Self-hosted POS system berbasis Laravel yang dirancang untuk dijual kembali.",
    tag: "SaaS / POS",
  },
  {
    name: "RdCloth",
    status: "LIVE",
    desc: "Eksperimen bisnis apparel dengan produk fisik & website custom.",
    tag: "E-Commerce",
  },
  {
    name: "Developer Tools",
    status: "EXPERIMENT",
    desc: "Kumpulan tools kecil untuk mempercepat workflow development.",
    tag: "Tooling",
  },
  {
    name: "Templates",
    status: "COMING SOON",
    desc: "Starter kit & template siap pakai untuk web projects.",
    tag: "Product",
  },
  {
    name: "Automation Tools",
    status: "BUILDING",
    desc: "Script & bot untuk otomatisasi tugas berulang dan pemrosesan data.",
    tag: "Automation",
  },
];

export const CURRENTLY_BUILDING = [
  { label: "Building", value: "OmniPOS", accent: "emerald" },
  { label: "Exploring", value: "AI + Automation", accent: "cyan" },
  { label: "Experimenting", value: "Digital Products", accent: "violet" },
  { label: "Learning", value: "Modern React Architecture", accent: "indigo" },
];

// Experience — data asli. `period: null` = tidak ditampilkan.
export const EXPERIENCE = [
  {
    period: "Sep 2022 – sekarang",
    role: "Founder & Developer",
    org: "RdDev",
    desc: "Mengerjakan berbagai project web, data, automation, dan digital products.",
    points: [
      "Website dan application development",
      "Data analysis dan data processing",
      "Natural Language Processing (NLP)",
      "Machine Learning",
      "Excel VBA",
      "Pengembangan produk dan solusi digital",
    ],
  },
  {
    period: "Jun 2025 – sekarang",
    role: "Guru Informatika",
    org: "MA Plus Al-Furqon",
    desc: "Mengajar mata pelajaran Informatika serta mengembangkan pemahaman teknologi dan kompetensi digital siswa.",
  },
  {
    period: "Jun 2026 – sekarang",
    role: "Guru Pemrograman Berorientasi Objek",
    org: "SMKS Al-Falah Nagreg",
    desc: "Mengajar konsep Object-Oriented Programming lewat praktik pemrograman dan pengembangan perangkat lunak.",
  },
  {
    period: "7–9 Des 2026",
    role: "Digital Marketing Training Instructor",
    org: "BBPVP Bandung · PKBM Al-Furqon",
    desc: "Mengampu pelatihan Pemasaran Digital Pemula: strategi promosi, pemasaran digital, dan evaluasi.",
  },
];

export const EDUCATION = {
  degree: "Bachelor of Informatics Engineering (S.Kom.)",
  major: "S1 Teknik Informatika",
  institution: "STMIK IKMI Cirebon",
  gpa: "3.31 / 4.00",
  graduated: "29 November 2025",
};

// Nama sertifikasi saja — tanpa nomor, tanggal, atau tautan verifikasi.
export const CERTIFICATIONS = [
  "Junior Network Administrator — BNSP",
  "Python Certified Associate Programmer (PCAP)",
  "Cisco CCNAv7: Introduction to Networks",
  "Cisco Switching, Routing, and Wireless Essentials",
  "CyberOps Associate",
  "Oracle Java Fundamentals",
  "Oracle Database Design",
  "Oracle SQL",
  "NDG Linux Essentials",
  "RapidMiner Data Engineering Professional",
  "Oracle Big Data",
  "Dicoding Cloud Practitioner",
  "IT Essentials",
  "Kominfo Digital Entrepreneurship",
  "Kominfo x HelloMotion 2D Animation",
];

export const TEACHING = [
  { title: "OOP / PBO", desc: "Konsep object-oriented & Pemrograman Berorientasi Objek." },
  { title: "PHP", desc: "Dasar hingga penerapan backend PHP." },
  { title: "Laravel", desc: "Membangun aplikasi web dengan framework Laravel." },
  { title: "Basic Programming", desc: "Fondasi logika & algoritma pemrograman." },
  { title: "Web Development", desc: "Membangun website dari front-end ke back-end." },
];

export const CONTACT = {
  headline: "Have an idea? Let's build it.",
  subheadline:
    "Jika kamu memiliki project, ide produk, atau sekadar ingin berdiskusi tentang teknologi, feel free to reach out.",
  subjects: ["Web App", "Automation", "Consultation", "Full-Time Hire", "Other"],
};

export const STATUS_STYLES = {
  LIVE: "bg-[#DCEBD6] text-[#2F5A36]",
  BUILDING: "bg-[#F4E3B5] text-[#7A4520]",
  EXPERIMENT: "bg-[#E3E0F0] text-[#474075]",
  "COMING SOON": "bg-[#E9E1D0] text-[#4A564C]",
  NEW: "bg-[#DCEBD6] text-[#2F5A36]",
};
