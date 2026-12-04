import webFarmease from '../assets/web_farmease.png';
import webFarmease2 from '../assets/web_farmease2.png';
import webIO from '../assets/web_IO_opt.jpg';
import webSekolah from '../assets/web_sekolah.png';
import webMorganJira from '../assets/web_morgan_jira.png';
import webElectricity from '../assets/web_electricity.jpg';

export const featuredProjects = [
  {
    slug: 'farmease',
    title: 'FARMEase',
    subtitle: 'Web-Based Sheep Farm Management Information System',
    category: 'Undergraduate Thesis · Real Client',
    role: 'Full Stack Developer',
    organization: 'Say Hi Agro Farm, Muaro Jambi',
    date: '2026',
    status: 'Completed & Verified',
    highlightBadge: '143/143 Tests Passing',
    summary:
      'Sistem informasi manajemen peternakan domba berbasis web untuk Say Hi Agro Farm (63 ekor domba) dengan deteksi inbreeding otomatis menggunakan Wright’s Path Coefficient hingga 5 generasi.',
    overview:
      'FARMEase dibangun sebagai solusi nyata bagi operasional Say Hi Agro Farm di Muaro Jambi. Kebutuhan sistem digali langsung melalui wawancara dengan pemilik, admin, dan operator lapangan untuk memantau populasi ternak, status kesehatan, tugas harian kandang, pertumbuhan berat badan, stok pakan, hingga pencegahan perkawinan sedarah (inbreeding).',
    highlights: [
      'Membangun sistem full-stack menggunakan Vue.js 3 + TypeScript di frontend dan Go (Fiber) + PostgreSQL REST API di backend.',
      'Mengimplementasikan algoritma deteksi inbreeding dengan Wright’s Path Coefficient yang menelusuri silsilah hingga 5 generasi, memberi peringatan jika data tidak lengkap, serta memblokir pencatatan kawin otomatis saat koefisien mencapai ≥ 6,25%.',
      'Menyediakan dashboard operasional terpadu: ringkasan populasi & status kesehatan, jadwal tugas rutin harian, grafik pertumbuhan berat badan, kepadatan kandang, tren panen kotoran ternak, distribusi kelahiran, dan monitoring stok nutrisi pakan.',
      'Diverifikasi menyeluruh melalui 143 skenario pengujian (84 unit test, 35 integration test, dan 24 system test) dengan hasil 100% lulus.'
    ],
    metrics: [
      { label: 'Test Scenarios', value: '143 Passing' },
      { label: 'Pedigree Depth', value: '5 Generations' },
      { label: 'Inbreeding Guard', value: '≥ 6.25% Block' },
      { label: 'Managed Livestock', value: '63 Sheep' }
    ],
    techStack: ['Vue.js 3', 'TypeScript', 'Go (Fiber)', 'PostgreSQL', 'REST API', 'Tailwind CSS'],
    images: [
      {
        src: webFarmease,
        title: 'Dashboard Operasional Kandang',
        caption:
          'Ringkasan populasi ternak per status kesehatan, tugas rutin harian peternakan, grafik rata-rata berat badan, serta kondisi & kepadatan tiap kandang.',
        isTall: true
      },
      {
        src: webFarmease2,
        title: 'Dashboard Analitik & Notifikasi Lengkap',
        caption:
          'Tampilan lengkap dengan notifikasi prediksi kelahiran domba, tren panen kotoran ternak bulanan, distribusi kelahiran per ras, dan monitoring ketersediaan stok pakan berdasarkan kategori nutrisi.',
        isTall: true
      }
    ],
    externalLinks: []
  },
  {
    slug: 'spenspra-digital',
    title: 'Spenspra Digital Ecosystem',
    subtitle: 'Single Sign-On Portal & Internal School Applications',
    category: 'Production · School Systems',
    role: 'School Systems Developer & Substitute Informatics Teacher',
    organization: 'SMP Negeri 1 Prambon, Sidoarjo',
    date: 'Sep 2026 – Dec 2026',
    status: 'Internal Production',
    highlightBadge: 'SSO + 5 School Modules',
    summary:
      'Portal layanan pendidikan terpadu berbasis Single Sign-On (SSO) yang menyatukan Spenspra Belajar (LMS & CBT Anti-Cheat), e-Rapor, e-Perpustakaan, dan Presensi Digital QR untuk SMP Negeri 1 Prambon.',
    overview:
      'Dikembangkan untuk mendigitalisasi administrasi akademik dan proses belajar-mengajar di SMP Negeri 1 Prambon, Sidoarjo. Melalui satu akun SSO resmi, guru, staf perpustakaan, dan siswa dapat mengakses seluruh ekosistem layanan sekolah secara terpusat.',
    highlights: [
      'Membangun arsitektur frontend dengan Next.js dan backend service menggunakan Go untuk menghubungkan seluruh layanan sekolah.',
      'Spenspra Belajar: platform pembelajaran daring, bank soal, penugasan mandiri, dan ujian CBT serentak dengan mode pengawasan kiosk anti-cheat.',
      'e-Rapor Spenspra: pengelolaan nilai akademik Kurikulum Merdeka, capaian tujuan pembelajaran (TP), buku induk wali kelas, dan pencetakan buku rapor.',
      'e-Perpustakaan & Presensi Digital QR: katalog buku fisik/digital dengan sirkulasi barcode RFID, serta presensi siswa real-time berbasis scan QR yang tersinkronisasi otomatis ke rekap kehadiran rapor.'
    ],
    metrics: [
      { label: 'Integrated Modules', value: '5 Services' },
      { label: 'Authentication', value: 'Unified SSO' },
      { label: 'Core Stack', value: 'Next.js + Go' },
      { label: 'Role Coverage', value: 'Full Stack' }
    ],
    techStack: ['Next.js', 'Go', 'TypeScript', 'PostgreSQL', 'REST API', 'Tailwind CSS', 'SSO'],
    images: [
      {
        src: webSekolah,
        title: 'Portal Single Sign-On Spenspra Digital',
        caption:
          'Gerbang layanan terpadu SMP Negeri 1 Prambon yang menghubungkan Spenspra Belajar, e-Rapor Spenspra, e-Perpustakaan, Presensi Digital QR, dan akses langsung e-Rapor Kemdikbud.',
        isTall: false
      }
    ],
    externalLinks: []
  },
  {
    slug: 'international-office',
    title: 'International Office Website',
    subtitle: 'International Student Exchange Platform & Admin CMS',
    category: 'Internship (Kerja Praktik)',
    role: 'Full Stack Web Developer Intern',
    organization: 'Directorate of Education, Universitas Pertamina',
    date: 'Sep 2025 – Jan 2026',
    status: 'Internal Staging (Not Yet Publicly Launched)',
    highlightBadge: 'Laravel 11 Refactor',
    summary:
      'Pengembangan dan refactoring codebase Laravel 11 untuk website pertukaran mahasiswa internasional Universitas Pertamina, lengkap dengan modul registrasi, CMS, notifikasi, dan admin dashboard.',
    overview:
      'Sebagai Full Stack Web Developer Intern di Direktorat Pendidikan Universitas Pertamina, saya terlibat dari tahap analisis kebutuhan, pembuatan use case diagram dan wireframe, hingga implementasi dan refactoring skema database pada codebase Laravel 11 yang sudah ada.',
    highlights: [
      'Melakukan extend dan refactoring codebase Laravel 11 (PHP, MVC) untuk portal International Office Universitas Pertamina.',
      'Membangun modul pendaftaran program pertukaran mahasiswa dengan validasi data dan upload dokumen persyaratan.',
      'Mengembangkan sistem CMS untuk berita, kalender event, program unggulan, testimoni, notifikasi, serta admin dashboard pengelolaan aplikasi mahasiswa.',
      'Merancang ulang (refactor) skema database relasional untuk entitas program, kemitraan internasional (partnerships), dan pendaftaran mahasiswa.'
    ],
    metrics: [
      { label: 'Framework', value: 'Laravel 11' },
      { label: 'Architecture', value: 'PHP MVC' },
      { label: 'Deliverables', value: 'Portal + CMS' },
      { label: 'DB Work', value: 'Schema Refactor' }
    ],
    techStack: ['Laravel 11', 'PHP', 'MySQL', 'Tailwind CSS', 'JavaScript', 'Blade MVC'],
    images: [
      {
        src: webIO,
        title: 'Landing Page International Office Universitas Pertamina',
        caption:
          'Halaman utama portal International Office mencakup hero kemitraan global, News & Events, statistik universitas, Services & Information, kalender acara, program unggulan, testimoni, hingga integrasi media sosial dan profil video.',
        isTall: true
      }
    ],
    externalLinks: []
  },
  {
    slug: 'morgan-ticketing',
    title: 'MORGAN — Facility Incident Ticketing',
    subtitle: 'Internal Facility Incident Management Backend System',
    category: 'Backend Internship',
    role: 'Backend Developer Intern',
    organization: 'Directorate of Education, Universitas Pertamina',
    date: 'Jan 2026 – Jul 2026',
    status: 'Internal Production (50+ Users)',
    highlightBadge: 'Go Fiber · Redis · RabbitMQ',
    summary:
      'Layanan backend dan REST API berbasis Go (Fiber), PostgreSQL, Redis, dan RabbitMQ untuk sistem pelaporan & pelacakan tiket insiden fasilitas kampus yang digunakan oleh 50+ pengguna.',
    overview:
      'MORGAN adalah sistem ticketing insiden fasilitas internal Universitas Pertamina yang digunakan oleh staf housekeeping, dosen, dan administrator. Fokus utama saya adalah membangun layanan backend yang andal, terstruktur, dan mudah dilacak di setiap tahap penanganan laporan.',
    highlights: [
      'Membangun backend service dan REST API menggunakan Go (Fiber) dengan PostgreSQL, caching Redis, dan message broker RabbitMQ.',
      'Menyelesaikan 10 backend ticket (mayoritas CRUD endpoint master data lintas tabel database) dan berkolaborasi langsung dengan tim frontend melalui Git untuk integrasi API.',
      'Mengimplementasikan alur kerja ticketing end-to-end mulai dari pengajuan laporan, validasi, tindak lanjut, hingga penyelesaian agar setiap insiden dapat ditelusuri.',
      'Merancang skema database relasional ternormalisasi beserta relasi antar-tabel, serta menerapkan autentikasi dan Role-Based Access Control (RBAC).'
    ],
    metrics: [
      { label: 'Active Users', value: '50+ Staff' },
      { label: 'Tickets Delivered', value: '10 Backend' },
      { label: 'Messaging & Cache', value: 'RabbitMQ + Redis' },
      { label: 'Security', value: 'Auth & RBAC' }
    ],
    techStack: ['Go (Fiber)', 'PostgreSQL', 'Redis', 'RabbitMQ', 'REST API', 'Swagger', 'RBAC', 'Jira Scrum'],
    images: [
      {
        src: webMorganJira,
        title: 'Jira Scrum Board — MorganUPertamina Team (Sprint 2)',
        caption:
          'Bukti penyelesaian task backend di Jira (assignee MH) melalui alur Scrum (In Progress → In Review → Testing → Merged → Done), termasuk master data repair report (SCRUM-144), perbaikan endpoint ticket rating & dokumentasi Swagger (SCRUM-149), refactor endpoint ticket accept (SCRUM-135), serta integrasi BE-to-FE ticket completed (SCRUM-102).',
        isTall: false
      }
    ],
    architecture: {
      title: 'Backend Service & Ticketing Architecture',
      layers: [
        { name: 'Client Layer', detail: 'Housekeeping, Lecturers & Admin Web UI (50+ users)' },
        { name: 'API Gateway / Service', detail: 'Go (Fiber) REST API · Auth & Role-Based Access Control' },
        { name: 'Async & Caching', detail: 'RabbitMQ Event Queue · Redis Cache Layer' },
        { name: 'Persistence', detail: 'Normalized PostgreSQL Relational Schema & Master Data' }
      ]
    },
    externalLinks: []
  },
  {
    slug: 'electricity-monitoring',
    title: 'Electricity Usage Monitoring System',
    subtitle: 'Building-Level Energy Monitoring Backend & API',
    category: 'Capstone Course Project',
    role: 'Backend Developer (Multi-Disciplinary Team)',
    organization: 'Sustainability Center · Universitas Pertamina',
    date: 'Sep 2025 – Jan 2026',
    status: 'Completed',
    highlightBadge: 'Next.js API + PostgreSQL',
    summary:
      'Sistem pemantauan konsumsi & tagihan listrik tingkat gedung untuk Sustainability Center Universitas Pertamina dengan Next.js API Routes, PostgreSQL, fitur import/export data, dan RBAC.',
    overview:
      'Proyek Capstone lintas disiplin untuk Sustainability Center Universitas Pertamina guna memantau dan mengelola data konsumsi (kWh) serta tagihan listrik per panel gedung (GL, GOR, Modular). Saya bertanggung jawab pada perancangan skema database PostgreSQL dan pengembangan Next.js API Routes agar seluruh operasi CRUD, filter panel, import/export, serta hak akses pengguna berjalan aman dan terstruktur.',
    highlights: [
      'Berkolaborasi sebagai Backend Developer dalam tim multidisiplin untuk membangun sistem pemantauan konsumsi dan tagihan listrik gedung.',
      'Membangun endpoint REST menggunakan Next.js API Routes yang terhubung ke PostgreSQL untuk manajemen data panel (CRUD, filter nama panel, pagination, serta import/export data).',
      'Merancang skema database relasional untuk pencatatan pemakaian kWh dan tagihan listrik bulanan per gedung/panel.',
      'Mengimplementasikan autentikasi pengguna dan role-based authorization (RBAC) untuk membatasi akses data operasional dan admin.'
    ],
    metrics: [
      { label: 'API Layer', value: 'Next.js Routes' },
      { label: 'Database', value: 'PostgreSQL' },
      { label: 'Access Control', value: 'Auth & RBAC' },
      { label: 'Team Model', value: 'Multi-Disciplinary' }
    ],
    techStack: ['Next.js API Routes', 'PostgreSQL', 'TypeScript', 'REST API', 'RBAC'],
    images: [
      {
        src: webElectricity,
        title: 'Halaman Data Tagihan Listrik — Sustainability Center',
        caption:
          'Antarmuka pengelolaan data tagihan dan konsumsi listrik (kWh) per panel gedung (GL 01/02, GOR 01/02, Modular 01), dilengkapi fitur Filter Nama Panel, Export/Import Data, CRUD tagihan, pagination, serta Mode Buta Warna.',
        isTall: true
      }
    ],
    architecture: {
      title: 'Energy Monitoring Data Flow',
      layers: [
        { name: 'Data Ingestion', detail: 'Building-level electricity usage records & monitoring inputs' },
        { name: 'Backend API', detail: 'Next.js API Routes · Authentication & Role-Based Authorization' },
        { name: 'Database', detail: 'PostgreSQL Relational Schema for Building Metrics' }
      ]
    },
    externalLinks: []
  }
];

export const otherProjects = [
  {
    slug: 'bantuin-app',
    title: 'Bantuin — Daily Task App',
    subtitle: 'Mobile App + UI/UX Prototype & SRS/SDD Documentation',
    category: 'Mobile & HCI Course Project',
    role: 'Mobile Developer & UI/UX Designer',
    organization: 'Universitas Pertamina',
    date: 'Jan 2025 – Jul 2025',
    status: 'Completed',
    highlightBadge: 'Flutter · Firebase · Figma',
    summary:
      'Aplikasi mobile manajemen tugas harian berbasis Flutter & Firebase, dilengkapi dokumentasi SRS/SDD serta prototipe UI/UX high-fidelity di Figma.',
    overview:
      'Bantuin dirancang untuk membantu pengguna mengatur dan memantau aktivitas harian secara praktis. Proyek ini mencakup perancangan user flow dan prototipe hi-fi di Figma, penyusunan dokumen teknis SRS & SDD, hingga implementasi aplikasi mobile dengan Flutter dan Firebase.',
    highlights: [
      'Mengembangkan aplikasi mobile manajemen tugas harian dengan Flutter dan integrasi backend Firebase.',
      'Menyusun dokumentasi rekayasa perangkat lunak lengkap berupa SRS (Software Requirements Specification) dan SDD (Software Design Document).',
      'Merancang user flow, wireframe, dan prototipe high-fidelity interaktif menggunakan Figma.'
    ],
    metrics: [
      { label: 'Platform', value: 'Flutter Mobile' },
      { label: 'Backend', value: 'Firebase' },
      { label: 'Docs', value: 'SRS & SDD' }
    ],
    techStack: ['Flutter', 'Dart', 'Firebase', 'Figma', 'SRS/SDD'],
    images: [],
    externalLinks: [
      { label: 'GitHub Repository', url: 'https://github.com/FarisFarhan17/Bantuin_Apk' },
      {
        label: 'Figma Prototype',
        url: 'https://www.figma.com/design/M4c5YhSJaNV6TLIJ7boX3u/Aplikasi-Bantuin-faris?node-id=9-5'
      }
    ]
  },
  {
    slug: 'kiquals',
    title: 'Kiquals — Children’s Quiz Web App',
    subtitle: 'Interactive Educational Quiz Platform',
    category: 'Web Programming Project',
    role: 'Web Developer',
    organization: 'Universitas Pertamina',
    date: 'Sep 2024 – Dec 2024',
    status: 'Completed',
    highlightBadge: 'Laravel · MySQL',
    summary:
      'Aplikasi web kuis edukatif untuk anak-anak berbasis Laravel dan MySQL dengan fitur autentikasi dan tampilan responsif.',
    overview:
      'Kiquals merupakan aplikasi kuis berbasis web yang dirancang ramah anak dengan antarmuka responsif, manajemen soal dan skor, serta sistem autentikasi pengguna menggunakan Laravel dan MySQL.',
    highlights: [
      'Membangun aplikasi web edukasi dengan Laravel dan database relasional MySQL.',
      'Mengimplementasikan autentikasi pengguna, pengelolaan kuis, dan layout responsif.'
    ],
    metrics: [
      { label: 'Backend', value: 'Laravel' },
      { label: 'Database', value: 'MySQL' }
    ],
    techStack: ['Laravel', 'PHP', 'MySQL', 'HTML', 'CSS'],
    images: [],
    externalLinks: [
      { label: 'GitHub Repository', url: 'https://github.com/MuhammadHamidy/TubesPemograman-web' }
    ]
  },
  {
    slug: 'renewable-energy-stock-ml',
    title: 'Renewable Energy Stock Prediction',
    subtitle: 'Time-Series Forecasting with LSTM & GRU',
    category: 'Machine Learning Project',
    role: 'Machine Learning Developer',
    organization: 'Universitas Pertamina',
    date: 'Jan 2025 – Jul 2025',
    status: 'Completed',
    highlightBadge: 'Python · LSTM · GRU',
    summary:
      'Model deep learning LSTM dan GRU berbasis Python untuk memprediksi pergerakan harga saham energi terbarukan menggunakan data time-series.',
    overview:
      'Membandingkan performa arsitektur recurrent neural network (LSTM dan GRU) dalam memprediksi tren harga saham sektor energi terbarukan berbasis data historis time-series.',
    highlights: [
      'Melakukan preprocessing data historis saham time-series dan normalisasi fitur.',
      'Melatih serta mengevaluasi model prediksi berbasis LSTM dan GRU menggunakan Python.'
    ],
    metrics: [
      { label: 'Models', value: 'LSTM & GRU' },
      { label: 'Language', value: 'Python' }
    ],
    techStack: ['Python', 'LSTM', 'GRU', 'Time-Series Analysis'],
    images: [],
    externalLinks: [
      { label: 'GitHub Repository', url: 'https://github.com/MuhammadHamidy/Project-ML-Saham' }
    ]
  },
  {
    slug: 'waste-management-powerbi',
    title: 'Waste Management Dashboard',
    subtitle: 'Interactive Data Visualization in Power BI',
    category: 'Data Visualization Project',
    role: 'Data Visualization Analyst',
    organization: 'Universitas Pertamina',
    date: 'Jan 2025 – Jul 2025',
    status: 'Completed',
    highlightBadge: 'Power BI',
    summary:
      'Dashboard analitik interaktif di Power BI untuk mengolah, memvisualisasikan, dan menyajikan insight data pengelolaan sampah.',
    overview:
      'Menyajikan analisis komprehensif data pengelolaan sampah dalam bentuk dashboard Power BI yang interaktif guna mendukung pengambilan keputusan berbasis data.',
    highlights: [
      'Membersihkan dan memodelkan dataset pengelolaan sampah untuk kebutuhan visualisasi.',
      'Merancang dashboard Power BI interaktif dengan filter dinamis dan metrik utama.'
    ],
    metrics: [{ label: 'BI Tool', value: 'Power BI' }],
    techStack: ['Power BI', 'Data Modeling', 'Data Visualization'],
    images: [],
    externalLinks: [
      {
        label: 'View Dashboard Files',
        url: 'https://drive.google.com/drive/folders/1OhYMeF0QNw7FVfLHKQSWPgvjRllg-5aO?usp=sharing'
      }
    ]
  },
  {
    slug: 'eventnet-uiux',
    title: 'EventNet — SME & Event Platform UI/UX',
    subtitle: 'Competition UI/UX Design Prototype',
    category: 'UI/UX Competition Project',
    role: 'UI/UX Designer',
    organization: 'Universitas Pertamina',
    date: 'Jul 2024 – Sep 2024',
    status: 'Completed',
    highlightBadge: 'Figma UI/UX',
    summary:
      'Desain UI/UX platform yang menghubungkan UMKM dengan event terdekat serta memungkinkan pengunjung melihat tenant dan pre-order produk sebelum acara.',
    overview:
      'EventNet dirancang dalam proyek kompetisi untuk menjembatani pelaku UMKM dengan penyelenggara event serta mempermudah pengunjung melakukan eksplorasi tenant dan pemesanan awal (pre-order).',
    highlights: [
      'Merancang alur pengguna untuk UMKM, penyelenggara event, dan pengunjung.',
      'Membuat desain antarmuka dan prototipe interaktif di Figma.'
    ],
    metrics: [{ label: 'Design Tool', value: 'Figma' }],
    techStack: ['Figma', 'UI/UX Design', 'Prototyping'],
    images: [],
    externalLinks: [
      {
        label: 'Open Figma Design',
        url: 'https://www.figma.com/design/IMlE0OMQmCPS2S5Wuh5BX4/EventNet?node-id=0-1&t=nUWvVrk7UwqMF8J8-1'
      }
    ]
  },
  {
    slug: 'linear-algebra-game',
    title: 'Linear Algebra Educational Web Game',
    subtitle: 'Interactive JavaScript Math Visualization Game',
    category: 'Linear Algebra Course Project',
    role: 'Web Game Developer',
    organization: 'Universitas Pertamina',
    date: 'Sep 2023 – Dec 2023',
    status: 'Live Demo',
    highlightBadge: 'JavaScript Game',
    summary:
      'Game edukasi berbasis web menggunakan JavaScript untuk memvisualisasikan konsep-konsep Aljabar Linear secara interaktif.',
    overview:
      'Mengubah konsep abstrak Aljabar Linear menjadi permainan web interaktif agar lebih mudah dipahami secara visual langsung di browser.',
    highlights: [
      'Mengembangkan mekanik game dan visualisasi interaktif berbasis HTML, CSS, dan JavaScript.',
      'Dipublikasikan secara langsung melalui GitHub Pages.'
    ],
    metrics: [{ label: 'Platform', value: 'Web (GitHub Pages)' }],
    techStack: ['JavaScript', 'HTML', 'CSS'],
    images: [],
    externalLinks: [{ label: 'Play Live Demo', url: 'https://muhammadhamidy.github.io/' }]
  }
];

export const allProjects = [...featuredProjects, ...otherProjects];

export const workExperiences = [
  {
    date: 'Sep 2026 – Dec 2026',
    title: 'Substitute Informatics Teacher & School Systems Developer',
    company: 'SMP Negeri 1 Prambon, Sidoarjo',
    type: 'Full-Time / Contract',
    highlights: [
      'Built internal school applications (eRapor, ePerpus, attendance, and CBT exams) with Next.js and Go, covering both frontend and backend.',
      'Taught Informatics in grades 8 and 9 and prepared learning materials, worksheets, and exam questions.'
    ],
    projectSlug: 'spenspra-digital'
  },
  {
    date: 'Jan 2026 – Jul 2026',
    title: 'Backend Developer Intern — MORGAN (Facility Incident Ticketing System)',
    company: 'Directorate of Education, Universitas Pertamina, Jakarta Selatan',
    type: 'Internship',
    highlights: [
      'Built backend services and REST APIs in Go (Fiber) with PostgreSQL, Redis, and RabbitMQ for an internal ticketing system used by 50+ users.',
      'Delivered 10 backend tickets (CRUD master data endpoints) and collaborated with the frontend team via Git for API integration.',
      'Implemented full ticketing lifecycle logic (submission, validation, follow-up, completion), normalized relational schema, authentication, and RBAC.'
    ],
    projectSlug: 'morgan-ticketing'
  },
  {
    date: 'Sep 2025 – Jan 2026',
    title: 'Full Stack Web Developer Intern (Kerja Praktik) — International Office Website',
    company: 'Directorate of Education, Universitas Pertamina, Jakarta Selatan',
    type: 'Internship',
    highlights: [
      'Extended and refactored an existing Laravel 11 (PHP, MVC) codebase for an international student exchange website, from requirements to use case diagrams and wireframes.',
      'Built the program registration module with validation and document upload, plus a CMS, notifications, and an admin dashboard.',
      'Refactored the relational database schema for programs, partnerships, and student applications.'
    ],
    projectSlug: 'international-office'
  },
  {
    date: 'Jan 2024 – Jul 2024',
    title: 'Teaching Assistant — Operating Systems Lab',
    company: 'Universitas Pertamina, Jakarta Selatan',
    type: 'Academic',
    highlights: [
      'Assisted students with Linux OS laboratory sessions, focusing on process management, shell operations, and core operating system concepts.'
    ]
  }
];

export const achievements = [
  {
    year: '2025',
    title: 'Top 10 Finalist',
    event: 'APECX 2025 Paper & Poster Competition',
    description:
      'Selected among the Top 10 Finalists in the APECX 2025 Paper & Poster Competition.'
  }
];

export const organizationalExperiences = [
  {
    date: 'Jan 2025 – 2026',
    title: 'Secretary 1',
    organization: 'Student Association of Computer Science, Universitas Pertamina',
    description:
      'Managed documentation and meeting minutes with Google Workspace and Notion, and coordinated 4 departments and 50+ members.'
  },
  {
    date: 'Sep 2023 – Sep 2024',
    title: 'Head of Sponsorship Division',
    organization: 'CITE UP 2024, Universitas Pertamina',
    description:
      'Secured IDR 10+ million in sponsorship from 2 companies (Pertamina and MilleaLab) and increased event participation by 50%.'
  }
];
