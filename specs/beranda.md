# Spesifikasi Fitur: Beranda

**Status:** Draft untuk ditinjau  
**Tanggal:** 2026-12-07  
**Cakupan:** Halaman Beranda (`/`) saja  

> **Catatan Kondisi Proyek:** Saat spesifikasi ini ditulis, repositori baru berisi `AGENTS.md`, `PROJECT_BRIEF.md`, dan `DECISIONS.md` (belum ada `package.json`, `astro.config.*`, maupun kode sumber). Bagian teknis di bawah disusun agar kompatibel dengan rencana stack Astro + TypeScript + Starwind + Blender/Three.js, tanpa mengunci API Starwind atau detail implementasi yang belum diverifikasi di proyek.

---

## 1. Tujuan Halaman & Informasi Utama

### Tujuan Halaman
Memberikan kesan pertama yang profesional, berkarakter, dan elegan kepada pengunjung—memperkenalkan siapa pemilik situs, apa fokus keahliannya, serta mengarahkan pengunjung untuk menjelajahi proyek pilihan, artikel terbaru, atau menghubungi pemilik.

### Informasi Utama yang Harus Dipahami Pengunjung (Above the Fold)
Dalam beberapa detik pertama tanpa harus melakukan scroll atau berinteraksi dengan objek 3D, pengunjung harus langsung memahami:
1. **Identitas & Peran:** Siapa pemilik situs dan apa peran/bidang utamanya *(menggunakan placeholder hingga data dikonfirmasi)*.
2. **Fokus Nilai:** Ringkasan singkat dan spesifik tentang apa yang dikerjakan *(tanpa klaim generik)*.
3. **Langkah Berikutnya:** Tautan jelas untuk melihat proyek pilihan atau menghubungi pemilik.

---

## 2. Susunan Bagian Halaman & Isi Tiap Bagian

### A. Navigasi Utama (Global Header)
- **Isi:**
  - Kiri: Nama atau wordmark pemilik (tautan ke `/`).
  - Kanan: Tautan navigasi utama — `Beranda`, `Tentang`, `Proyek`, `Artikel`, `Kontak`.
- **Aturan:**
  - Tidak ada tautan mati atau placeholder link tanpa rute yang jelas saat implementasi.
  - Pada layar kecil, navigasi diringkas menjadi menu toggle yang dapat diakses dengan keyboard.

### B. Bagian 1 — Hero (Perkenalan Singkat & Aksen 3D)
- **Isi:**
  - **Label/Eyebrow (opsional):** Status singkat atau lokasi *(placeholder, hanya ditampilkan jika pemilik menyediakan)*.
  - **Heading Utama (`<h1>`):** Nama/headline utama *(placeholder: `[Nama Pemilik] — [Peran / Fokus Utama]`)*.
  - **Subheadline:** 1–2 kalimat deskripsi singkat yang konkret *(placeholder)*.
  - **Tindakan (CTA):**
    - CTA Primer: `Lihat Proyek` (mengarah ke bagian Proyek Pilihan di beranda atau halaman `/proyek`).
    - CTA Sekunder: `Tentang Saya` atau `Hubungi` (teks link/tombol sekunder).
  - **Area Visual 3D:** Wadah kanvas Three.js (untuk aset Blender) berdampingan dengan teks di desktop, atau di posisi terstruktur pada mobile.
- **Aturan:**
  - Teks dan tombol CTA harus tetap terbaca jelas dan dapat langsung diklik sebelum scene 3D selesai dimuat.

### C. Bagian 2 — Fokus Keahlian
- **Isi:**
  - **Heading (`<h2>`):** Judul bagian, misal `Fokus Kerja` atau `Keahlian`.
  - **Daftar 3–4 Bidang Fokus:** Tiap item berisi:
    - Judul bidang keahlian *(placeholder)*.
    - Deskripsi singkat 1–2 kalimat tentang pendekatan/cakupan kerja *(placeholder)*.
    - Daftar ringkas alat/teknologi relevan *(opsional, placeholder)*.
- **Aturan:**
  - Hindari bar persentase skill atau klaim tingkat kemahiran yang tidak terukur.

### D. Bagian 3 — Proyek Pilihan (Featured Showcase)
- **Isi:**
  - **Heading (`<h2>`):** `Proyek Pilihan` disertai tautan `Lihat semua proyek →` ke halaman daftar proyek.
  - **2–3 Kartu Proyek:** Tiap kartu memuat:
    - Visual/thumbnail proyek dengan rasio aspek tetap (misal `16:10` atau `4:3`).
    - Judul proyek *(placeholder)*.
    - Peran & tahun *(placeholder)*.
    - Ringkasan 1–2 kalimat: konteks/masalah dan kontribusi nyata *(placeholder, tanpa metrik karangan)*.
    - Tag teknologi utama (maksimal 3–4 tag).
    - Tautan ke halaman detail proyek.

### E. Bagian 4 — Artikel Terbaru
- **Isi:**
  - **Heading (`<h2>`):** `Tulisan Terbaru` disertai tautan `Lihat semua artikel →` ke halaman daftar artikel.
  - **2–3 Item Artikel:** Ditampilkan sebagai daftar editorial yang bersih (tidak bersaing visual dengan kartu proyek). Tiap item memuat:
    - Tanggal terbit & kategori/tag *(opsional)*.
    - Judul artikel *(placeholder)*.
    - Ringkasan 1 kalimat *(placeholder)*.

### F. Bagian 5 — Ajakan Penutup & Footer
- **Ajakan Penutup (Closing CTA):**
  - Kalimat singkat yang mengajak berdiskusi/berkolaborasi *(tanpa nada berlebihan)* dan tombol/tautan ke halaman Kontak atau email.
- **Footer (Global):**
  - Identitas singkat & tahun hak cipta.
  - Tautan profil eksternal yang dikonfirmasi (misal GitHub, LinkedIn, atau lainnya).

---

## 3. Arah Visual, Tipografi, Warna, Komposisi, dan Perilaku Responsif

### Arah Visual
- **Karakter:** Editorial-modern, tenang, rapi, dan percaya diri (*quiet confidence*).
- **Prinsip:** Ruang kosong (*whitespace*) yang lega agar tipografi, karya, dan elemen 3D terasa bernapas. Hindari dekorasi berlebihan yang membuat situs tampak seperti template generik atau demo efek semata.

### Warna *(Asumsi Awal — Perlu Konfirmasi Pemilik)*
Dua opsi palet yang dapat dipilih (akan diimplementasikan melalui CSS variables / token tema yang kompatibel dengan Starwind):
- **Opsi 1 (Default diusulkan — Gelap Elegan):** Latar utama gelap pekat netral (misal `#0B0D10`), permukaan kartu sedikit lebih terang (`#141820`), teks utama putih hangat (`#F3F4F6`), teks sekunder abu-abu netral (`#9CA3AF`), dan satu warna aksen terukur (misal biru-abu atau amber lembut) untuk fokus interaksi dan pencahayaan 3D.
- **Opsi 2 (Terang Editorial):** Latar kertas hangat (`#F8F7F4`), permukaan kartu putih bersih (`#FFFFFF`), teks utama gelap (`#141619`), teks sekunder (`#525866`), dan satu warna aksen terukur.
- **Syarat wajib:** Seluruh kombinasi teks dan latar harus memenuhi kontras minimal WCAG AA (`>= 4.5:1` untuk teks normal, `>= 3:1` untuk teks besar/elemen UI).

### Tipografi *(Asumsi Awal)*
- Maksimal 2 keluarga font utama (+ 1 monospace opsional untuk tanggal/tag teknis):
  - **Heading:** Sans-serif modern berkarakter (atau editorial serif jika memilih nuansa editorial kuat).
  - **Body:** Sans-serif netral dengan keterbacaan tinggi pada ukuran `16px–18px`.
- Skala ukuran responsif menggunakan `clamp()` agar proporsional di semua layar.
- Panjang baris paragraf dibatasi sekitar `60–72ch` agar nyaman dibaca.

### Komposisi & Grid
- Lebar maksimum kontainer konten: sekitar `1120px–1200px` dengan margin samping responsif.
- Jarak antar bagian (*section spacing*) konsisten dan cukup lega untuk memisahkan alur baca.

### Perilaku Responsif
- **Mobile (`< 768px`):**
  - Tata letak 1 kolom.
  - Di Hero, konten teks dan CTA diprioritaskan agar tetap mudah diakses; area visual 3D/poster memakai tinggi/rasio terkunci yang ringkas agar tidak mendorong CTA utama terlalu jauh ke bawah.
  - Navigasi menggunakan menu toggle yang rapi.
- **Tablet (`768px–1023px`):**
  - Fokus keahlian dan kartu proyek menggunakan grid 2 kolom.
- **Desktop (`>= 1024px`):**
  - Hero menggunakan tata letak split (teks di kiri, kanvas 3D di kanan) dengan pembagian proporsional (misal `1.1fr : 0.9fr` atau `1fr : 1fr`).
  - Proyek pilihan 2–3 kolom; Artikel terbaru daftar vertikal 1 kolom atau 2 kolom ringkas.

---

## 4. Interaksi yang Diusulkan (Termasuk 3D & Perilaku Mobile)

### Interaksi Umum (Non-3D)
- Kartu proyek dan item artikel memiliki state hover dan `focus-visible` yang jelas namun halus (misal perubahan warna border, garis bawah animasi ringan, atau pergeseran mikro pada ikon panah).
- Transisi CSS singkat (`150ms–250ms`, easing halus) dan tidak menghalangi klik.

### Opsi Penggunaan 3D (Blender + Three.js)
Scene 3D ditempatkan **hanya pada area Hero** (atau satu bagian terfokus) agar tidak membebani seluruh halaman. Berikut tiga opsi tingkat interaksi untuk dipilih:

1. **Opsi A — Aksen Ambient Terkontrol *(Direkomendasikan)***
   - Objek/komposisi 3D dari Blender berputar sangat lambat secara halus dan merespons posisi pointer secara subtil (*subtle parallax/tilt*).
   - Kelebihan: Ringan, elegan, tidak mengganggu scroll atau pembacaan teks.
2. **Opsi B — Responsif terhadap Scroll**
   - Objek 3D mengubah sudut kamera atau orientasi secara halus mengikuti progres scroll di area Hero, lalu berhenti saat melewati Hero.
   - Kelebihan: Terasa menyatu dengan narasi halaman.
3. **Opsi C — Eksplorasi Ringan (Drag-to-Rotate Terbatas)**
   - Pengunjung dapat memutar objek 3D dengan drag (dengan batas sudut agar objek tetap terlihat baik), tanpa zoom yang mengganggu scroll halaman.

### Perilaku 3D di Mobile
- **Rekomendasi default:** Pada perangkat mobile/layar sempit (`< 768px`), tampilkan **gambar render statis** hasil ekspor langsung dari Blender (format WebP/AVIF dengan pencahayaan identik dengan scene 3D) atau versi scene 3D ultra-ringan tanpa interaksi drag yang berisiko bentrok dengan gestur scroll sentuh.
- Keputusan final (apakah mobile tetap memuat WebGL ringan atau menggunakan render statis) dapat disesuaikan setelah aset `.glb` tersedia dan diukur ukurannya.

---

## 5. Keadaan Loading, Error/Fallback WebGL, dan `prefers-reduced-motion`

### Keadaan Loading
- Kontainer 3D memiliki `aspect-ratio` dan ukuran terkunci sejak render awal HTML (**0 Cumulative Layout Shift**).
- Sebelum Three.js dan model `.glb` selesai dimuat, kontainer menampilkan gambar poster statis (render Blender) atau latar placeholder yang selaras dengan palet warna.
- Three.js dimuat secara terisolasi (*Astro client island*, misal `client:idle` atau `client:visible`) hanya pada komponen Hero Beranda.
- Saat scene siap, kanvas WebGL masuk dengan transisi opacity singkat di atas poster.

### Error & Fallback WebGL
- Jika browser tidak mendukung WebGL, inisialisasi konteks gagal, terjadi `webglcontextlost`, atau aset `.glb` gagal diunduh:
  - Halaman tetap menampilkan gambar render statis (atau visual SVG/CSS terkurasi) di wadah yang sama.
  - Tidak menampilkan pesan error teknis ke pengunjung dan tidak memutus tata letak.

### `prefers-reduced-motion`
- Saat `prefers-reduced-motion: reduce` aktif di sistem pengguna:
  - Nonaktifkan rotasi otomatis, efek parallax pointer, dan animasi scroll pada scene 3D (tampilkan pose statis awal atau gambar poster statis).
  - Nonaktifkan animasi/transisi CSS yang bersifat dekoratif.

---

## 6. Aksesibilitas, SEO Dasar, dan Pertimbangan Performa

### Aksesibilitas
- Struktur landmark semantik lengkap: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`.
- Tautan *Skip to main content* di bagian paling atas untuk pengguna keyboard/screen reader.
- Urutan heading logis (`<h1>` hanya satu di Hero, diikuti `<h2>` per bagian, `<h3>` per item kartu).
- Kanvas 3D diberi `aria-hidden="true"` (jika bersifat dekoratif/aksen) agar tidak membingungkan screen reader, serta tidak memerangkap fokus `Tab`.
- Seluruh kontrol navigasi, tombol, dan kartu dapat dioperasikan penuh dengan keyboard.

### SEO Dasar
- Metadata halaman lengkap di `<head>`: `<title>`, `<meta name="description">`, `canonical`, serta tag Open Graph dasar (`og:title`, `og:description`, `og:type`, `og:image`).
- Seluruh teks profil, keahlian, proyek, dan artikel dirender sebagai HTML statis oleh Astro agar langsung terbaca mesin pencari tanpa bergantung pada JavaScript/WebGL.

### Pertimbangan Performa
- **Code splitting:** Three.js hanya dimuat di halaman yang membutuhkan scene 3D; halaman tanpa 3D tidak menerima JavaScript Three.js.
- **Optimasi aset Blender:** Model diekspor sebagai `.glb` dengan jumlah poligon secukupnya untuk web, tekstur dikompresi dengan resolusi wajar, dan di-dispose (`geometry`, `material`, `renderer`) saat komponen tidak lagi digunakan jika ada navigasi SPA/view transitions.
- **Gambar:** Thumbnail proyek menggunakan format modern (WebP/AVIF), atribut `width`/`height` eksplisit, dan `loading="lazy"` untuk gambar di bawah lipatan layar.

---

## 7. Konten & Aset yang Belum Tersedia

Seluruh bagian di bawah **belum tersedia** di dokumen proyek dan **tidak akan dikarang** saat implementasi. Implementasi awal dapat menggunakan placeholder eksplisit yang mudah diganti:

1. **Identitas Pemilik:**
   - Nama tampilan, headline/peran utama, bio singkat (1–2 kalimat), serta lokasi/status ketersediaan (opsional).
2. **Fokus Keahlian:**
   - 3–4 kategori keahlian utama beserta deskripsi singkat dan teknologi terkait.
3. **Daftar Proyek Pilihan (2–3 Proyek):**
   - Judul proyek, peran, tahun, ringkasan konteks & kontribusi, daftar teknologi, gambar thumbnail, serta tautan (detail/demo/repo jika ada).
4. **Artikel Terbaru (2–3 Artikel):**
   - Judul, tanggal, kategori/tag, ringkasan singkat, atau konfirmasi apakah bagian artikel sudah siap diisi saat peluncuran awal.
5. **Kontak & Tautan Profesional:**
   - Alamat email atau tautan halaman kontak, serta profil eksternal (GitHub, LinkedIn, dll.).
6. **Aset 3D & Visual:**
   - Konsep objek 3D yang ingin ditampilkan di Hero, file model Blender (`.glb`), serta gambar render statis untuk poster/fallback.
7. **Preferensi Desain:**
   - Pilihan tema warna awal (Gelap Elegan vs Terang Editorial) dan opsi interaksi 3D (Opsi A / B / C).
