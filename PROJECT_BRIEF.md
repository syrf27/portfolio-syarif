Project Brief — Website Portofolio
Gambaran proyek
Website portofolio pribadi dengan halaman profil, showcase proyek, dan artikel. Tujuan visualnya adalah membuat pengunjung ingin menjelajah, tanpa kehilangan kesan profesional dan elegan.
Arah desain
- Karakter: profesional, elegan, modern, berkarakter, interaktif.
- Kesan: rapi dan percaya diri; tidak terasa seperti template portofolio generik atau demo teknologi.
- 3D: gunakan aset yang dibuat di Blender dan ditampilkan dengan Three.js pada bagian yang memang memperkuat cerita atau identitas. Interaksi dapat berupa rotasi, scroll response, hover, atau eksplorasi ringan—pilih berdasarkan konsep desain, bukan sekadar menambahkan efek.
- Keseimbangan: 3D menjadi aksen yang kuat; tipografi, isi, dan navigasi tetap jelas. Jangan membuat pengunjung harus berinteraksi dengan objek 3D untuk menemukan informasi penting.
- Gerak: halus dan terukur. Hindari animasi terus-menerus, efek yang mengganggu, dan transisi yang memperlambat akses ke konten.
- Responsif: rancang pengalaman desktop dan mobile secara sengaja. Jika scene 3D terlalu berat atau tidak cocok di layar kecil, gunakan komposisi alternatif/fallback yang tetap dirancang, bukan sekadar menghilangkan konten.
Struktur konten yang direncanakan
- Beranda: perkenalan singkat, fokus keahlian, pilihan proyek, dan artikel terbaru.
- Tentang: latar belakang, fokus kerja, pendekatan, dan tautan profesional.
- Showcase: daftar proyek dengan peran, konteks, kontribusi, teknologi, dan hasil yang benar-benar dapat diverifikasi.
- Detail proyek: masalah/konteks, proses, keputusan, hasil, visual, serta tautan demo atau repositori bila tersedia.
- Artikel: daftar artikel dan halaman baca dengan tanggal, kategori/tag bila dibutuhkan, dan navigasi yang nyaman.
- Kontak: cara menghubungi yang jelas; formulir hanya jika memang dibutuhkan.
Bagian di atas adalah rancangan awal, bukan mandat untuk membangun semua halaman sekaligus.
Teknologi yang diketahui
- Astro + TypeScript.
- Starwind untuk komponen UI yang telah dipilih pengguna. Verifikasi paket, versi, dan cara pemakaian dari proyek sebelum mengimplementasikan.
- Blender untuk membuat aset 3D.
- Three.js untuk merender interaksi 3D di web.
Konten dan identitas
Nama, headline, bio, riwayat, daftar proyek, artikel, tautan, dan foto belum dikonfirmasi di dokumen ini. Jangan membuat fakta-fakta tersebut. Pakai placeholder eksplisit dan buat daftar materi yang perlu diminta.
Kualitas pengalaman
- Konten inti mudah ditemukan tanpa harus menunggu scene 3D selesai dimuat.
- Keyboard dapat menavigasi halaman dan kontrol interaktif.
- Hormati prefers-reduced-motion.
- Beri fallback ketika WebGL tidak tersedia atau scene gagal dimuat.
- Hindari layout shift saat aset dimuat; tetapkan ukuran/rasio area media.
- Perhatikan ukuran bundle, waktu muat, penggunaan memori, dan perangkat mobile.
- SEO dasar, metadata halaman, serta struktur heading tetap terjaga.
- Jangan memasukkan teks contoh, tombol palsu, link kosong, atau metrik karangan ke hasil final.
Definisi “terasa selesai”
Pengunjung dapat memahami siapa pemilik situs, menjelajahi proyek, membaca artikel, dan menghubungi pemilik. Interaksi 3D terasa disengaja dan menambah karakter, sementara situs tetap cepat, terbaca, responsif, dan dapat diakses.
