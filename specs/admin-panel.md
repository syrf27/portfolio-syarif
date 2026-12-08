# Spesifikasi Fitur: Admin Panel (Artikel & Showcase)

**Status:** Diimplementasikan (Fase 1 — Static / Local-First)  
**Tanggal:** 2026-12-08  
**Cakupan:** Halaman Admin Panel (`/admin`) untuk mengelola Artikel dan Showcase Proyek  

---

## 1. Tujuan & Konteks Arsitektur

### Tujuan
Menyediakan antarmuka yang bersih, cepat, dan terstruktur bagi pemilik situs (**Muhammad Nur Alfian Syarif**) untuk membuat, menyunting, menghapus, dan mengekspor data **Artikel** serta **Showcase Proyek** tanpa harus menulis kode TypeScript/JSON secara manual setiap kali ingin menambah konten.

### Konteks Teknis (Static-First Astro)
Berdasarkan `DECISIONS.md` dan `astro.config.mjs`:
- Situs saat ini berjalan dalam mode **Astro Static (`output: "static"`)** tanpa server adapter, API backend, atau database eksternal.
- Oleh karena itu, **Fase 1 Admin Panel** dirancang dengan pendekatan **Local-First + Export/Import**:
  1. Perubahan data disimpan secara langsung di `localStorage` browser (`portfolio_admin_articles` dan `portfolio_admin_projects`) agar pemilik dapat melihat pratinjau langsung di Beranda (`/`).
  2. Pemilik dapat mengekspor seluruh perubahan ke format **JSON** atau menyalin potongan kode **TypeScript** siap tempel untuk memperbarui `src/data/home.ts` sebelum melakukan *commit* dan *build* produksi.
  3. Pendekatan ini menjaga situs tetap ringan, tanpa kredensial/rahasia di sisi klien, dan siap ditingkatkan ke backend/CMS (seperti Astro SSR + DB atau Git-based CMS) jika suatu saat dibutuhkan.

---

## 2. Struktur & Fitur Utama (`/admin`)

### A. Autentikasi & Keamanan Akses (Password Gate)
- **Gerbang Password (`#admin-auth-gate`):**
  - Saat pertama kali dibuka di browser (belum ada *hash* tersimpan), pengguna diminta membuat password admin baru (minimal 6 karakter + konfirmasi).
  - Password di-*hash* menggunakan **Web Crypto API (`SHA-256` + *random salt*)** dan disimpan di `localStorage` tanpa pernah menaruh kredensial/rahasia di kode sumber atau commit.
  - Status sesi aktif disimpan di `sessionStorage`, dilengkapi tombol **Kunci Panel (Logout)**, **Ubah Password**, serta fitur tampil/sembunyikan password.
  - *Catatan migrasi:* Bila kelak situs beralih ke SSR/backend, gerbang ini dapat diganti ke endpoint server (`/api/admin/login`) dengan *HttpOnly session cookie*.

### B. Tata Letak & Navigasi Dashboard
- Menggunakan `BaseLayout` yang sama dengan Beranda sehingga mendukung **2 tema (Terang & Gelap)** secara konsisten.
- Ditandai dengan `<meta name="robots" content="noindex, nofollow" />` agar tidak terindeks mesin pencari.
- Header ringkas di dalam halaman admin berisi:
  - Indikator sesi aktif, tombol **Kunci Panel**, dan panel **Ubah Password**.
  - Tombol aksi cepat: **Lihat Beranda (`/`)**, **Unduh JSON**, **Salin Data TS**, **Impor JSON**, dan **Reset Konten Bawaan**.
- Tab pemilih konten: **Showcase Proyek** dan **Artikel**.

### C. Pengelolaan Showcase Proyek (Form Lanjutan & Pratinjau)
- **Form Tambah / Edit Proyek:**
  - `title`, `role`, `year`, `summary` (dengan penghitung karakter `0 / 260`).
  - **Input Tag Interaktif:** Tambah tag dengan `Enter` / koma, hapus per chip, atau klik saran cepat stack teknologi.
  - Opsional `demoUrl`, `repoUrl`, `visualLabel`, dan `statusLabel` (dengan preset datalist).
- **Pratinjau Kartu Langsung:** Menampilkan tampilan kartu secara *real-time* saat mengetik.

### D. Pengelolaan Artikel (WYSIWYG Rich Text Editor & Pratinjau)
- **Form Tambah / Edit Artikel:**
  - `title` (disertai pratinjau `slug` otomatis), pemilih tanggal native (`<input type="date">`) + tombol **Hari ini**, `category` (preset datalist), `summary` (dengan penghitung karakter `0 / 220`).
  - **Editor WYSIWYG (`contenteditable`):** Editor teks kaya langsung tanpa perlu menulis sintaks Markdown mentah, dilengkapi toolbar format (**Bold**, *Italic*, Underline, H2, H3, Bullet List, Numbered List, Blockquote, Inline Code, Link, Clear Formatting), penghitung kata, serta estimasi waktu baca otomatis (`~X menit baca`).
  - **Sanitasi HTML:** Konten hasil WYSIWYG disanitasi otomatis sebelum disimpan ke `localStorage` dan saat dirender di halaman detail artikel.
- **Pratinjau Daftar Artikel Langsung:** Menampilkan baris artikel secara *real-time* serta tautan langsung untuk membuka halaman baca.

### D. Sinkronisasi Pratinjau ke Beranda (`/`)
- Beranda tetap merender HTML statis dari `src/data/home.ts` untuk SEO dan kecepatan muat awal (**0 CLS**).
- Jika terdapat data tersimpan di `localStorage` dari `/admin`, komponen `FeaturedProjectsSection` dan `LatestArticlesSection` akan menyinkronkan tampilan kartu/daftar di sisi klien agar pemilik dapat langsung melihat hasil suntingannya di Beranda.

---

## 3. Aksesibilitas, Keamanan & Batasan

- **Aksesibilitas:** Seluruh tab (`role="tab"` / `aria-selected`), input form (dengan `<label>` eksplisit), dan tombol aksi dapat dioperasikan penuh menggunakan keyboard.
- **Keamanan:** Tidak menyimpan rahasia, token API, atau kredensial di kode klien. Input teks dirender aman menggunakan `textContent` (bukan `innerHTML` mentah dari input pengguna) untuk mencegah XSS saat pratinjau lokal.
- **Batasan Fase 1:** Penyimpanan `localStorage` bersifat lokal pada browser perangkat yang digunakan. Untuk publikasi permanen ke semua pengunjung, gunakan fitur **Unduh JSON / Salin Data TS** lalu perbarui `src/data/home.ts`.
