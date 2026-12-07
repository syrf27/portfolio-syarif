Panduan Agent — Portfolio Website
Baca PROJECT_BRIEF.md, DECISIONS.md, dan bagian relevan di PROMPTS.md sebelum mengerjakan tugas. Jika ada package.json, astro.config.*, atau kode yang sudah ada, periksa kondisi proyek terlebih dahulu dan ikuti pola yang sudah dipakai.
Tujuan
Bangun website portofolio pribadi yang terasa khas, interaktif, profesional, dan elegan. Website menampilkan profil, proyek/showcase, dan artikel. Interaksi 3D berbasis Blender dan Three.js boleh menjadi elemen utama, tetapi konten, navigasi, aksesibilitas, dan performa tetap harus nyaman.
Aturan kerja
- Kerjakan lingkup yang diminta. Jangan mengubah bagian lain tanpa alasan yang jelas.
- Sebelum mengedit, lihat struktur dan komponen yang sudah tersedia. Gunakan ulang pola proyek bila masuk akal.
- Buat perubahan kecil yang utuh. Jangan membuat abstraksi, dependensi, backend, atau sistem CMS sebelum ada kebutuhan nyata.
- Jangan mengarang identitas, pengalaman, angka, testimoni, artikel, atau hasil proyek. Gunakan placeholder yang jelas bila datanya belum diberikan.
- Jangan menambahkan teks generik seperti “passionate professional”, “crafting digital experiences”, atau klaim serupa tanpa dasar. Tulis ringkas, spesifik, dan terdengar manusiawi.
- Jaga tampilan responsif, akses keyboard, kontras, label semantik, dan preferensi prefers-reduced-motion.
- Interaksi 3D harus punya tujuan dan tidak boleh menghalangi pembaca memahami isi situs. Sediakan fallback yang tetap menarik saat WebGL tidak tersedia atau gerakan dikurangi.
- Muat Three.js hanya pada bagian yang benar-benar memerlukannya. Hindari mengirim JavaScript 3D ke semua halaman jika hanya hero atau showcase tertentu yang membutuhkannya.
- Optimalkan model Blender untuk web: geometri secukupnya, tekstur terkompresi dan berukuran wajar, format ekspor sesuai kebutuhan, serta lazy-load bila tidak langsung terlihat.
- Jangan pernah meletakkan rahasia, token, atau kredensial di kode klien atau commit.
- Jangan mengklaim pemeriksaan berhasil jika tidak dijalankan. Setelah perubahan, jalankan pemeriksaan yang relevan dan laporkan hasilnya secara singkat.
Stack yang diketahui
- Astro
- TypeScript
- Starwind (ikuti paket dan komponen yang memang sudah terpasang; jangan mengasumsikan API sebelum memeriksa proyek)
- Three.js untuk elemen 3D interaktif jika sesuai
- Blender sebagai alat pembuatan aset 3D
Jangan mengasumsikan framework UI, ORM, database, CMS, hosting, atau adapter server. Periksa konfigurasi aktual sebelum memberi instruksi atau menambahkan paket.
Cara menangani ketidakpastian
Jika informasi belum ada, pilih opsi paling sederhana yang mudah diubah dan tandai asumsi tersebut. Tanyakan hanya jika pilihan itu mengubah arah desain, konten, atau arsitektur secara berarti. Jangan mengisi data pribadi dengan tebakan.
Format laporan selesai
Sebutkan:
1. Perubahan yang dibuat.
2. File utama yang berubah.
3. Pemeriksaan yang dijalankan dan hasilnya, atau alasan pemeriksaan tidak dilakukan.
4. Data/aset yang masih perlu disediakan Alfian.
