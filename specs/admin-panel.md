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

### A. Tata Letak & Navigasi
- Menggunakan `BaseLayout` yang sama dengan Beranda sehingga mendukung **2 tema (Terang & Gelap)** secara konsisten.
- Ditandai dengan `<meta name="robots" content="noindex, nofollow" />` agar tidak terindeks mesin pencari.
- Header ringkas di dalam halaman admin berisi:
  - Judul & ringkasan alur kerja (*local-first* + ekspor).
  - Tombol aksi cepat: **Pratinjau Beranda (`/`)**, **Unduh JSON**, **Salin Data TS**, **Impor JSON**, dan **Reset ke Data Bawaan**.
- Tab pemilih konten:
  - **Showcase Proyek** (`projects`)
  - **Artikel** (`articles`)

### B. Pengelolaan Showcase Proyek
- **Daftar Proyek:** Menampilkan seluruh item proyek dengan judul, peran, tahun, ringkasan, dan tag teknologi, disertai tombol **Edit** dan **Hapus**.
- **Form Tambah / Edit Proyek:**
  - `title` (Judul Proyek — wajib)
  - `role` (Peran — wajib)
  - `year` (Tahun / Rentang waktu — wajib)
  - `summary` (Ringkasan konteks & kontribusi — wajib)
  - `tags` (Daftar teknologi dipisahkan koma)
  - `visualLabel` (Label visual rasio 16:10)
  - `statusLabel` (Status publikasi/tautan, misal `Studi kasus detail menyusul` atau URL demo)

### C. Pengelolaan Artikel
- **Daftar Artikel:** Menampilkan seluruh item artikel dengan tanggal, kategori, judul, dan ringkasan, disertai tombol **Edit** dan **Hapus**.
- **Form Tambah / Edit Artikel:**
  - `title` (Judul Artikel — wajib)
  - `date` (Tanggal terbit `YYYY-MM-DD` atau status)
  - `category` (Kategori/topik — wajib)
  - `summary` (Ringkasan 1–2 kalimat — wajib)
  - `statusLabel` (Status artikel, misal `Draf` / `Terbit` / `Halaman artikel menyusul`)

### D. Sinkronisasi Pratinjau ke Beranda (`/`)
- Beranda tetap merender HTML statis dari `src/data/home.ts` untuk SEO dan kecepatan muat awal (**0 CLS**).
- Jika terdapat data tersimpan di `localStorage` dari `/admin`, komponen `FeaturedProjectsSection` dan `LatestArticlesSection` akan menyinkronkan tampilan kartu/daftar di sisi klien agar pemilik dapat langsung melihat hasil suntingannya di Beranda.

---

## 3. Aksesibilitas, Keamanan & Batasan

- **Aksesibilitas:** Seluruh tab (`role="tab"` / `aria-selected`), input form (dengan `<label>` eksplisit), dan tombol aksi dapat dioperasikan penuh menggunakan keyboard.
- **Keamanan:** Tidak menyimpan rahasia, token API, atau kredensial di kode klien. Input teks dirender aman menggunakan `textContent` (bukan `innerHTML` mentah dari input pengguna) untuk mencegah XSS saat pratinjau lokal.
- **Batasan Fase 1:** Penyimpanan `localStorage` bersifat lokal pada browser perangkat yang digunakan. Untuk publikasi permanen ke semua pengunjung, gunakan fitur **Unduh JSON / Salin Data TS** lalu perbarui `src/data/home.ts`.
