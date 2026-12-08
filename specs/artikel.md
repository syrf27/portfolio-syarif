# Spesifikasi Fitur: Artikel (Daftar & Halaman Detail)

**Status:** Diimplementasikan  
**Tanggal:** 2026-12-08  
**Cakupan:** Halaman Daftar Artikel (`/artikel`), Halaman Detail Statis (`/artikel/[slug]`), dan Pembaca Pratinjau Lokal (`/artikel/baca`)  

---

## 1. Tujuan Halaman
Menyediakan ruang baca yang nyaman, bersih, dan terstruktur untuk tulisan teknis pemilik situs (**Muhammad Nur Alfian Syarif**), baik artikel yang sudah dikomit di `src/data/home.ts` maupun draf/artikel baru yang dibuat melalui Admin Panel (`/admin`).

---

## 2. Struktur & Rute Halaman

### A. Daftar Artikel (`/artikel`)
- Menampilkan header editorial, filter kategori cepat (jika diperlukan), dan seluruh daftar artikel yang tersedia (sinkron dengan `localStorage` bila ada perubahan dari `/admin`).
- Setiap item artikel menampilkan tanggal terbit, kategori, estimasi waktu baca, judul, ringkasan, serta tautan langsung ke halaman baca.

### B. Halaman Detail Artikel (`/artikel/[slug]` & `/artikel/baca`)
- **Rute Statis (`/artikel/[slug]`):** Dihasilkan saat *build* melalui `getStaticPaths()` untuk seluruh artikel yang terdaftar di `src/data/home.ts`.
- **Rute Pembaca Dinamis Lokal (`/artikel/baca?slug=...`):** Memungkinkan artikel baru yang dibuat secara *local-first* di `/admin` (`localStorage`) langsung dibuka dan dibaca tanpa harus melakukan *rebuild* terlebih dahulu.
- **Komponen Konten Detail:**
  - Navigasi kembali (`← Kembali ke Daftar Artikel` / `Beranda`).
  - Metadata artikel: kategori (`Badge`), tanggal terbit, estimasi waktu baca, dan status.
  - Judul utama (`<h1>`) dan ringkasan pembuka (*lead paragraph*).
  - Isi artikel terformat (*rich text* hasil WYSIWYG) dengan tipografi editorial yang nyaman (`max-width: 68ch`, spasi paragraf lega, gaya heading, list, blockquote, dan blok kode).
  - Bagian navigasi bawah untuk kembali ke daftar artikel atau berdiskusi melalui bagian kontak.

---

## 3. Keamanan, Sanitasi & Aksesibilitas
- **Sanitasi HTML:** Seluruh konten HTML dari editor WYSIWYG disanitasi sebelum disimpan maupun dirender di sisi klien (menghapus tag berbahaya seperti `<script>`, `<iframe>`, atribut event `on*`, dan skema URL `javascript:`).
- **Aksesibilitas & SEO:** Urutan heading logis (`<h1>` judul artikel, `<h2>`/`<h3>` subbagian isi), dukungan tema Terang & Gelap, serta metadata `<title>` dan `<meta name="description">` per halaman.
