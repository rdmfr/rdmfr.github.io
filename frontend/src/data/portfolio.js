import profileImage from "../images/profile.jpeg";

// Central portfolio data — edit here to add/update content.
// Placeholder links are marked with `null` or "#"; replace with real URLs when available.

export const IDENTITY = {
  name: "M. Fadhilatur Ramadhan",
  logo: "RDMFR",
  role: "Full Stack Web Developer & Digital Product Builder",
  positioning:
    "Building useful digital products, web applications, and systems that solve real problems.",
  availability: "Available for Projects",
  avatarUrl:
    "https://static.prod-images.emergentagent.com/jobs/f57255ce-82a0-495f-ac4b-6475d38c7d9b/images/04d23dccf633ff0be9a0647e3adb794eb547dd86f0b5019ade03e71c42c4b629.jpeg",
};

// NOTE: replace these placeholders with real accounts when ready.
export const SOCIALS = {
  github: "https://github.com/Rdmfr",
  linkedin: "https://www.linkedin.com/in/rdmfr/",
  portfolio: "https://masypipulosari.sch.id",
  email: "rdmfr59@gmail.com",
};

export const NAV_LINKS = [
  { id: "home", label: "Home", index: "00" },
  { id: "about", label: "About", index: "01" },
  { id: "projects", label: "Projects", index: "02" },
  { id: "services", label: "Services", index: "03" },
  { id: "building", label: "Building", index: "04" },
  { id: "contact", label: "Contact", index: "05" },
];

export const HERO = {
  badge: "Available for Projects",
  headline: "Building Digital Products That Actually Solve Problems.",
  subheadline:
    "Full Stack Developer yang membangun website, aplikasi, automation, dan digital products menggunakan teknologi modern.",
};

export const ABOUT = {
  story:
    "Saya adalah developer yang senang membangun sesuatu dari nol. Dari website sederhana, sistem informasi, REST API, automation, hingga digital product yang dapat digunakan dan dijual kembali.",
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

export const PROJECTS = [
  {
    id: "omnipos",
    title: "OmniPOS Laravel Script",
    category: "SaaS / POS / Laravel",
    status: "BUILDING",
    image:
      "https://static.prod-images.emergentagent.com/jobs/f57255ce-82a0-495f-ac4b-6475d38c7d9b/images/ec7ab7755a5319f8298dfbca9efbce632b8f7feb4e4d28988780571d73cee682.jpeg",
    description:
      "Self-hosted Point of Sale system designed for businesses that need control over their own data and developers who need a customizable foundation.",
    tech: ["Laravel", "PHP", "MySQL", "REST API", "Blade / JavaScript"],
    links: { project: null, source: null, demo: null }, // belum tersedia — jangan buat link palsu
    caseStudy: {
      problem:
        "Banyak bisnis kecil bergantung pada POS berbasis cloud yang mengunci data mereka dan menagih biaya langganan berulang. Developer juga kesulitan memodifikasi sistem tertutup untuk kebutuhan spesifik klien.",
      solution:
        "POS self-hosted berbasis Laravel yang memberi bisnis kendali penuh atas data mereka, sekaligus menyediakan fondasi kode yang bersih dan mudah dikustomisasi untuk developer.",
      process:
        "Perancangan skema database transaksi & inventori, pembangunan modul autentikasi multi-role, antarmuka kasir cepat, dan lapisan REST API untuk integrasi eksternal.",
      challenges:
        "Menjaga performa transaksi tetap cepat, memastikan konsistensi stok secara real-time, dan merancang struktur kode agar mudah diperluas tanpa mengorbankan kejelasan.",
      result:
        "Fondasi POS modular yang dapat di-deploy sendiri, siap dikembangkan menjadi produk yang dapat dijual kembali (resellable).",
      architecture:
        "Laravel (MVC) + Blade/JavaScript untuk UI kasir, MySQL sebagai data store, dan REST API untuk sinkronisasi/integrasi pihak ketiga.",
    },
  },
  {
    id: "elden-sentiment",
    title: "Elden Ring Sentiment Analysis",
    category: "Machine Learning / NLP",
    status: "EXPERIMENT",
    image:
      "https://static.prod-images.emergentagent.com/jobs/f57255ce-82a0-495f-ac4b-6475d38c7d9b/images/42116c7cf7002e639997253a01f12e722f90fdb038b712a86fe83ba12f2fa900.jpeg",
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
        { name: "Positive", value: 58 },
        { name: "Neutral", value: 24 },
        { name: "Negative", value: 18 },
      ],
      comparison: [
        { model: "Logistic Reg.", accuracy: 78 },
        { model: "SVM", accuracy: 81 },
        { model: "Random Forest", accuracy: 80 },
        { model: "BERT", accuracy: 91 },
      ],
    },
  },
  {
    id: "rdcloth",
    title: "RdCloth",
    category: "Digital Business / E-Commerce",
    status: "LIVE",
    image:
      "https://static.prod-images.emergentagent.com/jobs/f57255ce-82a0-495f-ac4b-6475d38c7d9b/images/04071f30a1eb48910c2c4be697a2929d2e32cbed485dda5b9a3c30242ae652e0.jpeg",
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

// Experience — placeholder yang mudah diedit. Jangan mengarang perusahaan/tanggal.
export const EXPERIENCE = [
  {
    period: "Placeholder — edit period",
    role: "Teacher / Informatics Educator",
    org: "Placeholder — institution",
    desc: "Mengajar Informatika dan Pemrograman Berorientasi Objek.",
  },
  {
    period: "Placeholder — edit period",
    role: "Web Developer",
    org: "Placeholder — organization",
    desc: "Membangun website dan sistem berbasis Laravel.",
  },
  {
    period: "Placeholder — edit period",
    role: "Freelance / Digital Projects",
    org: "Independent",
    desc: "Mengerjakan berbagai project web, data, automation, dan digital products.",
  },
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
  BUILDING: "text-amber-300 border-amber-400/30 bg-amber-400/10",
  "COMING SOON": "text-sky-300 border-sky-400/30 bg-sky-400/10",
  LIVE: "text-emerald-300 border-emerald-400/30 bg-emerald-400/10",
  EXPERIMENT: "text-violet-300 border-violet-400/30 bg-violet-400/10",
};
