export interface NavItem {
  label: string;
  href: string;
}

export interface SiteMeta {
  ownerPlaceholder: string;
  title: string;
  description: string;
  navItems: NavItem[];
  copyright: string;
  externalLinksNote: string;
}

export interface HeroData {
  eyebrow: string;
  headline: string;
  subheadline: string;
  primaryCta: NavItem;
  secondaryCta: NavItem;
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
}

export interface LatestArticle {
  title: string;
  date: string;
  category: string;
  summary: string;
  statusLabel: string;
}

export interface ClosingCtaData {
  heading: string;
  description: string;
  primaryCta: NavItem;
  contactPlaceholder: string;
}

export const siteMeta: SiteMeta = {
  ownerPlaceholder: "Alfian [Nama Lengkap / Handle]",
  title: "Alfian — Portofolio Pribadi [Peran Utama]",
  description:
    "Portofolio pribadi [Nama Pemilik]: profil singkat, fokus keahlian, proyek pilihan, dan tulisan terbaru.",
  navItems: [
    { label: "Beranda", href: "/" },
    { label: "Keahlian", href: "#keahlian" },
    { label: "Proyek", href: "#proyek" },
    { label: "Artikel", href: "#artikel" },
    { label: "Kontak", href: "#kontak" },
  ],
  copyright: "© 2026 [Nama Pemilik]. Seluruh konten menunggu konfirmasi data final.",
  externalLinksNote:
    "Tautan GitHub, LinkedIn, dan email akan ditambahkan setelah dikonfirmasi.",
};

export const heroData: HeroData = {
  eyebrow: "[Status / Lokasi — Opsional]",
  headline: "[Nama Pemilik] — [Peran / Fokus Utama]",
  subheadline:
    "[Placeholder bio singkat 1–2 kalimat: jelaskan bidang kerja utama dan jenis karya yang dibangun tanpa klaim generik.]",
  primaryCta: {
    label: "Lihat Proyek",
    href: "#proyek",
  },
  secondaryCta: {
    label: "Hubungi",
    href: "#kontak",
  },
  sceneCaption: "Pratinjau 3D placeholder — siap diganti aset Blender (.glb) & render statis.",
};

export const expertiseItems: ExpertiseItem[] = [
  {
    title: "[Fokus Keahlian 1]",
    description:
      "[Placeholder deskripsi 1–2 kalimat mengenai cakupan kerja dan pendekatan pada bidang keahlian pertama.]",
    tools: ["[Alat 1]", "[Alat 2]", "[Alat 3]"],
  },
  {
    title: "[Fokus Keahlian 2]",
    description:
      "[Placeholder deskripsi 1–2 kalimat mengenai cakupan kerja dan pendekatan pada bidang keahlian kedua.]",
    tools: ["[Alat 1]", "[Alat 2]", "[Alat 3]"],
  },
  {
    title: "[Fokus Keahlian 3]",
    description:
      "[Placeholder deskripsi 1–2 kalimat mengenai cakupan kerja dan pendekatan pada bidang keahlian ketiga.]",
    tools: ["[Alat 1]", "[Alat 2]", "[Alat 3]"],
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    title: "[Judul Proyek Pilihan 1]",
    role: "[Peran Anda]",
    year: "[Tahun]",
    summary:
      "[Placeholder ringkasan 1–2 kalimat: konteks masalah yang diselesaikan dan kontribusi nyata Anda.]",
    tags: ["[Teknologi 1]", "[Teknologi 2]", "[Teknologi 3]"],
    visualLabel: "Placeholder visual proyek (rasio 16:10)",
    statusLabel: "Halaman detail proyek menyusul",
  },
  {
    title: "[Judul Proyek Pilihan 2]",
    role: "[Peran Anda]",
    year: "[Tahun]",
    summary:
      "[Placeholder ringkasan 1–2 kalimat: konteks masalah yang diselesaikan dan kontribusi nyata Anda.]",
    tags: ["[Teknologi 1]", "[Teknologi 2]", "[Teknologi 3]"],
    visualLabel: "Placeholder visual proyek (rasio 16:10)",
    statusLabel: "Halaman detail proyek menyusul",
  },
  {
    title: "[Judul Proyek Pilihan 3]",
    role: "[Peran Anda]",
    year: "[Tahun]",
    summary:
      "[Placeholder ringkasan 1–2 kalimat: konteks masalah yang diselesaikan dan kontribusi nyata Anda.]",
    tags: ["[Teknologi 1]", "[Teknologi 2]", "[Teknologi 3]"],
    visualLabel: "Placeholder visual proyek (rasio 16:10)",
    statusLabel: "Halaman detail proyek menyusul",
  },
];

export const latestArticles: LatestArticle[] = [
  {
    title: "[Judul Artikel Terbaru 1]",
    date: "[YYYY-MM-DD]",
    category: "[Kategori]",
    summary: "[Placeholder ringkasan 1 kalimat mengenai topik atau catatan teknis yang dibahas.]",
    statusLabel: "Halaman artikel menyusul",
  },
  {
    title: "[Judul Artikel Terbaru 2]",
    date: "[YYYY-MM-DD]",
    category: "[Kategori]",
    summary: "[Placeholder ringkasan 1 kalimat mengenai topik atau catatan teknis yang dibahas.]",
    statusLabel: "Halaman artikel menyusul",
  },
  {
    title: "[Judul Artikel Terbaru 3]",
    date: "[YYYY-MM-DD]",
    category: "[Kategori]",
    summary: "[Placeholder ringkasan 1 kalimat mengenai topik atau catatan teknis yang dibahas.]",
    statusLabel: "Halaman artikel menyusul",
  },
];

export const closingCta: ClosingCtaData = {
  heading: "Ingin berdiskusi atau berkolaborasi?",
  description:
    "[Placeholder ajakan singkat untuk menghubungi Anda terkait proyek, peran, atau diskusi teknis.]",
  primaryCta: {
    label: "Kirim Pesan [Email Placeholder]",
    href: "#kontak",
  },
  contactPlaceholder: "Email / tautan kontak akan diisi setelah dikonfirmasi oleh Alfian.",
};
