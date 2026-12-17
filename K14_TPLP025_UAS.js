/* ==========================================================================
   Identitas File : Tugas19_RadityaZuhdiFernanda.js
   Penyusun      : Raditya Zuhdi Fernanda (241011401330)
   Kelas / Kel.  : 05TPLP025 / Kelompok 14 - Universitas Pamulang
   Deskripsi     : Skrip eksternal MPA Tugas19 (Struktur Makalah Kelompok 14)
   ========================================================================== */

const dataBab = [
  {
    bab: "Bab I Pengenalan Pemrograman Web",
    sub: [
      {
        judul: "1.1 Apa Itu Pemrograman Web?",
        materi: "Perkembangan teknologi digital yang pesat telah menjadikan pemahaman tentang pengembangan website sebagai salah satu keterampilan dasar yang sangat krusial saat ini. Secara mendasar, pemrograman web adalah proses membangun dan merancang sebuah situs menggunakan bahasa-bahasa inti, di mana HTML bertugas membentuk struktur dasar konten, sementara CSS berperan dalam merancang visualnya. Penggabungan dari kedua elemen dasar ini memungkinkan terciptanya sebuah website yang tidak hanya fungsional untuk digunakan, tetapi juga menarik secara visual (Ghofur et al., 2024). Penguasaan terhadap teknologi pemrograman web ini bukan sekadar tentang mengetahui cara membuat halaman situs, melainkan menjadi fondasi penting untuk mempersiapkan diri menghadapi tuntutan industri digital yang terus berkembang di masa depan.",
        script: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Pengenalan Pemrograman Web</title>
  <style>
    body { font-family: Arial, sans-serif; }
  </style>
</head>
<body>
  <h1>Praktikum Pemrograman Web</h1>
  <p>HTML membentuk struktur dasar konten, sementara CSS merancang visualnya.</p>
</body>
</html>`,
        hasil: "Menampilkan judul 'Praktikum Pemrograman Web' dan paragraf penjelasan peran HTML dan CSS pada halaman web."
      },
      {
        judul: "1.2 Perbedaan Website Statis dan Dinamis",
        materi: "Dalam perancangan sistem informasi dan pengembangan aplikasi web, situs web secara umum dikategorikan menjadi dua jenis utama, yaitu website statis dan website dinamis (Sinatrya et al., 2024). Website Statis adalah jenis website yang isi atau konten di dalamnya bersifat tetap dan tidak dapat diubah secara langsung oleh pengguna melalui antarmuka web, sehingga pembaruan hanya bisa dilakukan dengan membuka dan mengubah kode program aslinya secara manual. Website Dinamis adalah website yang isinya bisa diperbarui (di-update) secara cepat, mudah, dan berkala karena ditunjang oleh sistem basis data di belakangnya sehingga pengelola dapat menambah atau menghapus konten melalui sistem terintegrasi tanpa perlu menyentuh baris kode pemrograman.",
        script: `<!-- Perbandingan Website Statis dan Dinamis -->
<section>
  <h2>Website Statis</h2>
  <p>Konten bersifat tetap dan diubah langsung pada kode sumber HTML.</p>
  <h2>Website Dinamis</h2>
  <p>Konten diperbarui berkala melalui sistem terintegrasi dan basis data.</p>
</section>`,
        hasil: "Menampilkan dua bagian perbandingan antara karakteristik Website Statis dan Website Dinamis."
      },
      {
        judul: "1.3 Komponen Utama Web: HTML, CSS, JavaScript",
        materi: "Dalam pengembangan sebuah website, perpaduan dari berbagai komponen dasar sangat dibutuhkan untuk menghasilkan sistem yang utuh dan interaktif. HTML (HyperText Markup Language) digunakan untuk membangun kerangka atau struktur dasar konten web seperti paragraf, gambar, dan tautan (Ghofur et al., 2024). CSS (Cascading Style Sheets) berfungsi sebagai arsitek visual untuk mengatur warna latar, jenis huruf, hingga tata letak agar estetis dan terstruktur (Widjaja et al., 2024). JavaScript merupakan bahasa pemrograman sisi klien yang memberikan logika, dinamika, dan interaktivitas pada halaman web agar merespons masukan pengguna dan memproses fungsi dinamis tanpa memuat ulang seluruh halaman (Widjaja et al., 2024).",
        script: `<button id="btnInfo">Cek Komponen Web</button>
<p id="ket"></p>
<script>
  document.getElementById("btnInfo").addEventListener("click", () => {
    document.getElementById("ket").textContent = "HTML (Struktur), CSS (Visual), JavaScript (Interaktivitas).";
  });
</script>`,
        hasil: "Saat tombol 'Cek Komponen Web' diklik, muncul teks 'HTML (Struktur), CSS (Visual), JavaScript (Interaktivitas).' tanpa memuat ulang halaman."
      },
      {
        judul: "1.4 Tools dan Lingkungan Pembangunan (VS Code, Browser, Live Server)",
        materi: "Persiapan lingkungan pembangunan (development environment) menentukan efisiensi kerja pengembang. Visual Studio Code (VS Code) merupakan code editor utama dengan antarmuka mudah, auto-completion, dan debugging untuk mempercepat pengkodean HTML dan CSS (Ghofur et al., 2024). Web Browser (seperti Google Chrome atau Mozilla Firefox) bertindak sebagai klien yang menerjemahkan HTML, CSS, dan JavaScript menjadi tampilan visual serta menyediakan Developer Tools untuk menginspeksi elemen, menguji CSS, dan memantau performa secara real-time. Ekstensi Live Server menjalankan peladen pengembangan lokal mini di komputer pengembang dan otomatis memuat ulang (auto-reload) halaman pada browser setiap kali berkas kode disimpan (Ghofur et al., 2024).",
        script: `<!-- Alur Lingkungan Pembangunan -->
<!-- 1. Buka folder proyek di Visual Studio Code -->
<!-- 2. Buat berkas index.html -->
<!-- 3. Klik tombol Go Live (Live Server) pada status bar kanan bawah VS Code -->
<!-- 4. Halaman terbuka otomatis di http://127.0.0.1:5500/index.html -->`,
        hasil: "Live Server menjalankan server lokal pada alamat 127.0.0.1:5500 dan memuat ulang browser secara otomatis setiap perubahan kode disimpan."
      },
      {
        judul: "1.5 Praktikum Menjalankan Website Pertama",
        materi: "Langkah-langkah menjalankan website pertama meliputi: (1) Persiapan Perangkat Lunak dengan memastikan VS Code dan web browser terpasang; (2) Instalasi Ekstensi Live Server melalui menu Extensions (Ctrl+Shift+X) di VS Code; (3) Membuat Berkas Proyek dengan membuka folder baru di VS Code lalu membuat berkas index.html; (4) Menuliskan Kode Sumber HTML sederhana ke dalam index.html; dan (5) Menjalankan Pelayanan Lokal dengan mengklik tombol Go Live di pojok kanan bawah VS Code (atau tombol Play/Run di ujung atas kanan jika belum memakai Live Server) agar halaman tampil di browser secara real-time (Ghofur et al., 2024).",
        script: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Website Pertamaku</title>
</head>
<body>
  <h1>Praktikum Pemrograman Web</h1>
  <p>Halo, ini adalah website pertama saya yang dijalankan menggunakan Visual Studio Code dan Live Server.</p>
</body>
</html>`,
        hasil: "Browser (127.0.0.1:5500/index.html) menampilkan judul besar 'Praktikum Pemrograman Web' dan paragraf 'Halo, ini adalah website pertama saya yang dijalankan menggunakan Visual Studio Code dan Live Server.'"
      }
    ]
  },
  {
    bab: "Bab II HTML5 - Struktur Dasar Web",
    sub: [
      {
        judul: "2.1 Pengenalan HTML5",
        materi: "HTML5 (HyperText Markup Language 5) adalah versi terbaru dan standar mutlak dari bahasa markah untuk menstrukturkan serta menampilkan konten di dalam halaman web. Sebagai evolusi dari versi sebelumnya, HTML5 membawa dukungan lebih baik terhadap elemen multimedia (seperti audio dan video secara langsung tanpa plugin tambahan), peningkatan struktur semantik penulisan kode, serta performa yang lebih optimal di berbagai peramban modern. HTML5 menjadi fondasi utama yang mendefinisikan kerangka logika dan tata letak informasi sebelum diperindah dengan CSS atau diberi perilaku interaktif melalui JavaScript (Widjaja et al., 2024).",
        script: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <title>Dokumen HTML5</title>
</head>
<body>
  <header><h1>Standar HTML5</h1></header>
  <main><p>Mendukung struktur semantik dan elemen multimedia modern.</p></main>
</body>
</html>`,
        hasil: "Peramban merender dokumen dalam mode standar HTML5 lengkap dengan struktur semantik header dan main."
      },
      {
        judul: "2.2 Struktur Dokumen HTML",
        materi: "Dokumen HTML5 dibangun menggunakan elemen yang diapit tag pembuka dan penutup dengan hierarki standar: (1) Deklarasi Tipe Dokumen (<!DOCTYPE html>) di baris paling atas agar peramban merender memakai standar HTML5 terbaru; (2) Elemen Root (<html>) sebagai pembungkus utama seluruh isi kode; (3) Bagian Kepala (<head>) yang berisi metadata seperti judul tab (<title>), pengodean karakter (charset), dan tautan berkas CSS; serta (4) Bagian Tubuh (<body>) sebagai area utama seluruh komponen visual seperti header, main, dan footer yang dilihat serta diinteraksikan pengguna (Widjaja et al., 2024).",
        script: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Struktur Dasar HTML</title>
</head>
<body>
  <header>Bagian Kepala Visual</header>
  <main>Konten Utama Halaman</main>
  <footer>Bagian Kaki Halaman</footer>
</body>
</html>`,
        hasil: "Tab browser menampilkan judul 'Struktur Dasar HTML' sementara area utama layar menampilkan bagian header, main, dan footer."
      },
      {
        judul: "2.3 Heading, Paragraph, dan Formating Teks",
        materi: "Penataan teks pada HTML5 diatur memakai elemen standar: Heading (<h1> hingga <h6>) untuk judul dan subjudul secara hierarkis dengan <h1> sebagai judul utama terbesar dan <h6> terkecil untuk estetika, struktur informasi, dan SEO (Widjaja et al., 2024); Paragraph (<p>) untuk membungkus blok teks biasa dengan margin otomatis di atas dan bawah agar nyaman dibaca (Widjaja et al., 2024); serta Formatting Teks seperti <b> atau <strong> (tebal, dengan <strong> menegaskan kepentingan semantik), <i> atau <em> (miring, dengan <em> memberi penekanan aksen), <mark> (sorotan warna kuning), serta <del> (garis coret teks dihapus) dan <ins> (teks disisipkan/digarisbawahi).",
        script: `<h1>Judul Utama (H1)</h1>
<h2>Subjudul (H2)</h2>
<p>Ini adalah paragraf dengan <strong>teks penting</strong>, <em>penekanan miring</em>, <mark>sorotan kuning</mark>, <del>teks dicoret</del>, dan <ins>teks disisipkan</ins>.</p>`,
        hasil: "Menampilkan hierarki ukuran heading H1 dan H2 diikuti paragraf dengan format teks tebal, miring, sorotan kuning, coretan, dan garis bawah."
      },
      {
        judul: "2.4 Hyperlink dan Navigasi",
        materi: "Hyperlink atau tautan memungkinkan pengguna bernavigasi antarhalaman web atau berpindah bagian di dalam dokumen yang sama. Di HTML5, tautan dibuat menggunakan tag <a> (anchor) dengan atribut href (hypertext reference) untuk menentukan alamat tujuan (Widjaja et al., 2024). Elemen ini juga dapat memakai atribut target=\"_blank\" agar tautan terbuka pada tab peramban baru tanpa kehilangan halaman asal. Struktur navigasi yang terhubung baik sangat penting untuk menghadirkan User Experience (UX) yang intuitif, interaktif, dan mudah dijelajahi (Widjaja et al., 2024).",
        script: `<nav>
  <ul>
    <li><a href="#profil">Profil Utama</a></li>
    <li><a href="#pendidikan">Pendidikan &amp; Keahlian</a></li>
    <li><a href="https://unpam.ac.id" target="_blank">Website UNPAM (Tab Baru)</a></li>
  </ul>
</nav>`,
        hasil: "Menampilkan daftar tautan navigasi internal (#profil, #pendidikan) serta tautan eksternal yang terbuka pada tab baru."
      },
      {
        judul: "2.5 List, Table, dan Element Multimedia",
        materi: "Untuk menyajikan data dan informasi yang lebih kompleks daripada paragraf teks linier, HTML5 menyediakan (Hakim et al., 2026): List untuk mengelompokkan butir informasi melalui Unordered List (<ul> dengan bullet) dan Ordered List (<ol> dengan angka/abjad) beserta elemen anak <li>; Table untuk menyajikan data komparatif, numerik, atau administratif dalam baris dan kolom memakai <table>, <tr>, <th>, dan <td>; serta Element Multimedia berupa tag <audio> dan <video> natif dengan atribut controls untuk memutar suara dan video tanpa pengaya eksternal.",
        script: `<ul>
  <li><strong>Universitas Pamulang</strong> - Program Studi Teknik Informatika</li>
</ul>
<ol>
  <li>Struktur Dasar HTML5</li>
  <li>Pemrograman Dasar Java &amp; Python</li>
  <li>Manajemen Basis Data Relasional</li>
</ol>
<table border="1">
  <tr><th>NIM</th><th>Nama</th></tr>
  <tr><td>241011401330</td><td>Raditya Zuhdi Fernanda</td></tr>
</table>`,
        hasil: "Menampilkan daftar tidak berurut (bullet), daftar berurut (angka 1–3), serta tabel data NIM dan Nama mahasiswa."
      },
      {
        judul: "2.6 Formulir (Form) HTML",
        materi: "Formulir (<form>) merupakan komponen antarmuka krusial dalam web dinamis untuk menerima, menampung, dan mengumpulkan input dari pengguna. Di dalam <form> terdapat atribut metode pengiriman data (seperti GET atau POST) dan tujuan pemrosesan, serta kontrol seperti <input> (dengan tipe text, password, email, submit, dan reset), <textarea> untuk paragraf panjang, serta <select> dan <option> untuk menu dropdown. Perancangan formulir yang terencana memastikan data tervalidasi baik sebelum dikirim dan diproses oleh back-end (Ghofur et al., 2024).",
        script: `<form action="#" method="POST">
  <label for="nama">Nama Lengkap:</label><br>
  <input type="text" id="nama" name="nama" placeholder="Masukkan nama Anda"><br><br>

  <label for="pesan">Pesan:</label><br>
  <textarea id="pesan" name="pesan" rows="4" cols="30" placeholder="Tulis pesan di sini..."></textarea><br><br>

  <input type="submit" value="Kirim Pesan">
</form>`,
        hasil: "Menampilkan formulir kontak dengan kolom input teks 'Nama Lengkap', area teks multi-baris 'Pesan', dan tombol 'Kirim Pesan'."
      },
      {
        judul: "2.7 Semantic HTML dan Aksesibilitas",
        materi: "Semantic HTML adalah praktik memakai elemen markah yang secara tegas menyampaikan makna, fungsi, dan konteks fungsional konten kepada peramban maupun pengembang dibandingkan elemen generik seperti <div> atau <span>. Contoh elemen semantik HTML5 antara lain <header>, <nav>, <main>, <article>, <section>, dan <footer>. Penerapan elemen semantik ini meningkatkan aksesibilitas web agar konten dapat dicerna dan dinavigasi teknologi asistif seperti screen reader bagi penyandang tunanetra sekaligus meningkatkan performa SEO (Widjaja et al., 2024).",
        script: `<header>
  <h1>Selamat Datang di Portofolio Saya</h1>
  <nav>
    <ul>
      <li><a href="#profil">Profil Utama</a></li>
    </ul>
  </nav>
</header>
<main>
  <section id="profil">
    <h2>Tentang Saya</h2>
  </section>
</main>
<footer>
  <p>&copy; 2026 Praktikum Pemrograman Web Dasar.</p>
</footer>`,
        hasil: "Struktur halaman terbagi jelas menjadi bagian kepala (<header>), navigasi (<nav>), konten utama (<main>/<section>), dan kaki halaman (<footer>) yang ramah screen reader dan SEO."
      },
      {
        judul: "2.8 Praktikum: Membuat Halaman Profile Sederhana",
        materi: "Praktikum ini menyusun halaman profil pribadi mahasiswa berbasis HTML5 yang menerapkan struktur semantik (<header>, <nav>, <main>, <section>, <footer>), daftar navigasi tautan internal (#profil, #pendidikan, #kontak), foto profil melalui elemen <img>, daftar pendidikan dan keahlian teknis memakai <ul> dan <ol>, serta formulir kontak dengan <label>, <input>, <textarea>, dan tombol kirim.",
        script: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profil Pribadi Mahasiswa</title>
</head>
<body>
  <header>
    <h1>Selamat Datang di Portofolio Saya</h1>
    <nav>
      <ul>
        <li><a href="#profil">Profil Utama</a></li>
        <li><a href="#pendidikan">Pendidikan &amp; Keahlian</a></li>
        <li><a href="#kontak">Kontak</a></li>
      </ul>
    </nav>
  </header>
  <hr>
  <main>
    <section id="profil">
      <h2>Tentang Saya</h2>
      <img src="fotoradit.jpg" alt="Foto Profil Pengguna" width="150" height="150">
      <p>Halo, saya adalah seorang mahasiswa Teknik Informatika yang sedang mempelajari dasar-dasar pemrograman web menggunakan HTML5.</p>
    </section>
    <section id="pendidikan">
      <h2>Riwayat &amp; Keahlian</h2>
      <h3>Pendidikan</h3>
      <ul>
        <li><strong>Universitas Pamulang</strong> - Program Studi Teknik Informatika</li>
      </ul>
      <h3>Keahlian Teknis</h3>
      <ol>
        <li>Struktur Dasar HTML5</li>
        <li>Pemrograman Dasar Java &amp; Python</li>
        <li>Manajemen Basis Data Relasional</li>
      </ol>
    </section>
    <section id="kontak">
      <h2>Formulir Kontak</h2>
      <form action="#" method="POST">
        <label for="nama">Nama Lengkap:</label><br>
        <input type="text" id="nama" name="nama" placeholder="Masukkan nama Anda"><br><br>
        <label for="pesan">Pesan:</label><br>
        <textarea id="pesan" name="pesan" rows="4" cols="30" placeholder="Tulis pesan di sini..."></textarea><br><br>
        <input type="submit" value="Kirim Pesan">
      </form>
    </section>
  </main>
  <hr>
  <footer>
    <p>&copy; 2026 Praktikum Pemrograman Web Dasar. Hak Cipta Dilindungi.</p>
  </footer>
</body>
</html>`,
        hasil: "Halaman menampilkan judul 'Selamat Datang di Portofolio Saya', menu tautan internal, foto profil 150x150 px, bagian Riwayat & Keahlian (Pendidikan dan Keahlian Teknis), Formulir Kontak, serta footer hak cipta."
      }
    ]
  },
  {
    bab: "Bab III Framework CSS Modern",
    sub: [
      {
        judul: "3.1 Pengenalan CSS Framework",
        materi: "CSS Framework adalah kumpulan aturan gaya (stylesheet), kelas siap pakai, dan pola tata letak yang telah dirancang serta diuji agar pengembang tidak menulis seluruh CSS dari awal. Pemanfaatan kelas seperti pada Bootstrap 5 mempercepat perancangan front-end sekaligus menghasilkan tampilan responsif dan nyaman digunakan (Setiawan et al., 2026). Pendekatan utamanya terbagi menjadi berbasis komponen (seperti Bootstrap) dan utility-first (seperti Tailwind CSS), dengan manfaat efisiensi waktu, responsivitas, konsistensi, serta dukungan dokumentasi dan komunitas, meski memiliki keterbatasan ukuran berkas, tampilan yang bisa terasa seragam bila tidak dikustomisasi, dan kurva belajar.",
        script: `<!-- Memuat Bootstrap 5 melalui CDN -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
<button class="btn btn-primary">Tombol Siap Pakai Bootstrap</button>`,
        hasil: "Menampilkan tombol biru bergaya Bootstrap 5 tanpa menulis properti CSS manual."
      },
      {
        judul: "3.2 Bootstrap 5: Grid System dan Komponen",
        materi: "Bootstrap adalah framework front-end sumber terbuka berisi CSS, JavaScript, dan komponen siap pakai yang dapat meningkatkan kualitas tampilan, fungsionalitas, serta aksesibilitas lintas perangkat (Santoso, 2025). Pemasangannya cepat lewat CDN di <head> dan bundle JS sebelum </body> dengan <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">. Grid System membagi halaman menjadi 12 kolom lewat .container, .row, dan .col-* bersifat mobile-first (tanpa prefiks <576px, sm >=576px, md >=768px, lg >=992px, xl >=1200px, xxl >=1400px). Komponennya meliputi Navbar, Card, Button, Badge, Form, Modal, dan utility class.",
        script: `<div class="container">
  <div class="row g-4">
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100 shadow-sm">
        <div class="card-body">
          <h3 class="card-title h5">Website Profil</h3>
          <span class="badge text-bg-primary">Paket Dasar</span>
        </div>
      </div>
    </div>
  </div>
</div>`,
        hasil: "Menampilkan grid responsif 1 kolom pada layar ponsel (<768px), 2 kolom pada tablet (md), dan 3 kolom pada layar desktop (lg)."
      },
      {
        judul: "3.3 Tailwind CSS: Utility-First CSS",
        materi: "Tailwind CSS menggunakan pendekatan utility-first dengan kelas-kelas utilitas kecil yang masing-masing mengatur satu properti CSS dan digabungkan langsung pada atribut class di HTML (misalnya p-4, flex, text-center, bg-indigo-600). Responsivitas dan interaksi didukung prefiks breakpoint serta variant seperti md:grid-cols-2 dan hover:bg-indigo-700, serta dapat dicoba cepat lewat Play CDN atau proses build untuk produksi. Eksperimen menunjukkan Tailwind dapat menekan ukuran payload hingga 80,1%, menurunkan kompleksitas kode 33,1%, dan mempercepat LCP sebesar 31,7% serta FCP 6,7%, dengan kelemahan markup yang bisa memuat banyak kelas dan kurva belajar nama utilitas.",
        script: `<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
  <article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
    <h3 class="text-lg font-semibold">Website Profil</h3>
    <span class="mt-4 inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">Paket Dasar</span>
  </article>
</div>`,
        hasil: "Menampilkan kartu bergaya utility-first dengan sudut membulat, bayangan lembut saat hover, serta tata letak 1, 2, dan 3 kolom responsif."
      },
      {
        judul: "3.4 Perbandingan Framework CSS Populer",
        materi: "Bootstrap 5 berbasis komponen siap pakai (navbar, card, modal, collapse, dropdown) dengan kurva belajar lebih landai dan cocok untuk prototipe cepat serta komponen standar, sedangkan Tailwind CSS bersifat utility-first tanpa komponen jadi, sangat fleksibel untuk desain khusus, berukuran kecil pada hasil build karena hanya kelas terpakai yang disertakan, dan cocok untuk proyek yang mengutamakan performa. Penelitian menunjukkan Tailwind unggul pada ukuran berkas dan metrik performa, sedangkan Bootstrap unggul pada responsivitas, efek hover bawaan, dan jumlah karakter kode lebih sedikit; framework lain meliputi Bulma, Foundation, dan Materialize (Putra et al., 2025).",
        script: `<!-- Bootstrap 5 (Berbasis Komponen) -->
<button class="btn btn-primary btn-lg">Lihat Layanan</button>

<!-- Tailwind CSS (Utility-First) -->
<a href="#layanan" class="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
  Lihat Layanan
</a>`,
        hasil: "Kedua pendekatan menghasilkan tombol ajakan bertindak (CTA) yang setara secara visual dengan gaya penulisan kelas yang berbeda."
      },
      {
        judul: "3.5 Praktikum: Membuat Layanan Responsif dengan Framework",
        materi: "Praktikum ini membuat halaman layanan jasa pembuatan website yang responsif (navbar, hero, tiga kartu layanan, dan form kontak) menggunakan Bootstrap 5 dan Tailwind CSS melalui CDN, lalu menguji perubahan kolom kartu dan menu pada lebar layar sekitar 375 px, 768 px, dan 1200 px di DevTools. Keduanya menghasilkan grid 1 kolom di ponsel, 2 kolom di tablet, dan 3 kolom di desktop dengan perbedaan cara penyusunan komponen versus kelas utilitas.",
        script: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Layanan Responsif - Bootstrap 5</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#beranda">WebKita</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menuUtama">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="menuUtama">
        <ul class="navbar-nav ms-auto">
          <li class="nav-item"><a class="nav-link active" href="#beranda">Beranda</a></li>
          <li class="nav-item"><a class="nav-link" href="#layanan">Layanan</a></li>
          <li class="nav-item"><a class="nav-link" href="#kontak">Kontak</a></li>
        </ul>
      </div>
    </div>
  </nav>
  <header id="beranda" class="bg-light py-5">
    <div class="container text-center">
      <h1 class="display-5 fw-bold">Jasa Pembuatan Website Cepat dan Responsif</h1>
      <p class="lead mb-4">Tampil rapi di ponsel, tablet, maupun komputer.</p>
      <a href="#layanan" class="btn btn-primary btn-lg">Lihat Layanan</a>
    </div>
  </header>
  <main class="container my-5" id="layanan">
    <h2 class="text-center mb-4">Layanan Kami</h2>
    <div class="row g-4">
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm"><div class="card-body"><h3 class="card-title h5">Website Profil</h3><p class="card-text">Halaman profil perusahaan atau organisasi dengan tampilan profesional.</p></div></div>
      </div>
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm"><div class="card-body"><h3 class="card-title h5">Landing Page</h3><p class="card-text">Satu halaman yang fokus mengarahkan pengunjung untuk menghubungi Anda.</p></div></div>
      </div>
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card h-100 shadow-sm"><div class="card-body"><h3 class="card-title h5">Toko Online</h3><p class="card-text">Katalog produk dan alur pemesanan sederhana untuk usaha kecil.</p></div></div>
      </div>
    </div>
  </main>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,
        hasil: "Halaman 'WebKita' tampil dengan navbar biru (berubah menjadi tombol hamburger pada layar 375 px), bagian hero 'Jasa Pembuatan Website Cepat dan Responsif', serta tiga kartu layanan ('Website Profil', 'Landing Page', 'Toko Online') yang menyesuaikan jumlah kolom sesuai lebar layar."
      }
    ]
  },
  {
    bab: "Bab IV JavaScript Dinamis",
    sub: [
      {
        judul: "4.1 Pengenalan JavaScript",
        materi: "JavaScript adalah bahasa pemrograman sisi klien (browser) yang memberikan logika, dinamika, dan interaktivitas pada halaman web agar elemen merespons tindakan pengguna tanpa memuat ulang seluruh halaman. Kode JavaScript dapat dihubungkan secara inline (kurang dianjurkan karena mencampur struktur dan perilaku), internal (<script> di HTML), atau eksternal (<script src=\"app.js\" defer></script> yang paling dianjurkan karena dijalankan setelah HTML selesai diurai). Pengujian dapat dilakukan lewat console.log() di tab Console DevTools (F12) dan merujuk ke dokumentasi MDN Web Docs (n.d.).",
        script: `<!-- Menghubungkan berkas JavaScript eksternal dengan atribut defer -->
<script src="app.js" defer></script>

// Di dalam app.js
console.log("Skrip eksternal dijalankan setelah HTML selesai diurai.");`,
        hasil: "Tab Console pada Developer Tools (F12) menampilkan pesan log tanpa menghalangi penguraian elemen HTML."
      },
      {
        judul: "4.2 Variabel, Tipe Data, dan Operator",
        materi: "Variabel menyimpan data menggunakan let (nilai dapat berubah), const (nilai tidak diubah ulang, disarankan sebagai pilihan awal), atau var (cara lama, sebaiknya dihindari); penamaannya case-sensitive, tidak diawali angka, dan lazim memakai camelCase (MDN Web Docs, n.d.). Tipe dasar yang dapat dicek dengan typeof meliputi String, Number, Boolean, Undefined, Null, serta Object dan Array. Operator mencakup aritmatika (+, -, *, /, %, **), penugasan (=, +=, -=), perbandingan (disarankan === karena mengecek nilai dan tipe, sehingga 5 === \"5\" bernilai false), logika (&&, ||, !), serta penggabungan string (+ dan template literal `${...}`).",
        script: `const nama = "Budi";
let nilai = 85;
const lulus = nilai >= 70;
console.log(\`Nama: \${nama} (\${typeof nama}), nilai: \${nilai} (\${typeof nilai}), lulus: \${lulus} (\${typeof lulus})\`);
console.log(\`12 % 5 = \${12 % 5}, 2 ** 3 = \${2 ** 3}\`);
console.log(\`5 == "5" -> \${5 == "5"}, 5 === "5" -> \${5 === "5"}\`);`,
        hasil: `Nama: Budi (string), nilai: 85 (number), lulus: true (boolean) | 12 % 5 = 2, 2 ** 3 = 8 | 5 == "5" -> true, 5 === "5" -> false`
      },
      {
        judul: "4.3 Struktur Kontrol: Kondisi dan Perulangan",
        materi: "Struktur kontrol mengatur alur eksekusi program melalui percabangan kondisi dan perulangan (MDN Web Docs, n.d.). Kondisi menggunakan if, else if, else serta switch (dengan break agar tidak jatuh ke case berikutnya). Perulangan meliputi for (inisialisasi, syarat, perubahan nilai), while dan do...while (do...while selalu berjalan minimal sekali), serta for...of untuk mengiterasi array atau iterable, ditambah break untuk menghentikan perulangan dan continue untuk melewati satu putaran.",
        script: `const nilai = 78;
if (nilai >= 85) {
  console.log("Grade A");
} else if (nilai >= 70) {
  console.log("Grade B");
} else {
  console.log("Perlu remedial");
}
for (let i = 1; i <= 3; i++) {
  console.log("Perulangan ke-" + i);
}`,
        hasil: "Grade B, dilanjutkan dengan Perulangan ke-1, Perulangan ke-2, dan Perulangan ke-3."
      },
      {
        judul: "4.4 Fungsi Format, Scope, dan ES6+ Features",
        materi: "Fungsi merupakan blok kode bernama yang dapat menerima parameter, default parameter, dan mengembalikan nilai lewat return, baik berupa fungsi biasa (function hitung() {}) maupun arrow function (const hitung = () => {}) (MDN Web Docs, n.d.). Scope mengatur jangkauan variabel (global, fungsi, dan block scope pada let/const yang lebih aman daripada var). Fitur ES6+ meliputi template literal, destructuring, spread dan rest (...), method array (map, filter, reduce), optional chaining (?.) dan nullish coalescing (??), serta modul (import dan export).",
        script: `const kuadrat = (n) => n * n;
const angka = [1, 2, 3, 4, 5];
const genap = angka.filter(n => n % 2 === 0);   // [2, 4]
const hasil = angka.map(kuadrat);               // [1, 4, 9, 16, 25]
const mahasiswa = { nama: "Budi", kelas: "05TPLP025" };
const { nama, kelas } = mahasiswa;
console.log(\`\${nama} berada di kelas \${kelas}\`);`,
        hasil: "genap: [2, 4], hasil kuadrat: [1, 4, 9, 16, 25], serta output teks: 'Budi berada di kelas 05TPLP025'."
      },
      {
        judul: "4.5 DOM (Document Object Model)",
        materi: "Document Object Model (DOM) adalah representasi dokumen HTML dalam bentuk pohon node yang dapat dibaca dan diubah JavaScript secara dinamis setelah halaman dimuat. Operasi dasarnya meliputi pemilihan elemen (getElementById(), querySelector(), querySelectorAll()), pengubahan isi (textContent untuk teks biasa yang lebih aman dari input pengguna, dan innerHTML untuk markup HTML), pengelolaan kelas dan gaya (classList.add(), classList.remove(), classList.toggle(), style), atribut (setAttribute(), getAttribute()), serta pembuatan/penghapusan elemen (createElement(), append(), remove()).",
        script: `const judul = document.querySelector("h1");
judul.textContent = "Judul Baru";
judul.classList.add("aktif");
const item = document.createElement("li");
item.textContent = "Item baru";
document.querySelector("ul").append(item);`,
        hasil: "Teks pada elemen <h1> berubah menjadi 'Judul Baru' dengan kelas 'aktif', dan elemen <li> berisi 'Item baru' ditambahkan ke akhir <ul>."
      },
      {
        judul: "4.6 Event Handling dan Interaksi Pengguna",
        materi: "Event adalah kejadian seperti klik, ketikan, submit form, atau penekanan tombol keyboard yang ditangani memakai addEventListener(jenisEvent, fungsi) dengan objek event (event.target dan event.preventDefault()). Event umum meliputi click, input, change, submit, keydown, dan mouseover. Untuk elemen daftar dinamis dapat dipakai event delegation pada elemen induk, sementara aksi klik sebaiknya memakai <button> agar mendukung akses keyboard dengan baik serta aria-live agar perubahan informasi terbaca oleh pembaca layar.",
        script: `const tombol = document.querySelector("#tombol");
tombol.addEventListener("click", (event) => {
  console.log("Tombol diklik", event.target);
});
const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();   // cegah halaman dimuat ulang
  console.log("Form diproses lewat JavaScript");
});`,
        hasil: "Klik pada #tombol mencatat target elemen ke Console, dan pengiriman form ditangani JavaScript tanpa me-refresh halaman."
      },
      {
        judul: "4.7 Praktikum: Membuat Interaksi Dinamis di Halaman Web",
        materi: "Praktikum ini melatih dasar JavaScript pada dasar.html (variabel, operator, kondisi, perulangan, arrow function, filter/map/reduce, destructuring, dan spread) serta membangun aplikasi daftar tugas interaktif pada todo.html yang memakai array state, render() dengan createElement() dan textContent, event submit, event delegation pada <ul>, filter dan mode gelap dengan aria-pressed, ringkasan aria-live=\"polite\", serta penyimpanan localStorage di dalam blok try/catch.",
        script: `// Bagian B: Aplikasi Daftar Tugas Interaktif (ringkasan logika)
let tugas = [];
let filterAktif = "semua";
formTugas.addEventListener("submit", (event) => {
  event.preventDefault();
  const teks = inputTugas.value.trim();
  if (teks === "") return;
  tugas.push({ id: Date.now(), teks, selesai: false });
  inputTugas.value = "";
  simpan();
  render();
});`,
        hasil: "Aplikasi 'Daftar Tugas' menampilkan input tambah tugas, tombol filter (Semua, Aktif, Selesai), tombol Mode Gelap/Terang, daftar tugas dengan centang selesai (teks tercoret) dan tombol Hapus, serta status jumlah tugas tersisa yang tersimpan di localStorage."
      }
    ]
  },
  {
    bab: "Bab V Manipulasi Form dan Validasi",
    sub: [
      {
        judul: "5.1 Menangani Input Form dalam JavaScript",
        materi: "Form HTML mengumpulkan data lewat input, select, dan textarea yang nilainya dibaca melalui properti value di JavaScript dengan label terhubung lewat for dan id. Penanganan biasanya dilakukan pada event submit dengan event.preventDefault() bila data diperiksa atau diproses dulu di sisi klien, sementara validasi di sisi peladen tetap diperlukan karena pemeriksaan peramban dapat dilewati (Almais, 2018).",
        script: `<label for="namaInput">Nama</label>
<input id="namaInput" name="nama" type="text">
<script>
  const nilaiNama = document.getElementById("namaInput").value;
</script>`,
        hasil: "Label terhubung dengan kolom input melalui atribut for/id, dan nilai masukan pengguna terbaca lewat properti .value."
      },
      {
        judul: "5.2 Validasi Form Sederhana",
        materi: "Validasi memastikan data sesuai kebutuhan melalui atribut HTML (required, type, minlength, maxlength, pattern) serta aturan tambahan di JavaScript. Pesan kesalahan harus spesifik, dikaitkan dengan kontrol, tidak hanya mengandalkan warna, serta tidak menampilkan kembali data sensitif secara tidak perlu; pemeriksaan di peramban meningkatkan kenyamanan, sedangkan validitas dan keamanan akhir tetap ditentukan oleh sistem peladen.",
        script: `<input name="nama" required minlength="2">
<input name="email" type="email" required>
<textarea name="pesan" required minlength="5"></textarea>`,
        hasil: "Peramban menolak pengiriman jika kolom wajib kosong, panjang karakter kurang dari batas minlength, atau format email tidak valid."
      },
      {
        judul: "5.3 Event Listener Pada Form",
        materi: "Event submit pada elemen <form> menangani pengiriman lewat tombol maupun tombol Enter secara konsisten dibandingkan hanya memakai click pada tombol. Pola dasarnya memanggil event.preventDefault() pada listener submit untuk memvalidasi dan memproses data, menampilkan umpan balik yang akurat, serta menggunakan reset() bila sesuai tanpa memberi sinyal sukses palsu sebelum penyimpanan benar-benar berhasil.",
        script: `form.addEventListener("submit", (event) => {
  event.preventDefault();
  /* validasi dan proses data */
});`,
        hasil: "Pengiriman baik melalui klik tombol maupun penekanan tombol Enter ditangani oleh satu event handler tanpa memuat ulang halaman."
      },
      {
        judul: "5.4 Praktikum: Form Registrasi Interaktif",
        materi: "Praktikum ini merancang form registrasi berisi nama, email, kata sandi, dan tombol daftar dengan label, type=\"email\", minlength, required, serta paragraf status aria-live=\"polite\". Pada event submit, pengiriman bawaan dicegah, nilai dibaca menggunakan FormData, nama dan panjang minimal kata sandi diperiksa, ringkasan ditampilkan tanpa menampilkan kata sandi, dan pengguna diberi tahu bahwa contoh ini hanya demonstrasi antarmuka tanpa penyimpanan akun.",
        script: `<!-- Berkas index.html (Implementasi Praktik Bab V) -->
<main class="kotak">
  <h1>Formulir Konsultasi</h1>
  <p>Isi data berikut.</p>
  <form id="formKonsultasi">
    <label>Nama
      <input name="nama" required minlength="2">
    </label>
    <label>Email
      <input name="email" type="email" required>
    </label>
    <label>Pesan
      <textarea name="pesan" required minlength="5"></textarea>
    </label>
    <button type="submit">Kirim</button>
  </form>
  <p id="pesanHasil" aria-live="polite"></p>
</main>
<script>
  const form = document.querySelector("#formKonsultasi");
  const hasil = document.querySelector("#pesanHasil");
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    if (form.checkValidity()) {
      hasil.textContent = "Formulir berhasil diperiksa.";
    } else {
      form.reportValidity();
    }
  });
</script>`,
        hasil: "Menampilkan kartu 'Formulir Konsultasi' dengan input Nama lengkap, Email, Pesan, tombol Kirim formulir, serta pesan status 'Formulir berhasil diperiksa.' saat validasi lolos (contoh pembelajaran belum terhubung ke server)."
      },
      {
        judul: "5.5 Rencana Pengujian Formulir",
        materi: "Pengujian formulir menguji masukan valid dan tidak valid (kosong, spasi saja, format email salah, kata sandi kurang panjang), klik label, navigasi Tab dan Enter, garis fokus yang terlihat, tata letak layar sempit, kondisi saat JavaScript dinonaktifkan, serta pengecekan Console peramban. Hasilnya dicatat (kondisi, hasil diharapkan, hasil muncul, perbaikan) dan menyatakan bahwa demonstrasi belum terhubung ke penyimpanan akun atau server (Surya et al., 2025).",
        script: `// Skenario Pengujian Formulir:
// 1. Kirim formulir kosong -> muncul peringatan kolom wajib diisi
// 2. Isi email tanpa '@' -> ditolak oleh type="email"
// 3. Navigasi dengan tombol Tab dan kirim dengan Enter -> fokus terlihat jelas
// 4. Isi semua data valid -> tampil pesan 'Formulir berhasil diperiksa.'`,
        hasil: "Seluruh kasus uji menghasilkan umpan balik yang terprediksi dan mengonfirmasi aplikasi berjalan di sisi klien tanpa koneksi basis data/server."
      },
      {
        judul: "5.6 Penanganan Submit dan Umpan Balik",
        materi: "Listener submit pada <form> menyatukan alur penanganan dari tetikus maupun papan ketik setelah event.preventDefault(). Jika ada kesalahan, fokus diarahkan ke kolom terkait dan pesan jelas ditampilkan di dekatnya; jika lolos pemeriksaan lokal, status diletakkan pada elemen aria-live=\"polite\" dengan bahasa yang jujur sesuai kondisi tanpa server serta menguji interaksi via klik, Enter, dan Tab.",
        script: `form.addEventListener("submit", function(event) {
  event.preventDefault();
  if (form.checkValidity()) {
    hasil.textContent = "Formulir berhasil diperiksa.";
  } else {
    form.reportValidity();
  }
});`,
        hasil: "Elemen paragraf ber-atribut aria-live='polite' menampilkan umpan balik 'Formulir berhasil diperiksa.' segera setelah seluruh kontrol memenuhi syarat."
      },
      {
        judul: "5.7 Atribut Validasi HTML dan Perannya",
        materi: "Atribut HTML seperti required, type=\"email\", minlength, maxlength, dan pattern membantu menyaring kesalahan dasar sebelum JavaScript berjalan, dilengkapi petunjuk syarat yang jelas di dekat kolom. JavaScript dapat menggunakan checkValidity() dan reportValidity() serta menambahkan aturan khusus antarnilai, namun validasi peramban bukan pengaman data sehingga pemeriksaan server, perlindungan data pribadi, dan tidak menampilkan atau menyimpan kata sandi pada demonstrasi tetap wajib diperhatikan.",
        script: `<form id="formValidasi">
  <input type="text" required minlength="2" placeholder="Minimal 2 karakter">
  <input type="email" required placeholder="nama@contoh.com">
  <button type="submit">Periksa</button>
</form>`,
        hasil: "Atribut HTML melakukan penyaringan otomatis saat submit dan terintegrasi langsung dengan method checkValidity() serta reportValidity() di JavaScript."
      },
      {
        judul: "5.8 Alur Data pada Formulir Registrasi",
        materi: "Alur formulir registrasi (nama, email, kata sandi dengan pasangan label for dan id) dimulai saat pengguna mengirim form, melewati pemeriksaan dasar peramban, lalu diteruskan ke event submit di JavaScript. Nilai nama dibersihkan dengan trim(), email dan panjang sandi diperiksa tanpa menyertakan data sensitif di ringkasan, dan keberhasilan dijelaskan sebatas hasil pemeriksaan antarmuka karena data belum dikirim ke server.",
        script: `// Alur: Input Pengguna -> Validasi HTML5 -> Event Submit -> trim() & Pengecekan JS -> Umpan Balik UI
const dataForm = new FormData(form);
const namaBersih = String(dataForm.get("nama") || "").trim();`,
        hasil: "Data mengalir berurutan dari pengumpulan input, validasi aturan dasar, pembersihan spasi berlebih, hingga tampilan konfirmasi antarmuka tanpa mengekspos data sensitif."
      }
    ]
  },
  {
    bab: "Bab VI Integrasi HTML, CSS Framework, dan JavaScript",
    sub: [
      {
        judul: "6.1 Menggabungkan Struktur Styling dan Interaksi",
        materi: "Halaman web terintegrasi memisahkan tanggung jawab antara HTML (struktur konten), CSS/framework (presentasi visual), dan JavaScript (perilaku interaktif). Stylesheet dihubungkan di <head> dan skrip eksternal dipasang dengan defer, menggunakan elemen semantik, nama kelas bermakna, serta fungsi berfokus jelas agar mudah dipelihara dan tetap dapat dipahami ketika skrip gagal dimuat.",
        script: `<head>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script src="app.js" defer></script>
</head>`,
        hasil: "Struktur HTML, styling Bootstrap/CSS eksternal, dan perilaku JavaScript terpisah pada berkas masing-masing dan terhubung rapi."
      },
      {
        judul: "6.2 Layout Dinamis dan Responsif",
        materi: "Layout responsif menyesuaikan susunan konten dengan ukuran layar dan cara interaksi pengguna mulai dari tampilan ponsel menggunakan grid atau flexbox, breakpoint sesuai kebutuhan, dan meta viewport. Ukuran fleksibel (persentase, fr, max-width) dihindari dari luapan lebar tetap, serta diuji pada berbagai lebar layar dan pembesaran teks sambil tetap menjaga akses keyboard dan pembaca layar (De Postgrados et al., 2020).",
        script: `<meta name="viewport" content="width=device-width,initial-scale=1">
<div class="row g-3 mt-1">
  <div class="col-md-4"><div class="layanan">Desain Website</div></div>
  <div class="col-md-4"><div class="layanan">Pembuatan Website</div></div>
  <div class="col-md-4"><div class="layanan">Pemeliharaan</div></div>
</div>`,
        hasil: "Tiga kartu layanan tampil sejajar dalam 3 kolom pada layar desktop (>=768px) dan menumpuk vertikal pada layar ponsel."
      },
      {
        judul: "6.3 Praktikum: Membuat Landing Page Interaktif",
        materi: "Praktikum ini menyusun landing page layanan (navbar, hero, daftar fitur, dan kontak) dengan grid Bootstrap atau utility Tailwind serta interaksi buka/tutup detail memakai <button>, aria-expanded, dan aria-controls. Pengujian mencakup navigasi keyboard, ukuran ponsel, dan kondisi JavaScript dengan memastikan informasi inti tetap tersedia tanpa disembunyikan seluruhnya di dalam interaksi.",
        script: `<nav class="navbar navbar-dark bg-dark">
  <div class="container">
    <a class="navbar-brand" href="#">KaryaDigital</a>
    <a class="nav-link text-white" href="#layanan">Layanan</a>
  </div>
</nav>
<header class="container py-5">
  <h1>Layanan Digital untuk Usaha</h1>
  <p class="lead">Kami membantu membuat website yang sederhana dan mudah digunakan.</p>
  <a class="btn btn-primary" href="#layanan">Lihat layanan</a>
</header>
<main class="container pb-5" id="layanan">
  <h2>Layanan Kami</h2>
  <div class="row g-3 mt-1">
    <div class="col-md-4"><div class="layanan">Desain Website</div></div>
    <div class="col-md-4"><div class="layanan">Pembuatan Website</div></div>
    <div class="col-md-4"><div class="layanan">Pemeliharaan</div></div>
  </div>
  <section class="mt-5">
    <h2>Pertanyaan</h2>
    <button id="tombolJawaban" class="btn btn-outline-secondary" aria-expanded="false">
      Apakah website bisa dibuka di ponsel?
    </button>
    <p id="jawaban" hidden class="mt-3">Bisa. Tata letaknya menyesuaikan ukuran layar.</p>
  </section>
</main>`,
        hasil: "Halaman 'KaryaDigital' menampilkan hero, tiga kartu layanan (Desain Website, Pembuatan Website, Pemeliharaan), serta bagian Pertanyaan yang dapat membuka/menutup jawaban saat tombol diklik."
      },
      {
        judul: "6.4 Debugging dan Optimasi Kode",
        materi: "Debugging dilakukan dengan mereplikasi masalah secara konsisten, membaca pesan Console, serta memeriksa elemen dan pemuatan aset di Developer Tools sambil menghapus console.log sementara sebelum rilis. Optimasi dasar mencakup ukuran gambar yang sesuai, penghapusan aset tidak terpakai, pengelompokan fungsi yang jelas, dan penghindaran manipulasi DOM berulang tanpa mengorbankan aksesibilitas, keterbacaan, maupun tampilan lintas layar.",
        script: `// Pemeriksaan selector dan elemen di Developer Tools
const tombol = document.querySelector("#tombolJawaban");
const jawaban = document.querySelector("#jawaban");
if (tombol && jawaban) {
  tombol.addEventListener("click", () => {
    jawaban.hidden = !jawaban.hidden;
  });
}`,
        hasil: "Skrip berjalan bebas galat di Console dengan pengecekan keberadaan elemen sebelum memasang event listener."
      },
      {
        judul: "6.5 Debugging dan Pemeriksaan Kualitas",
        materi: "Pemeriksaan integrasi mengecek ulang masalah secara konsisten lewat Console, panel Elements (id/class), dan panel Network (CSS, framework, gambar, skrip) untuk mengatasi kesalahan nama berkas, kapitalisasi, selector, atau urutan pemuatan. Kualitas tampilan, tautan, alt gambar, urutan heading, kontras teks, pembesaran teks, dan optimasi aset diperiksa ulang sebelum penyerahan beserta catatan browser, ukuran layar, dan temuan.",
        script: `<!-- Checklist Pemeriksaan Kualitas Integrasi -->
<!-- 1. Panel Network: Pastikan style.css, Bootstrap CDN, dan app.js berstatus 200 OK -->
<!-- 2. Panel Elements: Pastikan id="tombolJawaban" dan id="jawaban" sesuai selector JS -->
<!-- 3. Panel Console: Pastikan tidak ada error merah saat tombol diuji -->`,
        hasil: "Seluruh berkas aset termuat sempurna (status 200), tidak ada galat pada Console, dan navigasi serta kontras teks terbaca baik."
      },
      {
        judul: "6.6 Interaksi JavaScript dan Aksesibilitas",
        materi: "Interaksi JavaScript seperti buka/tutup jawaban FAQ menggunakan elemen <button> (bukan <div>) agar mendukung keyboard dan fokus secara bawaan, dipadukan dengan aria-expanded serta perubahan keadaan yang tidak bergantung pada warna saja. Pengujian dilakukan dengan tetikus maupun Tab + Enter/Spasi agar urutan fokus wajar, panel tersembunyi tidak mengganggu pembaca layar, dan informasi utama tetap ada di HTML bila skrip gagal.",
        script: `const tombol = document.querySelector("#tombolJawaban");
const jawaban = document.querySelector("#jawaban");

tombol.addEventListener("click", function() {
  jawaban.hidden = !jawaban.hidden;
  tombol.setAttribute("aria-expanded", String(!jawaban.hidden));
});`,
        hasil: "Tombol dapat difokuskan memakai tombol Tab dan diaktifkan dengan Enter/Spasi; atribut aria-expanded berubah dinamis antara 'false' dan 'true' seiring tampil/sembunyinya jawaban."
      },
      {
        judul: "6.7 Grid dan Perubahan Tampilan Responsif",
        materi: "Grid Bootstrap menyusun konten dalam kontainer, baris, dan kolom responsif yang berdampingan di layar lebar serta menumpuk di layar kecil sesuai kebutuhan teks dan ruang elemen. Tampilan responsif mengatur ulang susunan agar paragraf tidak terlalu lebar, gambar mengikuti kontainer, menu jelas, tidak meluap ke samping, dan menggunakan kelas breakpoint seperlunya agar mudah ditelusuri dan dipelihara.",
        script: `<div class="container">
  <div class="row g-3 mt-1">
    <div class="col-md-4"><div class="layanan">Strategi</div></div>
    <div class="col-md-4"><div class="layanan">Desain</div></div>
    <div class="col-md-4"><div class="layanan">Pengembangan</div></div>
  </div>
</div>`,
        hasil: "Kartu Strategi, Desain, dan Pengembangan tersusun 3 kolom berdampingan di layar medium/desktop dan berubah menjadi 1 kolom vertikal di layar kecil tanpa horizontal scroll."
      },
      {
        judul: "6.8 Susunan HTML dan Integrasi Bootstrap",
        materi: "Dokumen landing page Bab VI menata struktur memakai elemen semantik (<header>, <nav>, <main>, <section>, <footer>), memuat Bootstrap lewat stylesheet di <head>, serta meletakkan JavaScript pada berkas terpisah atau akhir dokumen (dengan defer bila di <head>). Pemisahan ini memudahkan penelusuran bagian dan memastikan konten pokok tetap terbaca jika satu bagian tampilan gagal dimuat.",
        script: `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Layanan Digital</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav class="navbar navbar-dark bg-dark">...</nav>
  <header class="container py-5">...</header>
  <main class="container pb-5">...</main>
  <script src="app.js"></script>
</body>
</html>`,
        hasil: "Dokumen terstruktur semantik dengan Bootstrap CSS di <head>, CSS kustom di style.css, dan perilaku interaktif terpisah di app.js."
      }
    ]
  },
  {
    bab: "Bab VII Proyek Mini",
    sub: [
      {
        judul: "7.1 Studi Kasus 1: Website Profile Perusahaan",
        materi: "Website profil perusahaan menampilkan identitas, layanan, keunggulan, dan cara menghubungi perusahaan. Struktur yang disarankan meliputi header dengan navigasi, hero yang menjelaskan layanan utama, bagian profil, daftar layanan, testimoni yang benar-benar tersedia, serta footer berisi informasi kontak. Gunakan HTML semantik dan tata letak responsif dengan tautan navigasi dan kontak yang tepat, teks alternatif gambar yang sesuai, serta verifikasi keakuratan dan izin publikasi informasi perusahaan sebelum dirilis.",
        script: `<!-- Berkas index.html (Profil UsahaKita) -->
<header>
  <h1>UsahaKita</h1>
  <nav>
    <a href="index.html">Beranda</a>
    <a href="blog.html">Blog</a>
    <a href="portofolio.html">Portofolio</a>
  </nav>
</header>
<main>
  <h2>Solusi Digital untuk Bisnis</h2>
  <p>Kami membantu usaha kecil memperkenalkan layanan melalui website.</p>
  <h2>Layanan</h2>
  <ul>
    <li>Desain halaman web</li>
    <li>Pembuatan website</li>
    <li>Pembaruan konten</li>
  </ul>
</main>
<footer>Contoh proyek mini Bab VII</footer>`,
        hasil: "Menampilkan halaman profil perusahaan 'UsahaKita' lengkap dengan navigasi tiga halaman, hero 'Solusi Digital untuk Bisnis', daftar layanan, dan footer."
      },
      {
        judul: "7.2 Studi Kasus 2: Blog Sederhana",
        materi: "Blog sederhana menyajikan daftar artikel dan halaman baca artikel menggunakan <article>, urutan heading yang jelas, informasi penulis/tanggal bila tersedia, serta tautan yang jelas, dan dapat ditambah kategori, pencarian, maupun pagination. Jika dirender dari array JavaScript strukturnya konsisten, sedangkan pada sistem publikasi nyata pengelolaan konten dan keamanan perlu ditangani melalui penyimpanan/CMS di sisi peladen.",
        script: `<!-- Berkas blog.html -->
<main>
  <h2>Artikel</h2>
  <article>
    <h3>Manfaat Website untuk Usaha</h3>
    <p>Website membantu pelanggan menemukan informasi usaha kapan saja.</p>
  </article>
  <article>
    <h3>Menyiapkan Konten Website</h3>
    <p>Gunakan informasi jelas tentang layanan, jam operasional, dan kontak.</p>
  </article>
</main>
<footer><a href="index.html">Kembali ke beranda</a></footer>`,
        hasil: "Menampilkan halaman 'Blog UsahaKita' dengan dua kartu <article> berjudul 'Manfaat Website untuk Usaha' dan 'Menyiapkan Konten Website' serta tautan kembali ke beranda."
      },
      {
        judul: "7.3 Studi Kasus 3: Portofolio Online",
        materi: "Portofolio online menampilkan profil singkat, keterampilan, pilihan proyek (tujuan, peran/kontribusi pembuat, teknologi, dan tautan demo/repositori jika ada), serta kontak. Halaman perlu memuat cepat, nyaman di perangkat bergerak, memiliki teks alternatif gambar penting, kontras yang memadai, dan tautan jelas, serta mencantumkan karya milik sendiri secara jujur dan selalu diperbarui.",
        script: `<!-- Berkas portofolio.html -->
<main>
  <h2>Contoh Karya</h2>
  <article>
    <h3>Website Kedai Kopi</h3>
    <p>Halaman informasi menu, lokasi, dan jam buka.</p>
  </article>
  <article>
    <h3>Website Toko Bunga</h3>
    <p>Halaman katalog sederhana untuk mengenalkan produk.</p>
  </article>
</main>
<footer><a href="index.html">Kembali ke beranda</a></footer>`,
        hasil: "Menampilkan halaman 'Portofolio UsahaKita' yang memuat daftar karya 'Website Kedai Kopi' dan 'Website Toko Bunga' dalam elemen <article> berbingkai rapi."
      },
      {
        judul: "7.4 Tips and Trik Praktis Mengembangkan Website Cepat",
        materi: "Pengembangan website cepat dimulai dari penetapan tujuan, kebutuhan pengguna, dan sketsa struktur sebelum menulis kode, lalu membangun versi minimum yang berfungsi dan menguji tiap bagian memakai Live Server serta Developer Tools. Penamaan berkas dan kelas yang konsisten, pencadangan berkala, pengujian keyboard dan berbagai layar, penghindaran pustaka berlebih, serta pengecekan rutin fungsi, aksesibilitas, dan konten menjaga kecepatan kerja.",
        script: `/* style.css bersama untuk Proyek Mini Bab VII */
body {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font: 16px Arial, sans-serif;
  line-height: 1.6;
  color: #222;
}
header, footer { padding: 16px; background: #f1f4f8; }
nav a { margin-right: 14px; }
main { padding: 20px 0; }
article { margin: 16px 0; padding: 16px; border: 1px solid #ddd; }`,
        hasil: "Satu berkas style.css digunakan ulang oleh ketiga halaman (index.html, blog.html, portofolio.html) sehingga tampilan konsisten dan proses pengembangan jauh lebih cepat."
      },
      {
        judul: "7.5 Portofolio Online dan Evaluasi Proyek",
        materi: "Portofolio merangkum karya terpilih beserta tujuan, peran kontributor (terutama pada proyek kelompok), teknologi, dan hasil/tautan, dengan profil, keterampilan, gambar berizin dan berukuran wajar, serta kepemilikan yang akurat. Evaluasi dari sudut pengunjung memeriksa kejelasan tujuan, penanda menu aktif, label tombol/tautan, tampilan ponsel, fokus keyboard, alt teks, keterbacaan, dan kontak, sekaligus menyadari batas halaman statis tanpa JavaScript atau server.",
        script: `<article>
  <h3>Website Kedai Kopi</h3>
  <p>Peran: Penyusun struktur HTML5 semantik dan tata letak CSS responsif.</p>
  <p>Teknologi: HTML5 &amp; CSS3.</p>
</article>`,
        hasil: "Setiap item portofolio memuat nama proyek, deskripsi singkat, peran pembuat, dan teknologi yang digunakan."
      },
      {
        judul: "7.6 Pembuatan Blog Sederhana dengan HTML",
        materi: "Blog statis dapat dibangun dari beberapa halaman HTML terhubung memakai <article> dan heading berurutan, dengan tanggal, penulis, dan ringkasan yang akurat serta navigasi kembali ke daftar tulisan. Setiap artikel dapat diletakkan di berkas terpisah tanpa basis data atau JavaScript meski penambahan tulisan dilakukan manual dan fitur lanjutan memerlukan teknologi tambahan, dengan pemeriksaan ukuran gambar serta penanganan alt untuk gambar informatif maupun dekoratif.",
        script: `<article>
  <h3>Manfaat Website untuk Usaha</h3>
  <p>Website membantu pelanggan menemukan informasi usaha kapan saja.</p>
</article>`,
        hasil: "Setiap tulisan terbungkus dalam tag semantik <article> dengan heading <h3> yang terstruktur rapi di bawah judul halaman."
      },
      {
        judul: "7.7 Perencanaan Struktur Tiga Halaman Proyek Mini",
        materi: "Perencanaan tiga halaman proyek mini (profil usaha, blog sederhana, dan portofolio online) diawali dengan menentukan tujuan, target pembaca, informasi utama, dan aksi pengunjung, lalu menyusun kerangka bagian serta nama berkas konsisten (seperti index.html, blog.html, portofolio.html) dengan jalur stylesheet relatif yang tepat. Pembangunan dimulai dari kerangka minimum sebelum melengkapi teks, gambar, dan verifikasi kelayakan publikasi.",
        script: `<nav>
  <a href="index.html">Beranda</a>
  <a href="blog.html">Blog</a>
  <a href="portofolio.html">Portofolio</a>
</nav>`,
        hasil: "Ketiga halaman statis saling terhubung melalui tautan navigasi relatif yang konsisten di dalam satu folder proyek."
      }
    ]
  }
];

function buatMenuBab() {
  const wadahBab = document.getElementById("daftarBab");
  if (!wadahBab) return;

  let html = "";
  dataBab.forEach((itemBab, indexBab) => {
    const nomorRomawi = ["I", "II", "III", "IV", "V", "VI", "VII"][indexBab] || (indexBab + 1);
    html += `<div class="chapter" onclick="bukaBab(${indexBab})">Bab ${nomorRomawi}</div>`;
    itemBab.sub.forEach((itemSub, indexSub) => {
      html += `<div class="subchapter" onclick="bukaSubbab(${indexBab}, ${indexSub})">${itemSub.judul}</div>`;
    });
  });

  wadahBab.innerHTML = html;
}

function toggleMateri() {
  const menu = document.getElementById("daftarBab");
  if (!menu) return;

  if (menu.style.display === "none") {
    menu.style.display = "block";
  } else {
    menu.style.display = "none";
  }
}

function bukaBab(index) {
  const app = document.getElementById("app");
  if (!app) return;

  const bab = dataBab[index];
  let daftarKartu = "";

  bab.sub.forEach((itemSub, subIndex) => {
    daftarKartu += `
      <div class="card">
        <div class="card-title">${itemSub.judul}</div>
        <p class="materi-text">${itemSub.materi}</p>
        <button class="btn" onclick="bukaSubbab(${index}, ${subIndex})">Pelajari Materi</button>
      </div>
    `;
  });

  app.innerHTML = `
    <div class="content-label">CONTENT AREA</div>
    <h2>${bab.bab.toUpperCase()}</h2>
    <h3>Daftar Subbab</h3>
    <hr>
    ${daftarKartu}
  `;
}

function bukaSubbab(indexBab, indexSub) {
  const app = document.getElementById("app");
  if (!app) return;

  const bab = dataBab[indexBab];
  const itemSub = bab.sub[indexSub];
  const sub = itemSub.judul;
  const penjelasan = itemSub.materi;
  const script = itemSub.script;
  const hasil = itemSub.hasil;

  app.innerHTML = `
    <div class="content-label">CONTENT AREA</div>
    <h2>${bab.bab.toUpperCase()}</h2>
    <h3>${sub}</h3>
    <hr>
    <div class="materi-title">Penjelasan Materi</div>
    <div class="materi-text">${penjelasan}</div>
    <div class="card">
      <div class="card-title">Contoh Script</div>
      <p class="materi-text">Contoh penerapan struktur pada halaman web:</p>
      <pre>${escapeHTML(script)}</pre>
    </div>
    <div class="card">
      <div class="card-title">Hasil Program</div>
      <div class="hasil">${escapeHTML(hasil)}</div>
    </div>
  `;
}

function bukaVideo() {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    <div class="content-label">CONTENT AREA</div>
    <h2>VIDEO PEMBELAJARAN</h2>
    <h3>Belajar Cepat Pemrograman Web 1 — 05TPLP025 Kelompok 14</h3>
    <hr>
    <div class="card">
      <div class="card-title">Panduan Video Praktikum</div>
      <div class="materi-text">
        Video praktikum mencakup pengenalan VS Code &amp; Live Server, struktur HTML5, layout responsif Bootstrap 5 &amp; Tailwind CSS, manipulasi DOM &amp; event JavaScript, validasi form, serta proyek mini tiga halaman.
      </div>
      <video controls style="width:100%; max-height:380px; border-radius:8px; background:#08101c;">
        <source src="video_tugas19_kel14.mp4" type="video/mp4">
        Browser Anda tidak mendukung pemutar video HTML5.
      </video>
      <p class="materi-text" style="margin-top:10px; font-size:15px;">
        Catatan: Letakkan berkas video <code>video_tugas19_kel14.mp4</code> di folder yang sama untuk memutar video lokal secara langsung.
      </p>
    </div>
  `;
}

function bukaDownload() {
  const app = document.getElementById("app");
  if (!app) return;

  app.innerHTML = `
    <div class="content-label">CONTENT AREA</div>
    <h2>DOWNLOAD MATERI &amp; KODE</h2>
    <h3>05TPLP025 — Kelompok 14</h3>
    <hr>
    <div class="card">
      <div class="card-title">Download Makalah UTS (.docx)</div>
      <div class="materi-text">
        Unduh dokumen lengkap Makalah UTS Pemrograman Web 1 Kelompok 14 (05TPLP025) dalam format Microsoft Word.
      </div>
      <a href="UTS_05TPLP025_KELOMPOK_14_2.docx" download="UTS_05TPLP025_KELOMPOK_14_2.docx" class="btn" style="display:inline-block; text-decoration:none;">
        Download Makalah (.docx)
      </a>
    </div>
    <div class="card">
      <div class="card-title">Daftar Berkas Proyek Tugas19</div>
      <div class="materi-text">
        • Tugas19_RadityaZuhdiFernanda.html<br>
        • Tugas19A_RadityaZuhdiFernanda.html<br>
        • Tugas19B_RadityaZuhdiFernanda.html<br>
        • Tugas19_RadityaZuhdiFernanda.css<br>
        • Tugas19_RadityaZuhdiFernanda.js<br>
        • logok14.jpg<br>
        • UTS_05TPLP025_KELOMPOK_14_2.docx
      </div>
    </div>
  `;
}

function unduhRingkasanMateri() {
  let isi = "BELAJAR CEPAT PEMROGRAMAN WEB 1: HTML5, FRAMEWORK CSS MODERN, DAN JAVASCRIPT DINAMIS\n";
  isi += "Kelas: 05TPLP025 | Kelompok 14 - Universitas Pamulang\n";
  isi += "Penyusun: Raditya Zuhdi Fernanda (241011401330), Muhammad Sidrotul (241011403279), Ryan Maulana Prasetya (241011400977)\n";
  isi += "================================================================================\n\n";

  dataBab.forEach((b) => {
    isi += `${b.bab.toUpperCase()}\n----------------------------------------\n`;
    b.sub.forEach((s) => {
      isi += `${s.judul}\n${s.materi}\n\n`;
    });
  });

  const blob = new Blob([isi], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const tautan = document.createElement("a");
  tautan.href = url;
  tautan.download = "Ringkasan_Tugas19_05TPLP025_Kelompok14.txt";
  document.body.appendChild(tautan);
  tautan.click();
  document.body.removeChild(tautan);
  URL.revokeObjectURL(url);
}

function escapeHTML(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function simpanProfile(event) {
  event.preventDefault();
  const data = {
    nama: document.getElementById("nama").value,
    nim: document.getElementById("nim").value,
    kelas: document.getElementById("kelas").value,
    prodi: document.getElementById("prodi").value
  };
  localStorage.setItem("profile_tugas19_kel14", JSON.stringify(data));
  alert("Profile berhasil disimpan!");
}

document.addEventListener("DOMContentLoaded", () => {
  buatMenuBab();
});