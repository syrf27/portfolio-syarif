export interface NavItem {
  label: string;
  href: string;
}

export interface SiteMeta {
  brandName: string;
  title: string;
  description: string;
  navItems: NavItem[];
  copyright: string;
  email: string;
  linkedinUrl: string;
}

export interface HeroData {
  eyebrow: string;
  headline: string;
  roleAccent: string;
  subheadline: string;
  primaryCta: NavItem;
  secondaryCta: NavItem;
  highlights: string[];
  sceneCaption: string;
}

export interface ExpertiseItem {
  title: string;
  description: string;
  tools: string[];
}

export interface FeaturedProject {
  title: string;
  role: string;
  year: string;
  summary: string;
  tags: string[];
  visualLabel: string;
  statusLabel: string;
  demoUrl?: string;
  repoUrl?: string;
}

export interface LatestArticle {
  slug: string;
  title: string;
  date: string;
  category: string;
  summary: string;
  statusLabel: string;
  content?: string;
  readTime?: string;
}

export interface ClosingCtaData {
  heading: string;
  description: string;
  primaryCta: NavItem;
  secondaryCta: NavItem;
  contactNote: string;
}

export const siteMeta: SiteMeta = {
  brandName: "Alfian Syarif",
  title: "Muhammad Nur Alfian Syarif — Pengembang Sistem & Arsitektur Web",
  description:
    "Portofolio pribadi Muhammad Nur Alfian Syarif: CPNS Pusdiklat BPS RI, lulusan D4 Komputasi Statistik STIS, fokus pada pengembangan aplikasi berskala besar, arsitektur sistem, manajemen risiko TI, dan edukasi pemrograman.",
  navItems: [
    { label: "Beranda", href: "/" },
    { label: "Keahlian", href: "/#keahlian" },
    { label: "Proyek", href: "/#proyek" },
    { label: "Artikel", href: "/artikel" },
    { label: "Kontak", href: "/#kontak" },
  ],
  copyright: "© 2026 Muhammad Nur Alfian Syarif.",
  email: "alfianfurqon27@gmail.com",
  linkedinUrl: "https://id.linkedin.com/in/muhammad-nur-alfian-syarif",
};

export const heroData: HeroData = {
  eyebrow: "CPNS Pusdiklat BPS RI • Jakarta, Indonesia",
  headline: "Muhammad Nur Alfian Syarif",
  roleAccent: "Fullstack Developer & Arsitek Sistem",
  subheadline:
    "Lulusan D4 Komputasi Statistik Politeknik Statistika STIS yang berfokus pada pengembangan aplikasi berskala besar, arsitektur microservices, manajemen risiko TI, eksplorasi Web3, serta edukasi pemrograman melalui Asah Class dan Asah Koding.",
  primaryCta: {
    label: "Lihat Proyek",
    href: "#proyek",
  },
  secondaryCta: {
    label: "Hubungi",
    href: "#kontak",
  },
  highlights: [
    "D4 Komputasi Statistik — STIS",
    "Arsitektur Microservices (LMS NG)",
    "Founder Asah Koding & Asah Class",
  ],
  sceneCaption:
    "Simulasi 3D interaktif — arahkan kursor untuk melihat sudut pandang atau klik karakter untuk interaksi.",
};

export const expertiseItems: ExpertiseItem[] = [
  {
    title: "Pengembangan Aplikasi & Arsitektur Sistem",
    description:
      "Merancang dan membangun aplikasi web berskala besar berbasis microservices, pengelolaan endpoint API, basis data relasional maupun NoSQL, serta penerapan keamanan dan skalabilitas sistem.",
    tools: ["TypeScript", "Next.js", "Node.js", "Laravel", "Spring Boot", "PostgreSQL"],
  },
  {
    title: "Infrastruktur, Integrasi AI & Web3",
    description:
      "Mendukung keandalan layanan dan infrastruktur TI, mengintegrasikan layanan kecerdasan buatan untuk fitur pembelajaran, serta mengeksplorasi pengembangan smart contract.",
    tools: ["Docker", "Linux", "MongoDB", "MySQL", "Solidity", "Git"],
  },
  {
    title: "Kepemimpinan Teknis, Risiko TI & Edukasi",
    description:
      "Memimpin tim pengembang web, melakukan code review, menyusun strategi mitigasi risiko TI, serta aktif mengajar algoritma dan pemrograman bagi komunitas maupun umum.",
    tools: ["Code Review", "Manajemen Risiko TI", "Asah Class", "Asah Koding"],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    title: "LMS New Generation (LMS NG) — BPS RI",
    role: "Fullstack Developer Intern",
    year: "2025 – Sekarang",
    summary:
      "Merancang arsitektur microservices untuk mendukung beban concurrent tinggi hingga ratusan ribu pengguna, mengintegrasikan layanan AI untuk pembelajaran, serta membangun endpoint backend dan antarmuka frontend.",
    tags: ["Microservices", "AI Integration", "Backend API", "Frontend"],
    visualLabel: "Arsitektur LMS NG • BPS RI",
    statusLabel: "Studi kasus detail menyusul",
  },
  {
    title: "Asah Koding & Asah Class",
    role: "Founder & Tutor",
    year: "2022 – Sekarang",
    summary:
      "Mendirikan platform edukasi pemrograman dan kelas intensif Algoritma & Struktur Data, serta membantu lebih dari 10 organisasi dan pelaku bisnis melalui penyediaan aplikasi dan bot kustom.",
    tags: ["Edukasi Pemrograman", "Aplikasi Kustom", "Bot Otomasi"],
    visualLabel: "Platform Edukasi & Solusi Digital",
    statusLabel: "Studi kasus detail menyusul",
  },
  {
    title: "Sistem Pemilihan UKM & Portal BEM POLSTAT STIS",
    role: "Koordinator Biro Digitasi",
    year: "2023 – 2024",
    summary:
      "Memimpin tim dalam pengelolaan website organisasi, pembaruan data, refactoring kode program, serta mengakomodasi sistem pemilihan UKM bagi mahasiswa tingkat 1 dan 2.",
    tags: ["Web Development", "Refactoring", "Sistem Pemilihan"],
    visualLabel: "Portal Organisasi & Pemilihan UKM",
    statusLabel: "Studi kasus detail menyusul",
  },
];

export const latestArticles: LatestArticle[] = [
  {
    slug: "slot-artikel-arsitektur-sistem",
    title: "[Artikel Pertama — Menunggu Publikasi dari Alfian]",
    date: "Segera Hadir",
    category: "Arsitektur Sistem",
    summary:
      "Slot ini disiapkan untuk tulisan teknis seputar pengembangan sistem, microservices, atau manajemen risiko TI.",
    statusLabel: "Menunggu naskah final",
    readTime: "1 menit baca",
    content:
      "<p>Naskah artikel ini belum diisi. Anda dapat menulis atau menyunting konten lengkapnya langsung melalui <a href=\"/admin\">Admin Panel</a> menggunakan editor WYSIWYG.</p>",
  },
  {
    slug: "slot-artikel-pengembangan-web",
    title: "[Artikel Kedua — Menunggu Publikasi dari Alfian]",
    date: "Segera Hadir",
    category: "Pengembangan Web",
    summary:
      "Slot ini disiapkan untuk catatan praktik terbaik pengembangan aplikasi web, API, atau pengalaman memimpin tim.",
    statusLabel: "Menunggu naskah final",
    readTime: "1 menit baca",
    content:
      "<p>Naskah artikel ini belum diisi. Anda dapat menulis atau menyunting konten lengkapnya langsung melalui <a href=\"/admin\">Admin Panel</a> menggunakan editor WYSIWYG.</p>",
  },
  {
    slug: "slot-artikel-edukasi-web3",
    title: "[Artikel Ketiga — Menunggu Publikasi dari Alfian]",
    date: "Segera Hadir",
    category: "Edukasi & Web3",
    summary:
      "Slot ini disiapkan untuk materi pembelajaran pemrograman dari Asah Koding / Asah Class atau eksplorasi Web3.",
    statusLabel: "Menunggu naskah final",
    readTime: "1 menit baca",
    content:
      "<p>Naskah artikel ini belum diisi. Anda dapat menulis atau menyunting konten lengkapnya langsung melalui <a href=\"/admin\">Admin Panel</a> menggunakan editor WYSIWYG.</p>",
  },
];

export const closingCta: ClosingCtaData = {
  heading: "Ingin berdiskusi atau berkolaborasi?",
  description:
    "Terbuka untuk diskusi seputar pengembangan aplikasi web, arsitektur sistem, manajemen risiko TI, maupun kolaborasi edukasi pemrograman.",
  primaryCta: {
    label: "Kirim Email",
    href: "mailto:alfianfurqon27@gmail.com",
  },
  secondaryCta: {
    label: "LinkedIn",
    href: "https://id.linkedin.com/in/muhammad-nur-alfian-syarif",
  },
  contactNote: "Jakarta, Indonesia • alfianfurqon27@gmail.com",
};
