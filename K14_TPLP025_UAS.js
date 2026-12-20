/* ==========================================================================
   Identitas File : K14_TPLP025_UAS.js
   Penyusun      : Raditya Zuhdi Fernanda (241011401330)
                   Muhammad Sidrotul Muntaha (241011403279)
                   Ryan Maulana prasetya (241011400977)
   Kelas / Kel.  : 05TPLP025 / Kelompok 14 - Universitas Pamulang
   Deskripsi     : Skrip eksternal MPA UAS (Kode & Materi Makalah Kelompok 14)
   ========================================================================== */

const KODE_MAKALAH = {
  websitePertama: `<!DOCTYPE html>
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

  profilSederhana: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Profil Pribadi Mahasiswa</title>
</head>
<body>
  <!-- Header & Navigasi Halaman -->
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

  <!-- Konten Utama (Main Content) -->
  <main>
    <!-- Bagian Profil Utama -->
    <section id="profil">
      <h2>Tentang Saya</h2>
      <img src="fotoradit.jpg" alt="Foto Profil Pengguna" width="150" height="150">
      <p>Halo, saya adalah seorang mahasiswa Teknik Informatika yang sedang mempelajari dasar-dasar pemrograman web menggunakan HTML5.</p>
    </section>

    <!-- Bagian Pendidikan dan Keahlian -->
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

    <!-- Bagian Kontak -->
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

  <!-- Kaki Halaman (Footer) -->
  <footer>
    <p>&copy; 2026 Praktikum Pemrograman Web Dasar. Hak Cipta Dilindungi.</p>
  </footer>
</body>
</html>`,

  bootstrapLayanan: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Layanan Responsif - Bootstrap 5</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
  <!-- Navbar: menu otomatis menjadi tombol hamburger di layar kecil -->
  <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#beranda">WebKita</a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse"
              data-bs-target="#menuUtama" aria-controls="menuUtama"
              aria-expanded="false" aria-label="Buka menu">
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
  <!-- Hero -->
  <header id="beranda" class="bg-light py-5">
    <div class="container text-center">
      <h1 class="display-5 fw-bold">Jasa Pembuatan Website Cepat dan Responsif</h1>
      <p class="lead mb-4">Tampil rapi di ponsel, tablet, maupun komputer.</p>
      <a href="#layanan" class="btn btn-primary btn-lg">Lihat Layanan</a>
    </div>
  </header>
  <main class="container my-5">
    <!-- Grid: 1 kolom (ponsel), 2 kolom (tablet), 3 kolom (desktop) -->
    <section id="layanan" class="mb-5">
      <h2 class="text-center mb-4">Layanan Kami</h2>
      <div class="row g-4">
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h3 class="card-title h5">Website Profil</h3>
              <p class="card-text">Halaman profil perusahaan atau organisasi dengan tampilan profesional.</p>
              <button type="button" class="btn btn-outline-primary btn-sm"
                      data-bs-toggle="modal" data-bs-target="#modalDetail">Lihat Detail</button>
            </div>
            <div class="card-footer bg-white border-0">
              <span class="badge text-bg-primary">Paket Dasar</span>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h3 class="card-title h5">Landing Page</h3>
              <p class="card-text">Satu halaman yang fokus mengarahkan pengunjung untuk menghubungi Anda.</p>
            </div>
            <div class="card-footer bg-white border-0">
              <span class="badge text-bg-success">Paket Bisnis</span>
            </div>
          </div>
        </div>
        <div class="col-12 col-md-6 col-lg-4">
          <div class="card h-100 shadow-sm">
            <div class="card-body">
              <h3 class="card-title h5">Toko Online</h3>
              <p class="card-text">Katalog produk dan alur pemesanan sederhana untuk usaha kecil.</p>
            </div>
            <div class="card-footer bg-white border-0">
              <span class="badge text-bg-warning">Paket Toko</span>
            </div>
          </div>
        </div>
      </div>
    </section>
    <!-- Form kontak -->
    <section id="kontak">
      <h2 class="text-center mb-4">Hubungi Kami</h2>
      <div class="row">
        <div class="col-12 col-md-8 col-lg-6 mx-auto">
          <form>
            <div class="mb-3">
              <label for="nama" class="form-label">Nama</label>
              <input type="text" class="form-control" id="nama" placeholder="Nama lengkap" required>
            </div>
            <div class="mb-3">
              <label for="email" class="form-label">Email</label>
              <input type="email" class="form-control" id="email" placeholder="nama@contoh.com" required>
            </div>
            <div class="mb-3">
              <label for="pesan" class="form-label">Pesan</label>
              <textarea class="form-control" id="pesan" rows="3"></textarea>
            </div>
            <button type="submit" class="btn btn-primary w-100">Kirim Pesan</button>
          </form>
        </div>
      </div>
    </section>
  </main>
  <footer class="bg-dark text-white text-center py-3">
    <small>&copy; 2026 WebKita - Praktikum Pemrograman Web 1</small>
  </footer>
  <!-- Modal -->
  <div class="modal fade" id="modalDetail" tabindex="-1" aria-labelledby="judulModal" aria-hidden="true">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-header">
          <h2 class="modal-title fs-5" id="judulModal">Detail Website Profil</h2>
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Tutup"></button>
        </div>
        <div class="modal-body">Termasuk beranda, tentang kami, daftar layanan, dan halaman kontak.</div>
        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Tutup</button>
        </div>
      </div>
    </div>
  </div>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>`,

  tailwindLayanan: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Layanan Responsif - Tailwind CSS</title>
  <!-- Play CDN: cocok untuk belajar. Untuk produksi gunakan proses build. -->
  <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
</head>
<body class="bg-slate-50 text-slate-800">
  <nav class="bg-indigo-600 text-white">
    <div class="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
      <a href="#beranda" class="text-xl font-bold">WebKita</a>
      <ul class="flex gap-4 text-sm">
        <li><a href="#beranda" class="hover:underline">Beranda</a></li>
        <li><a href="#layanan" class="hover:underline">Layanan</a></li>
        <li><a href="#kontak" class="hover:underline">Kontak</a></li>
      </ul>
    </div>
  </nav>
  <header id="beranda" class="bg-white px-4 py-12 text-center">
    <h1 class="text-3xl font-bold md:text-5xl">Jasa Pembuatan Website Cepat dan Responsif</h1>
    <p class="mx-auto mt-4 max-w-xl text-lg text-slate-600">Tampil rapi di ponsel, tablet, maupun komputer.</p>
    <a href="#layanan"
       class="mt-6 inline-block rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700">
      Lihat Layanan
    </a>
  </header>
  <main class="mx-auto max-w-5xl px-4 py-10">
    <section id="layanan">
      <h2 class="mb-6 text-center text-2xl font-bold">Layanan Kami</h2>
      <!-- 1 kolom di ponsel, 2 kolom mulai md, 3 kolom mulai lg -->
      <div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
          <h3 class="text-lg font-semibold">Website Profil</h3>
          <p class="mt-2 text-slate-600">Halaman profil perusahaan atau organisasi dengan tampilan profesional.</p>
          <span class="mt-4 inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-medium text-indigo-700">Paket Dasar</span>
        </article>
        <article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
          <h3 class="text-lg font-semibold">Landing Page</h3>
          <p class="mt-2 text-slate-600">Satu halaman yang fokus mengarahkan pengunjung untuk menghubungi Anda.</p>
          <span class="mt-4 inline-block rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-700">Paket Bisnis</span>
        </article>
        <article class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
          <h3 class="text-lg font-semibold">Toko Online</h3>
          <p class="mt-2 text-slate-600">Katalog produk dan alur pemesanan sederhana untuk usaha kecil.</p>
          <span class="mt-4 inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-700">Paket Toko</span>
        </article>
      </div>
    </section>
    <section id="kontak" class="mt-12">
      <h2 class="mb-6 text-center text-2xl font-bold">Hubungi Kami</h2>
      <form class="mx-auto max-w-md space-y-4">
        <div>
          <label for="nama" class="mb-1 block text-sm font-medium">Nama</label>
          <input id="nama" type="text" required
                 class="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200">
        </div>
        <div>
          <label for="email" class="mb-1 block text-sm font-medium">Email</label>
          <input id="email" type="email" required
                 class="w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-200">
        </div>
        <button type="submit" class="w-full rounded-lg bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-700">
          Kirim Pesan
        </button>
      </form>
    </section>
  </main>
  <footer class="bg-slate-900 py-4 text-center text-sm text-white">
    &copy; 2026 WebKita - Praktikum Pemrograman Web 1
  </footer>
</body>
</html>`,

  kontrolJS: `const nilai = 78;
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

  fungsiES6: `const kuadrat = (n) => n * n;
const angka = [1, 2, 3, 4, 5];
const genap = angka.filter(n => n % 2 === 0);   // [2, 4]
const hasil = angka.map(kuadrat);               // [1, 4, 9, 16, 25]
const mahasiswa = { nama: "Budi", kelas: "05TPLP025" };
const { nama, kelas } = mahasiswa;
console.log(\`\${nama} berada di kelas \${kelas}\`);`,

  domDasar: `const judul = document.querySelector("h1");
judul.textContent = "Judul Baru";
judul.classList.add("aktif");
const item = document.createElement("li");
item.textContent = "Item baru";
document.querySelector("ul").append(item);`,

  eventDasar: `const tombol = document.querySelector("#tombol");
tombol.addEventListener("click", (event) => {
  console.log("Tombol diklik", event.target);
});
const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();   // cegah halaman dimuat ulang
  console.log("Form diproses lewat JavaScript");
});`,

  latihanDasarJS: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Dasar JavaScript</title>
  <style>
    body { font-family: Arial, sans-serif; max-width: 720px; margin: 24px auto; padding: 0 16px; }
    pre  { background: #0f172a; color: #e2e8f0; padding: 16px; border-radius: 8px; line-height: 1.5; white-space: pre-wrap; }
  </style>
</head>
<body>
  <h1>Latihan Dasar JavaScript</h1>
  <pre id="hasil" aria-live="polite"></pre>
  <script>
    const hasil = document.getElementById("hasil");
    function tulis(teks) { hasil.textContent += teks + "\\n"; }
    // 1. Variabel, tipe data, dan operator
    const nama = "Budi";
    let nilai = 85;
    const lulus = nilai >= 70;
    tulis("== Variabel dan Operator ==");
    tulis(\`Nama: \${nama} (\${typeof nama}), nilai: \${nilai} (\${typeof nilai}), lulus: \${lulus} (\${typeof lulus})\`);
    tulis(\`12 % 5 = \${12 % 5}, 2 ** 3 = \${2 ** 3}\`);
    tulis(\`5 == "5" -> \${5 == "5"}, 5 === "5" -> \${5 === "5"}\`);
    // 2. Kondisi
    function tentukanGrade(n) {
      if (n >= 85) return "A";
      else if (n >= 70) return "B";
      else if (n >= 55) return "C";
      return "D";
    }
    tulis("\\n== Kondisi ==");
    tulis(\`Nilai \${nilai} mendapat grade \${tentukanGrade(nilai)}\`);
    // 3. Perulangan
    tulis("\\n== Perulangan ==");
    for (let i = 1; i <= 5; i++) {
      tulis(\`\${i} x 3 = \${i * 3}\`);
    }
    const buah = ["apel", "jeruk", "mangga"];
    for (const b of buah) {
      tulis("Buah: " + b);
    }
    // 4. Fungsi panah dan method array (ES6+)
    const nilaiKelas = [90, 75, 60, 85, 45];
    const yangLulus = nilaiKelas.filter(n => n >= 70);
    const rataRata = nilaiKelas.reduce((total, n) => total + n, 0) / nilaiKelas.length;
    const semuaGrade = nilaiKelas.map(tentukanGrade);
    tulis("\\n== Array dan Arrow Function ==");
    tulis("Nilai kelas : " + nilaiKelas.join(", "));
    tulis("Yang lulus   : " + yangLulus.join(", "));
    tulis("Rata-rata    : " + rataRata);
    tulis("Grade        : " + semuaGrade.join(" "));
    // 5. Destructuring dan spread
    const mahasiswa = { nama: "Budi", kelas: "05TPLP025", semester: 5 };
    const { kelas, semester } = mahasiswa;
    const mahasiswaBaru = { ...mahasiswa, semester: 6 };
    tulis("\\n== Destructuring dan Spread ==");
    tulis(\`Kelas \${kelas}, semester \${semester} -> semester baru \${mahasiswaBaru.semester}\`);
  </script>
</body>
</html>`,

  todoInteraktif: `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Daftar Tugas Interaktif</title>
  <style>
    body { margin: 0; padding: 24px; font-family: Arial, sans-serif; background: #f1f5f9; color: #0f172a; }
    body.gelap { background: #0f172a; color: #e2e8f0; }
    main { max-width: 520px; margin: 24px auto; padding: 24px; background: #fff; border-radius: 16px;
           box-shadow: 0 10px 30px rgba(15, 23, 42, .12); }
    body.gelap main { background: #1e293b; }
    header { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
    h1 { font-size: 22px; margin: 0; }
    form { display: flex; gap: 8px; margin: 20px 0 12px; }
    label { position: absolute; left: -9999px; }
    input[type="text"] { flex: 1; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 16px; }
    button { padding: 10px 14px; border: 0; border-radius: 8px; background: #4f46e5; color: #fff;
             font-size: 14px; cursor: pointer; }
    button:hover { background: #4338ca; }
    .filter { display: flex; gap: 6px; margin-bottom: 12px; }
    .filter button { background: #e2e8f0; color: #0f172a; }
    .filter button[aria-pressed="true"] { background: #4f46e5; color: #fff; }
    ul { list-style: none; padding: 0; margin: 0; }
    li { display: flex; align-items: center; gap: 10px; padding: 10px 0; border-bottom: 1px solid #e2e8f0; }
    li span { flex: 1; }
    li.selesai span { text-decoration: line-through; color: #94a3b8; }
    li .hapus { background: #dc2626; padding: 6px 10px; }
    #info { margin: 14px 0 0; font-size: 14px; color: #64748b; }
    body.gelap li { border-color: #334155; }
    body.gelap #info { color: #94a3b8; }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>Daftar Tugas</h1>
      <button type="button" id="tombolTema" aria-pressed="false">Mode Gelap</button>
    </header>
    <form id="formTugas">
      <label for="inputTugas">Tugas baru</label>
      <input type="text" id="inputTugas" placeholder="Tulis tugas..." autocomplete="off" required>
      <button type="submit">Tambah</button>
    </form>
    <div class="filter" role="group" aria-label="Filter tugas">
      <button type="button" data-filter="semua" aria-pressed="true">Semua</button>
      <button type="button" data-filter="aktif" aria-pressed="false">Aktif</button>
      <button type="button" data-filter="selesai" aria-pressed="false">Selesai</button>
    </div>
    <ul id="daftar"></ul>
    <p id="info" aria-live="polite"></p>
  </main>
  <script>
    // 1. State: seluruh data disimpan dalam array objek
    let tugas = [];
    let filterAktif = "semua";
    const KUNCI = "tugas-praktikum";
    // 2. Ambil elemen DOM
    const formTugas = document.getElementById("formTugas");
    const inputTugas = document.getElementById("inputTugas");
    const daftar = document.getElementById("daftar");
    const info = document.getElementById("info");
    const tombolTema = document.getElementById("tombolTema");
    // 3. Penyimpanan lokal (dibungkus try/catch agar aman)
    function simpan() {
      try { localStorage.setItem(KUNCI, JSON.stringify(tugas)); } catch (e) { /* abaikan */ }
    }
    function muat() {
      try { tugas = JSON.parse(localStorage.getItem(KUNCI)) || []; } catch (e) { tugas = []; }
    }
    // 4. Render: bangun ulang daftar dari state
    function render() {
      daftar.textContent = "";
      const tampil = tugas.filter(t =>
        filterAktif === "semua" ? true : filterAktif === "aktif" ? !t.selesai : t.selesai
      );
      for (const t of tampil) {
        const li = document.createElement("li");
        li.dataset.id = t.id;
        if (t.selesai) li.classList.add("selesai");
        const cek = document.createElement("input");
        cek.type = "checkbox";
        cek.checked = t.selesai;
        cek.setAttribute("aria-label", "Tandai selesai: " + t.teks);
        const teks = document.createElement("span");
        teks.textContent = t.teks;          // textContent lebih aman dari innerHTML
        const hapus = document.createElement("button");
        hapus.type = "button";
        hapus.className = "hapus";
        hapus.textContent = "Hapus";
        li.append(cek, teks, hapus);
        daftar.appendChild(li);
      }
      const sisa = tugas.filter(t => !t.selesai).length;
      info.textContent = \`\${sisa} tugas belum selesai dari \${tugas.length} tugas.\`;
    }
    // 5. Event: kirim form
    formTugas.addEventListener("submit", (event) => {
      event.preventDefault();
      const teks = inputTugas.value.trim();
      if (teks === "") return;
      tugas.push({ id: Date.now(), teks, selesai: false });
      inputTugas.value = "";
      simpan();
      render();
    });
    // 6. Event delegation: satu listener untuk semua item
    daftar.addEventListener("click", (event) => {
      const li = event.target.closest("li");
      if (!li) return;
      const id = Number(li.dataset.id);
      if (event.target.matches('input[type="checkbox"]')) {
        const t = tugas.find(item => item.id === id);
        t.selesai = event.target.checked;
      } else if (event.target.matches(".hapus")) {
        tugas = tugas.filter(item => item.id !== id);
      } else {
        return;
      }
      simpan();
      render();
    });
    // 7. Event: filter
    document.querySelector(".filter").addEventListener("click", (event) => {
      const tombol = event.target.closest("button[data-filter]");
      if (!tombol) return;
      filterAktif = tombol.dataset.filter;
      document.querySelectorAll(".filter button").forEach(b =>
        b.setAttribute("aria-pressed", String(b === tombol))
      );
      render();
    });
    // 8. Event: mode gelap
    tombolTema.addEventListener("click", () => {
      const gelap = document.body.classList.toggle("gelap");
      tombolTema.setAttribute("aria-pressed", String(gelap));
      tombolTema.textContent = gelap ? "Mode Terang" : "Mode Gelap";
    });
    muat();
    render();
  </script>
</body>
</html>`,

  bab5Html: `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Formulir Konsultasi</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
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
  <script src="app.js"></script>
</body>
</html>`,

  bab5Js: `const form = document.querySelector("#formKonsultasi");
const hasil = document.querySelector("#pesanHasil");
 
form.addEventListener("submit", function(event) {
  event.preventDefault();
  if (form.checkValidity()) {
    hasil.textContent = "Formulir berhasil diperiksa.";
  } else {
    form.reportValidity();
  }
});`,

  bab5Css: `body {
  font-family: Arial, sans-serif;
  background: #f2f5f9;
  padding: 24px;
}
.kotak {
  max-width: 480px;
  margin: 30px auto;
  padding: 24px;
  background: white;
  border-radius: 10px;
}
label { display: block; margin: 16px 0; }
input, textarea {
  display: block;
  box-sizing: border-box;
  width: 100%;
  margin-top: 6px;
  padding: 10px;
}
button { padding: 10px 18px; }`,

  bab6Html: `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Layanan Digital</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav class="navbar navbar-dark bg-dark">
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
  </main>
  <script src="app.js"></script>
</body>
</html>`,

  bab6Js: `const tombol = document.querySelector("#tombolJawaban");
const jawaban = document.querySelector("#jawaban");
 
tombol.addEventListener("click", function() {
  jawaban.hidden = !jawaban.hidden;
  tombol.setAttribute("aria-expanded", String(!jawaban.hidden));
});`,

  bab6Css: `body { font-family: Arial, sans-serif; }
header { background: #f1f6ff; }
.layanan {
  padding: 24px;
  border: 1px solid #ddd;
  border-radius: 8px;
}`,

  bab7IndexHtml: `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Profil Usaha</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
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
    <p><a href="blog.html">Baca artikel</a> · <a href="portofolio.html">Lihat karya</a></p>
  </main>
  <footer>Contoh proyek mini Bab VII</footer>
</body>
</html>`,

  bab7BlogHtml: `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Blog UsahaKita</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Blog UsahaKita</h1>
    <nav>
      <a href="index.html">Beranda</a>
      <a href="blog.html">Blog</a>
      <a href="portofolio.html">Portofolio</a>
    </nav>
  </header>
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
  <footer><a href="index.html">Kembali ke beranda</a></footer>
</body>
</html>`,

  bab7PortofolioHtml: `<!doctype html>
<html lang="id">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Portofolio UsahaKita</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>Portofolio UsahaKita</h1>
    <nav>
      <a href="index.html">Beranda</a>
      <a href="blog.html">Blog</a>
      <a href="portofolio.html">Portofolio</a>
    </nav>
  </header>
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
  <footer><a href="index.html">Kembali ke beranda</a></footer>
</body>
</html>`,

  bab7Css: `body {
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
article { margin: 16px 0; padding: 16px; border: 1px solid #ddd; }`
};

const dataBab = [
  {
    bab: "Bab I Pengenalan Pemrograman Web",
    sub: [
      {
        judul: "1.1 Apa Itu Pemrograman Web?",
        materi: "Pemrograman web adalah proses merancang dan membangun situs web menggunakan bahasa inti di mana HTML membentuk struktur dasar konten dan CSS mengatur visualnya agar fungsional serta menarik bagi pengguna (Ghofur et al., 2024).",
        script: KODE_MAKALAH.websitePertama,
        hasil: "Tampilan halaman web menampilkan judul 'Praktikum Pemrograman Web' dan paragraf 'Halo, ini adalah website pertama saya yang dijalankan menggunakan Visual Studio Code dan Live Server.'"
      },
      {
        judul: "1.2 Perbedaan Website Statis dan Dinamis",
        materi: "Website statis memiliki konten tetap yang pembaruannya dilakukan langsung dengan mengedit kode sumber secara manual, sedangkan website dinamis memungkinkan konten diperbarui secara cepat dan berkala melalui sistem terintegrasi dan basis data tanpa mengubah kode program (Sinatrya et al., 2024).",
        script: KODE_MAKALAH.websitePertama,
        hasil: "Halaman statis menampilkan isi tetap sesuai berkas HTML yang dijalankan melalui Live Server (127.0.0.1:5500/index.html)."
      },
      {
        judul: "1.3 Komponen Utama Web: HTML, CSS, JavaScript",
        materi: "Pengembangan antarmuka web menggabungkan HTML sebagai kerangka struktur konten, CSS sebagai pengatur gaya visual dan tata letak, serta JavaScript sebagai bahasa sisi klien yang menghadirkan logika dan interaktivitas tanpa memuat ulang seluruh halaman (Ghofur et al., 2024; Widjaja et al., 2024).",
        script: KODE_MAKALAH.websitePertama,
        hasil: "Struktur HTML pada index.html dirender oleh peramban menampilkan judul dan paragraf pembuka."
      },
      {
        judul: "1.4 Tools dan Lingkungan Pembangunan (VS Code, Browser, Live Server)",
        materi: "Lingkungan pengembangan web memanfaatkan Visual Studio Code dengan auto-completion dan debugging, peramban web dengan Developer Tools untuk inspeksi dan pemantauan real-time, serta ekstensi Live Server yang menjalankan server lokal dan auto-reload setiap kali berkas disimpan (Ghofur et al., 2024).",
        script: KODE_MAKALAH.websitePertama,
        hasil: "Editor VS Code menampilkan kode index.html dengan tombol Run di kanan atas dan Go Live di pojok kanan bawah hingga terbuka di browser."
      },
      {
        judul: "1.5 Praktikum Menjalankan Website Pertama",
        materi: "Praktikum menjalankan website pertama dilakukan dengan menyiapkan VS Code dan browser, memasang ekstensi Live Server, membuat berkas index.html berisi struktur dasar HTML5, lalu menjalankan Go Live atau tombol Run untuk melihat hasilnya secara langsung di browser (Ghofur et al., 2024).",
        script: KODE_MAKALAH.websitePertama,
        hasil: "Browser (127.0.0.1:5500/index.html#pendidikan) menampilkan heading 'Praktikum Pemrograman Web' dan paragraf 'Halo, ini adalah website pertama saya yang dijalankan menggunakan Visual Studio Code dan Live Server.'"
      }
    ]
  },
  {
    bab: "Bab II HTML5 DAN STRUKTUR DASAR WEB",
    sub: [
      {
        judul: "2.1 Pengenalan HTML5",
        materi: "HTML5 merupakan standar markah modern untuk menyusun dan menampilkan konten web dengan dukungan multimedia natif, struktur semantik yang lebih jelas, serta performa optimal di peramban sebelum dipadukan dengan CSS dan JavaScript (Widjaja et al., 2024).",
        script: KODE_MAKALAH.profilSederhana,
        hasil: "Peramban merender dokumen HTML5 'Profil Pribadi Mahasiswa' dengan bagian header, navigasi, profil, riwayat & keahlian, formulir kontak, dan footer."
      },
      {
        judul: "2.2 Struktur Dokumen HTML",
        materi: "Dokumen HTML5 tersusun atas deklarasi <!DOCTYPE html>, elemen pembungkus <html>, bagian <head> untuk metadata seperti <title> dan charset, serta bagian <body> yang memuat seluruh elemen visual seperti header, main, dan footer (Widjaja et al., 2024).",
        script: KODE_MAKALAH.profilSederhana,
        hasil: "Dokumen memiliki struktur <!DOCTYPE html>, <html>, <head> berisi meta dan title, serta <body> berisi header, main, dan footer."
      },
      {
        judul: "2.3 Heading, Paragraph, dan Formating Teks",
        materi: "HTML5 mengatur hierarki judul memakai <h1> hingga <h6>, blok teks memakai <p>, serta penekanan visual maupun makna teks memakai <strong>, <em>, <mark>, <del>, dan <ins> agar informasi rapi dan mendukung SEO (Widjaja et al., 2024).",
        script: KODE_MAKALAH.profilSederhana,
        hasil: "Menampilkan heading <h1> 'Selamat Datang di Portofolio Saya', <h2>, <h3>, paragraf <p>, dan teks tebal <strong>Universitas Pamulang</strong>."
      },
      {
        judul: "2.4 Hyperlink dan Navigasi",
        materi: "Hyperlink dibuat menggunakan tag <a> dengan atribut href untuk berpindah antarhalaman atau bagian dokumen serta target=\"_blank\" untuk membuka tautan pada tab baru guna mendukung navigasi dan pengalaman pengguna (Widjaja et al., 2024).",
        script: KODE_MAKALAH.profilSederhana,
        hasil: "Daftar navigasi menampilkan tautan '#profil' (Profil Utama), '#pendidikan' (Pendidikan & Keahlian), dan '#kontak' (Kontak)."
      },
      {
        judul: "2.5 List, Table, dan Element Multimedia",
        materi: "Untuk data terstruktur dan media, HTML5 menyediakan daftar <ul> dan <ol> berisi <li>, tabel <table> dengan baris <tr>, header <th>, dan sel <td>, serta elemen <audio> dan <video> dengan atribut controls (Hakim et al., 2026).",
        script: KODE_MAKALAH.profilSederhana,
        hasil: "Menampilkan daftar <ul> untuk Pendidikan dan daftar bernomor <ol> (1–3) untuk Keahlian Teknis."
      },
      {
        judul: "2.6 Formulir (Form) HTML",
        materi: "Elemen <form> mengumpulkan data pengguna melalui <input> (text, password, email, submit), <textarea>, serta <select> dan <option> dengan metode pengiriman seperti GET atau POST sebelum diproses lebih lanjut (Ghofur et al., 2024).",
        script: KODE_MAKALAH.profilSederhana,
        hasil: "Menampilkan bagian Formulir Kontak dengan input 'Nama Lengkap:', textarea 'Pesan:', dan tombol 'Kirim Pesan'."
      },
      {
        judul: "2.7 Semantic HTML dan Aksesibilitas",
        materi: "Semantic HTML menggunakan tag bermakna seperti <header>, <nav>, <main>, <article>, <section>, dan <footer> agar struktur dokumen jelas bagi pengembang, pembaca layar (screen reader), dan mesin pencari SEO (Widjaja et al., 2024).",
        script: KODE_MAKALAH.profilSederhana,
        hasil: "Elemen semantik <header>, <nav>, <main>, <section>, dan <footer> tersusun jelas pada halaman profil."
      },
      {
        judul: "2.8 Praktikum: Membuat Halaman Profile Sederhana",
        materi: "Praktikum ini menyusun halaman profil pribadi mahasiswa berbasis HTML5 semantik yang memuat navigasi tautan internal, foto profil melalui <img>, bagian tentang saya, riwayat pendidikan dan keahlian teknis, formulir kontak, serta footer.",
        script: KODE_MAKALAH.profilSederhana,
        hasil: "Tampilan halaman profil menampilkan judul 'Selamat Datang di Portofolio Saya', tautan navigasi, foto profil 150x150, Tentang Saya, Riwayat & Keahlian, Formulir Kontak, dan footer."
      }
    ]
  },
  {
    bab: "Bab III FRAMEWORK CSS MODERN",
    sub: [
      {
        judul: "3.1 Pengenalan CSS Framework",
        materi: "CSS Framework menyediakan aturan gaya dan kelas tata letak siap pakai untuk mempercepat pengembangan front-end, menjaga konsistensi desain, serta memudahkan responsivitas meski memiliki pertimbangan ukuran berkas dan kurva belajar (Setiawan et al., 2026).",
        script: KODE_MAKALAH.bootstrapLayanan,
        hasil: "Halaman layanan WebKita tampil rapi menggunakan kelas siap pakai dari Bootstrap 5."
      },
      {
        judul: "3.2 Bootstrap 5: Grid System dan Komponen",
        materi: "Bootstrap 5 membagi tata letak menjadi 12 kolom mobile-first lewat .container, .row, dan .col-* (sm, md, lg, xl, xxl) serta menyediakan komponen Navbar, Card, Button, Badge, Form, dan Modal yang dapat diaktifkan lewat CDN (Santoso, 2025).",
        script: KODE_MAKALAH.bootstrapLayanan,
        hasil: "Tampilan kartu berada dalam grid responsif (col-12 col-md-6 col-lg-4) beserta navbar, badge, form, dan modal."
      },
      {
        judul: "3.3 Tailwind CSS: Utility-First CSS",
        materi: "Tailwind CSS memakai kelas utilitas kecil langsung pada atribut class HTML—seperti p-4, flex, md:grid-cols-2, dan hover:bg-indigo-700—untuk fleksibilitas desain dan efisiensi ukuran payload serta waktu render halaman.",
        script: KODE_MAKALAH.tailwindLayanan,
        hasil: "Menampilkan halaman WebKita berbasis kelas utilitas Tailwind CSS dengan grid responsif dan efek hover pada kartu."
      },
      {
        judul: "3.4 Perbandingan Framework CSS Populer",
        materi: "Bootstrap 5 unggul pada komponen jadi dan kurva belajar lebih landai untuk prototipe cepat, sedangkan Tailwind CSS unggul pada kustomisasi utilitas dan efisiensi ukuran berkas serta performa, di samping alternatif lain seperti Bulma, Foundation, dan Materialize (Putra et al., 2025).",
        script: KODE_MAKALAH.bootstrapLayanan + "\n\n" + KODE_MAKALAH.tailwindLayanan,
        hasil: "Kedua versi WebKita menampilkan tata letak yang setara (1 kolom ponsel, 2 kolom tablet, 3 kolom desktop) dengan pendekatan Bootstrap dan Tailwind."
      },
      {
        judul: "3.5 Praktikum: Membuat Layanan Responsif dengan Framework",
        materi: "Praktikum ini membangun halaman layanan jasa pembuatan website (navbar, hero, tiga kartu layanan, dan form kontak) menggunakan Bootstrap 5 dan Tailwind CSS via CDN, lalu menguji responsivitas pada lebar 375 px, 768 px, dan 1200 px di DevTools.",
        script: KODE_MAKALAH.bootstrapLayanan + "\n\n" + KODE_MAKALAH.tailwindLayanan,
        hasil: "Tampilan WebKita menampilkan navbar (tombol hamburger pada 375 px), hero 'Jasa Pembuatan Website Cepat dan Responsif', serta tiga kartu layanan ('Website Profil', 'Landing Page', 'Toko Online')."
      }
    ]
  },
  {
    bab: "Bab IV JAVASCRIPT DINAMIS",
    sub: [
      {
        judul: "4.1 Pengenalan JavaScript",
        materi: "JavaScript berjalan di sisi klien untuk memberi logika dan interaktivitas pada halaman web melalui penulisan inline, internal, atau eksternal dengan atribut defer agar skrip dijalankan setelah HTML diurai dan dapat dipantau lewat console.log() di DevTools.",
        script: KODE_MAKALAH.latihanDasarJS,
        hasil: "Halaman 'Latihan Dasar JavaScript' menampilkan keluaran program pada elemen <pre id=\"hasil\">."
      },
      {
        judul: "4.2 Variabel, Tipe Data, dan Operator",
        materi: "Variabel dideklarasikan menggunakan const atau let (menghindari var) dengan tipe dasar seperti String, Number, Boolean, Undefined, Null, Object, dan Array serta operator aritmatika, logika, dan perbandingan ketat ===.",
        script: KODE_MAKALAH.latihanDasarJS,
        hasil: "Bagian '== Variabel dan Operator ==' menampilkan Nama: Budi (string), nilai: 85 (number), lulus: true (boolean), 12 % 5 = 2, 2 ** 3 = 8, 5 == \"5\" -> true, dan 5 === \"5\" -> false."
      },
      {
        judul: "4.3 Struktur Kontrol: Kondisi dan Perulangan",
        materi: "Alur eksekusi JavaScript diatur melalui percabangan if/else if/else dan switch serta perulangan for, while, do...while, dan for...of lengkap dengan break dan continue.",
        script: KODE_MAKALAH.kontrolJS,
        hasil: "Menampilkan 'Grade B' serta keluaran perulangan ke-1, ke-2, dan ke-3."
      },
      {
        judul: "4.4 Fungsi Format, Scope, dan ES6+ Features",
        materi: "JavaScript mendukung fungsi biasa maupun arrow function, block scope pada let dan const, serta fitur ES6+ seperti template literal, destructuring, spread/rest, dan method array map, filter, serta reduce.",
        script: KODE_MAKALAH.fungsiES6,
        hasil: "Menghasilkan bilangan genap [2, 4], hasil kuadrat [1, 4, 9, 16, 25], serta teks 'Budi berada di kelas 05TPLP025'."
      },
      {
        judul: "4.5 DOM (Document Object Model)",
        materi: "DOM merepresentasikan dokumen HTML sebagai pohon node yang dapat dipilih dengan querySelector atau getElementById, diubah teksnya lewat textContent, diatur kelasnya lewat classList, serta ditambah atau dihapus lewat createElement, append, dan remove.",
        script: KODE_MAKALAH.domDasar,
        hasil: "Elemen <h1> diubah teksnya menjadi 'Judul Baru' dengan kelas 'aktif', dan elemen <li> 'Item baru' ditambahkan ke <ul>."
      },
      {
        judul: "4.6 Event Handling dan Interaksi Pengguna",
        materi: "Interaksi pengguna ditangani menggunakan addEventListener pada event seperti click, input, submit, dan keydown dengan event.preventDefault() dan event delegation pada elemen induk serta aksesibilitas tombol dan aria-live.",
        script: KODE_MAKALAH.eventDasar,
        hasil: "Klik pada tombol memicu log event.target dan submit form dicegah reload halamannya dengan event.preventDefault()."
      },
      {
        judul: "4.7 Praktikum: Membuat Interaksi Dinamis di Halaman Web",
        materi: "Praktikum ini melatih dasar JavaScript pada dasar.html dan membangun aplikasi daftar tugas interaktif pada todo.html dengan state array, render() memakai createElement dan textContent, filter, mode gelap, aria-live, serta penyimpanan localStorage.",
        script: KODE_MAKALAH.latihanDasarJS + "\n\n" + KODE_MAKALAH.todoInteraktif,
        hasil: "Tampilan menampilkan hasil Latihan Dasar JavaScript serta aplikasi 'Daftar Tugas' dengan input, filter (Semua, Aktif, Selesai), tombol Mode Gelap/Terang, dan status jumlah tugas tersisa."
      }
    ]
  },
  {
    bab: "Bab V MANIPULASI FORM DAN VALIDASI",
    sub: [
      {
        judul: "5.1 Menangani Input Form dalam JavaScript",
        materi: "JavaScript membaca nilai kontrol form seperti input, select, dan textarea melalui properti value dengan label terhubung for dan id, serta memakai event.preventDefault() pada submit sebelum validasi sisi klien dan sisi peladen (Almais, 2018).",
        script: KODE_MAKALAH.bab5Html + "\n\n" + KODE_MAKALAH.bab5Js,
        hasil: "Formulir Konsultasi menerima input Nama, Email, dan Pesan lalu memeriksanya saat dikirim."
      },
      {
        judul: "5.2 Validasi Form Sederhana",
        materi: "Validasi form memadukan atribut HTML seperti required, type, minlength, maxlength, dan pattern dengan aturan tambahan di JavaScript melalui pesan jelas yang tidak bergantung pada warna saja dan menjaga data sensitif tetap aman.",
        script: KODE_MAKALAH.bab5Html + "\n\n" + KODE_MAKALAH.bab5Js,
        hasil: "Atribut required, type=\"email\", minlength=\"2\", dan minlength=\"5\" memeriksa isian sebelum atau saat submit."
      },
      {
        judul: "5.3 Event Listener Pada Form",
        materi: "Event submit pada elemen <form> menangani pengiriman lewat klik maupun tombol Enter secara seragam dengan event.preventDefault(), validasi data, dan umpan balik yang akurat.",
        script: KODE_MAKALAH.bab5Js,
        hasil: "Listener submit pada #formKonsultasi memanggil event.preventDefault(), checkValidity(), atau reportValidity()."
      },
      {
        judul: "5.4 Praktikum: Form Registrasi Interaktif",
        materi: "Praktikum ini merancang form dengan label, input email/teks/textarea atau registrasi, pemeriksaan validitas di peramban, dan status aria-live=\"polite\" sebagai demonstrasi antarmuka tanpa penyimpanan server.",
        script: KODE_MAKALAH.bab5Html + "\n\n" + KODE_MAKALAH.bab5Js + "\n\n" + KODE_MAKALAH.bab5Css,
        hasil: "Tampilan menampilkan kartu formulir putih dengan kolom Nama, Email, Pesan, tombol Kirim, dan pesan status 'Formulir berhasil diperiksa.' saat validasi lolos (demonstrasi tanpa server)."
      },
      {
        judul: "5.5 Rencana Pengujian Formulir",
        materi: "Pengujian formulir menguji masukan kosong, spasi saja, email tidak valid, dan data valid serta navigasi label, Tab, Enter, fokus visual, layar sempit, kondisi tanpa JS, dan Console dengan catatan belum terhubung ke server (Surya et al., 2025).",
        script: KODE_MAKALAH.bab5Html + "\n\n" + KODE_MAKALAH.bab5Js,
        hasil: "Pengujian formulir memverifikasi validasi isian, aksesibilitas label/Tab/Enter, serta kejelasan status tanpa backend."
      },
      {
        judul: "5.6 Penanganan Submit dan Umpan Balik",
        materi: "Listener submit pada <form> memproses masukan setelah event.preventDefault(), mengarahkan fokus atau pesan saat tidak valid, serta memperbarui elemen aria-live=\"polite\" saat valid secara jujur sesuai kondisi tanpa server.",
        script: KODE_MAKALAH.bab5Js,
        hasil: "Elemen #pesanHasil dengan aria-live='polite' menampilkan 'Formulir berhasil diperiksa.' ketika valid."
      },
      {
        judul: "5.7 Atribut Validasi HTML dan Perannya",
        materi: "Atribut required, type=\"email\", minlength, maxlength, dan pattern menyaring kesalahan dasar sebelum atau bersama checkValidity() dan reportValidity() di JavaScript, sementara validasi akhir dan keamanan tetap dilakukan di sisi server.",
        script: KODE_MAKALAH.bab5Html,
        hasil: "Kolom Nama (required minlength=\"2\"), Email (type=\"email\" required), dan Pesan (required minlength=\"5\") divalidasi peramban."
      },
      {
        judul: "5.8 Alur Data pada Formulir Registrasi",
        materi: "Alur data formulir dimulai dari input pengguna dengan pasangan label for dan id, validasi HTML5, event submit di JavaScript dengan trim() dan pengecekan panjang/format, lalu umpan balik tanpa mengekspos data sensitif.",
        script: KODE_MAKALAH.bab5Html + "\n\n" + KODE_MAKALAH.bab5Js,
        hasil: "Data input diperiksa di peramban dan umpan balik ditampilkan pada #pesanHasil tanpa menyimpan data ke server."
      }
    ]
  },
  {
    bab: "Bab VI INTEGRASI HTML, CSS FRAMEWORK, DAN JAVASCRIPT",
    sub: [
      {
        judul: "6.1 Menggabungkan Struktur Styling dan Interaksi",
        materi: "Integrasi halaman web memisahkan struktur HTML, styling CSS/framework di <head>, dan logika JavaScript eksternal dengan defer agar kode rapi, mudah dirawat, dan tetap terbaca bila skrip gagal dimuat.",
        script: KODE_MAKALAH.bab6Html + "\n\n" + KODE_MAKALAH.bab6Css + "\n\n" + KODE_MAKALAH.bab6Js,
        hasil: "Halaman Layanan Digital menghubungkan Bootstrap CSS, style.css, dan app.js secara terpisah."
      },
      {
        judul: "6.2 Layout Dinamis dan Responsif",
        materi: "Layout responsif menyesuaikan susunan konten mulai dari layar ponsel memakai grid/flexbox, meta viewport, dan ukuran fleksibel agar tidak meluap serta tetap dapat diakses keyboard dan pembaca layar (De Postgrados et al., 2020).",
        script: KODE_MAKALAH.bab6Html + "\n\n" + KODE_MAKALAH.bab6Css,
        hasil: "Kartu layanan (Desain Website, Pembuatan Website, Pemeliharaan) tersusun dalam row g-3 dan col-md-4."
      },
      {
        judul: "6.3 Praktikum: Membuat Landing Page Interaktif",
        materi: "Praktikum ini menyusun landing page layanan dengan navbar, hero, tiga kartu layanan berbasis grid, dan tombol interaktif buka/tutup jawaban memakai aria-expanded sambil menjaga informasi utama tetap tersedia.",
        script: KODE_MAKALAH.bab6Html + "\n\n" + KODE_MAKALAH.bab6Js + "\n\n" + KODE_MAKALAH.bab6Css,
        hasil: "Tampilan landing page KaryaDigital menampilkan navbar, hero 'Layanan Digital untuk Usaha', tiga kartu layanan, serta tombol FAQ 'Apakah website bisa dibuka di ponsel?'."
      },
      {
        judul: "6.4 Debugging dan Optimasi Kode",
        materi: "Debugging dilakukan dengan mereplikasi masalah, memeriksa Console, Elements, dan Network di DevTools, membersihkan log sementara, serta mengoptimalkan ukuran aset dan manipulasi DOM tanpa mengurangi aksesibilitas.",
        script: KODE_MAKALAH.bab6Js,
        hasil: "Tombol #tombolJawaban mengubah properti hidden pada #jawaban dan memperbarui aria-expanded tanpa galat."
      },
      {
        judul: "6.5 Debugging dan Pemeriksaan Kualitas",
        materi: "Pemeriksaan kualitas memeriksa nama berkas, kapitalisasi, selector, status pemuatan aset di Network, urutan heading, alt gambar, kontras, dan responsivitas di berbagai ukuran layar sebelum penyerahan.",
        script: KODE_MAKALAH.bab6Html + "\n\n" + KODE_MAKALAH.bab6Css + "\n\n" + KODE_MAKALAH.bab6Js,
        hasil: "Seluruh berkas dan komponen interaktif pada landing page diperiksa pada berbagai ukuran layar dan panel DevTools."
      },
      {
        judul: "6.6 Interaksi JavaScript dan Aksesibilitas",
        materi: "Elemen <button> dengan aria-expanded dan properti hidden mendukung akses keyboard (Tab, Enter, Spasi) serta pembaca layar secara konsisten tanpa mengandalkan perubahan warna saja.",
        script: KODE_MAKALAH.bab6Js,
        hasil: "Saat tombol ditekan, jawaban.hidden dibalik dan tombol.setAttribute('aria-expanded', String(!jawaban.hidden)) diperbarui."
      },
      {
        judul: "6.7 Grid dan Perubahan Tampilan Responsif",
        materi: "Grid Bootstrap menyusun kontainer, baris, dan kolom responsif agar kartu sejajar di layar lebar dan menumpuk di layar kecil dengan breakpoint seperlunya serta tanpa luapan lebar tetap.",
        script: KODE_MAKALAH.bab6Html + "\n\n" + KODE_MAKALAH.bab6Css,
        hasil: "Kolom col-md-4 menyesuaikan susunan kartu layanan pada layar lebar maupun layar sempit."
      },
      {
        judul: "6.8 Susunan HTML dan Integrasi Bootstrap",
        materi: "Dokumen landing page menyatukan elemen semantik (<header>, <nav>, <main>, <section>, <footer>), stylesheet Bootstrap di <head>, gaya tambahan di style.css, dan interaksi di app.js.",
        script: KODE_MAKALAH.bab6Html + "\n\n" + KODE_MAKALAH.bab6Css + "\n\n" + KODE_MAKALAH.bab6Js,
        hasil: "Struktur HTML, Bootstrap 5.3.8, style.css, dan app.js berjalan bersama pada halaman Layanan Digital."
      }
    ]
  },
  {
    bab: "Bab VII PROYEK MINI",
    sub: [
      {
        judul: "7.1 Studi Kasus 1: Website Profile Perusahaan",
        materi: "Website profil perusahaan menyajikan identitas, layanan, keunggulan, dan kontak melalui struktur HTML semantik serta tata letak responsif dengan informasi dan tautan yang akurat.",
        script: KODE_MAKALAH.bab7IndexHtml + "\n\n" + KODE_MAKALAH.bab7Css,
        hasil: "Halaman index.html UsahaKita menampilkan header, navigasi (Beranda, Blog, Portofolio), 'Solusi Digital untuk Bisnis', daftar Layanan, dan footer."
      },
      {
        judul: "7.2 Studi Kasus 2: Blog Sederhana",
        materi: "Blog sederhana menampilkan daftar dan isi artikel menggunakan elemen <article>, heading berurutan, dan tautan yang jelas, baik dirender statis maupun dari data terstruktur.",
        script: KODE_MAKALAH.bab7BlogHtml + "\n\n" + KODE_MAKALAH.bab7Css,
        hasil: "Halaman blog.html menampilkan artikel 'Manfaat Website untuk Usaha' dan 'Menyiapkan Konten Website' di dalam tag <article>."
      },
      {
        judul: "7.3 Studi Kasus 3: Portofolio Online",
        materi: "Portofolio online menampilkan profil singkat, keterampilan, pilihan proyek beserta peran dan teknologi, serta kontak dengan tata letak cepat, kontras jelas, dan aksesibilitas perangkat bergerak.",
        script: KODE_MAKALAH.bab7PortofolioHtml + "\n\n" + KODE_MAKALAH.bab7Css,
        hasil: "Halaman portofolio.html menampilkan 'Website Kedai Kopi' dan 'Website Toko Bunga' di dalam tag <article>."
      },
      {
        judul: "7.4 Tips and Trik Praktis Mengembangkan Website Cepat",
        materi: "Pengembangan website cepat diawali dari tujuan, sketsa struktur, dan versi minimum yang diuji bertahap memakai Live Server dan DevTools dengan penamaan konsisten serta aset yang efisien.",
        script: KODE_MAKALAH.bab7IndexHtml + "\n\n" + KODE_MAKALAH.bab7BlogHtml + "\n\n" + KODE_MAKALAH.bab7PortofolioHtml + "\n\n" + KODE_MAKALAH.bab7Css,
        hasil: "Ketiga halaman memakai style.css bersama sehingga tampilan dan navigasi konsisten dengan kode yang ringkas."
      },
      {
        judul: "7.5 Portofolio Online dan Evaluasi Proyek",
        materi: "Evaluasi portofolio memeriksa kejelasan tujuan, penanda menu aktif, peran kontributor, teknologi, tampilan ponsel, fokus keyboard, teks alternatif, serta batas situs statis tanpa server.",
        script: KODE_MAKALAH.bab7PortofolioHtml + "\n\n" + KODE_MAKALAH.bab7Css,
        hasil: "Halaman portofolio.html menampilkan contoh karya dan tautan 'Kembali ke beranda' di footer."
      },
      {
        judul: "7.6 Pembuatan Blog Sederhana dengan HTML",
        materi: "Blog statis berbasis HTML menghubungkan halaman daftar dan artikel memakai <article> dan heading bertingkat serta navigasi kembali ke daftar tulisan dengan pemeriksaan gambar dan alt.",
        script: KODE_MAKALAH.bab7BlogHtml + "\n\n" + KODE_MAKALAH.bab7Css,
        hasil: "Halaman blog.html menampilkan daftar artikel dengan struktur <article> dan navigasi antarhalaman."
      },
      {
        judul: "7.7 Perencanaan Struktur Tiga Halaman Proyek Mini",
        materi: "Perencanaan tiga halaman proyek mini (index.html, blog.html, portofolio.html) menentukan tujuan, audiens, alur navigasi relatif, dan jalur stylesheet bersama sebelum melengkapi detail konten.",
        script: KODE_MAKALAH.bab7IndexHtml + "\n\n" + KODE_MAKALAH.bab7BlogHtml + "\n\n" + KODE_MAKALAH.bab7PortofolioHtml + "\n\n" + KODE_MAKALAH.bab7Css,
        hasil: "Tiga berkas HTML (index.html, blog.html, portofolio.html) terhubung melalui tautan navigasi dan style.css yang sama."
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

function bungkusOutputJS(judul, kodeJS) {
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    body { font-family: Arial, sans-serif; margin: 16px; background: #0f172a; color: #e2e8f0; }
    h3 { margin: 0 0 10px; font-size: 16px; color: #5eead4; }
    pre { margin: 0; padding: 14px; background: #1e293b; border-radius: 8px; border: 1px solid #334155; white-space: pre-wrap; line-height: 1.6; }
  </style>
</head>
<body>
  <h3>Output: ${escapeHTML(judul)}</h3>
  <pre id="out"></pre>
  <script>
    const out = document.getElementById("out");
    const origLog = console.log;
    console.log = (...args) => {
      out.textContent += args.map(a => typeof a === "object" ? JSON.stringify(a) : String(a)).join(" ") + "\\n";
      origLog.apply(console, args);
    };
    try {
      ${kodeJS}
    } catch (err) {
      out.textContent += "Error: " + err.message;
    }
  <\/script>
</body>
</html>`;
}

function gabungDokumen(html, css, js) {
  let doc = html;
  // Hapus link style.css / script app.js lokal agar tidak 404 di dalam iframe
  doc = doc.replace(/<link[^>]*href=["']style\.css["'][^>]*>/gi, "");
  doc = doc.replace(/<script[^>]*src=["']app\.js["'][^>]*><\/script>/gi, "");

  if (css) {
    const tagStyle = `<style>\n${css}\n</style>`;
    doc = /<\/head>/i.test(doc)
      ? doc.replace(/<\/head>/i, `${tagStyle}\n</head>`)
      : `${tagStyle}\n${doc}`;
  }
  if (js) {
    const tagScript = `<script>\n${js}\n<\/script>`;
    doc = /<\/body>/i.test(doc)
      ? doc.replace(/<\/body>/i, `${tagScript}\n</body>`)
      : `${doc}\n${tagScript}`;
  }
  return doc;
}

function siapkanSrcdocPreview(indexBab, indexSub, itemSub) {
  const key = `${indexBab}-${indexSub}`;

  // Pemetaan presisi agar HTML, CSS, dan JS selalu tergabung sesuai kode makalah
  const mapPreview = {
    // Bab III: Tailwind di 3.3, lainnya Bootstrap 5
    "2-2": KODE_MAKALAH.tailwindLayanan,

    // Bab IV: Jalankan JS murni dan tampilkan output console.log secara langsung
    "3-2": bungkusOutputJS(itemSub.judul, KODE_MAKALAH.kontrolJS),
    "3-3": bungkusOutputJS(itemSub.judul, KODE_MAKALAH.fungsiES6),
    "3-4": `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><style>body{font-family:Arial,sans-serif;margin:16px}.aktif{color:#2563eb;background:#dbeafe;padding:6px 10px;border-radius:6px;display:inline-block}</style></head><body><h1>Judul Awal</h1><ul><li>Item lama</li></ul><script>${KODE_MAKALAH.domDasar}<\/script></body></html>`,
    "3-5": `<!DOCTYPE html><html lang="id"><head><meta charset="UTF-8"><style>body{font-family:Arial,sans-serif;margin:16px}button{padding:8px 14px;background:#2563eb;color:#fff;border:0;border-radius:6px;cursor:pointer}pre{background:#0f172a;color:#e2e8f0;padding:10px;border-radius:6px;margin-top:12px}</style></head><body><button id="tombol" type="button">Klik Saya</button><form style="margin-top:12px"><input placeholder="Ketik lalu Enter..." style="padding:7px"><button type="submit">Kirim Form</button></form><pre id="log">Klik tombol atau kirim form untuk melihat event...</pre><script>const log=document.getElementById("log");const catat=(m)=>{log.textContent=m;};document.querySelector("#tombol").addEventListener("click",(e)=>catat("Tombol diklik: <"+e.target.tagName.toLowerCase()+" id=\\""+e.target.id+"\\">"));document.querySelector("form").addEventListener("submit",(e)=>{e.preventDefault();catat("Form diproses lewat JavaScript (tanpa reload)");});<\/script></body></html>`,
    "3-6": KODE_MAKALAH.todoInteraktif,

    // Bab V: Gabung index.html + style.css + app.js
    "4-0": gabungDokumen(KODE_MAKALAH.bab5Html, KODE_MAKALAH.bab5Css, KODE_MAKALAH.bab5Js),
    "4-1": gabungDokumen(KODE_MAKALAH.bab5Html, KODE_MAKALAH.bab5Css, KODE_MAKALAH.bab5Js),
    "4-2": gabungDokumen(KODE_MAKALAH.bab5Html, KODE_MAKALAH.bab5Css, KODE_MAKALAH.bab5Js),
    "4-3": gabungDokumen(KODE_MAKALAH.bab5Html, KODE_MAKALAH.bab5Css, KODE_MAKALAH.bab5Js),
    "4-4": gabungDokumen(KODE_MAKALAH.bab5Html, KODE_MAKALAH.bab5Css, KODE_MAKALAH.bab5Js),
    "4-5": gabungDokumen(KODE_MAKALAH.bab5Html, KODE_MAKALAH.bab5Css, KODE_MAKALAH.bab5Js),
    "4-6": gabungDokumen(KODE_MAKALAH.bab5Html, KODE_MAKALAH.bab5Css, KODE_MAKALAH.bab5Js),
    "4-7": gabungDokumen(KODE_MAKALAH.bab5Html, KODE_MAKALAH.bab5Css, KODE_MAKALAH.bab5Js),

    // Bab VI: Gabung index.html (Bootstrap 5.3.8) + style.css + app.js
    "5-0": gabungDokumen(KODE_MAKALAH.bab6Html, KODE_MAKALAH.bab6Css, KODE_MAKALAH.bab6Js),
    "5-1": gabungDokumen(KODE_MAKALAH.bab6Html, KODE_MAKALAH.bab6Css, KODE_MAKALAH.bab6Js),
    "5-2": gabungDokumen(KODE_MAKALAH.bab6Html, KODE_MAKALAH.bab6Css, KODE_MAKALAH.bab6Js),
    "5-3": gabungDokumen(KODE_MAKALAH.bab6Html, KODE_MAKALAH.bab6Css, KODE_MAKALAH.bab6Js),
    "5-4": gabungDokumen(KODE_MAKALAH.bab6Html, KODE_MAKALAH.bab6Css, KODE_MAKALAH.bab6Js),
    "5-5": gabungDokumen(KODE_MAKALAH.bab6Html, KODE_MAKALAH.bab6Css, KODE_MAKALAH.bab6Js),
    "5-6": gabungDokumen(KODE_MAKALAH.bab6Html, KODE_MAKALAH.bab6Css, KODE_MAKALAH.bab6Js),
    "5-7": gabungDokumen(KODE_MAKALAH.bab6Html, KODE_MAKALAH.bab6Css, KODE_MAKALAH.bab6Js),

    // Bab VII: Gabung masing-masing halaman dengan style.css UsahaKita
    "6-0": gabungDokumen(KODE_MAKALAH.bab7IndexHtml, KODE_MAKALAH.bab7Css, ""),
    "6-1": gabungDokumen(KODE_MAKALAH.bab7BlogHtml, KODE_MAKALAH.bab7Css, ""),
    "6-2": gabungDokumen(KODE_MAKALAH.bab7PortofolioHtml, KODE_MAKALAH.bab7Css, ""),
    "6-3": gabungDokumen(KODE_MAKALAH.bab7IndexHtml, KODE_MAKALAH.bab7Css, ""),
    "6-4": gabungDokumen(KODE_MAKALAH.bab7PortofolioHtml, KODE_MAKALAH.bab7Css, ""),
    "6-5": gabungDokumen(KODE_MAKALAH.bab7BlogHtml, KODE_MAKALAH.bab7Css, ""),
    "6-6": gabungDokumen(KODE_MAKALAH.bab7IndexHtml, KODE_MAKALAH.bab7Css, "")
  };

  if (mapPreview[key]) {
    return mapPreview[key];
  }

  // Default: ambil dokumen HTML pertama yang utuh dari script
  const blokKode = String(itemSub.script || "").trim();
  const bagian = blokKode.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  const htmlUtuh = bagian.find((p) => /<!doctype html|<html/i.test(p));
  if (htmlUtuh) return htmlUtuh;

  return blokKode;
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
  const srcdoc = siapkanSrcdocPreview(indexBab, indexSub, itemSub).replace(/"/g, "&quot;");

  app.innerHTML = `
    <div class="content-label">CONTENT AREA</div>
    <h2>${bab.bab.toUpperCase()}</h2>
    <h3>${sub}</h3>
    <hr>
    <div class="materi-title">Penjelasan Materi</div>
    <p class="materi-text">${penjelasan}</p>
    <div class="card">
      <div class="card-title">Contoh Kode</div>
      <pre>${escapeHTML(script)}</pre>
    </div>
    <div class="card">
      <div class="card-title">Tampilan / Hasil</div>
      <div class="hasil" style="margin-bottom:14px;">${escapeHTML(hasil)}</div>
      <div style="border:1px solid #2dd4bf; border-radius:10px; overflow:hidden; background:#ffffff;">
        <div style="padding:8px 12px; background:#132238; color:#5eead4; font-size:13px; font-weight:600; display:flex; justify-content:space-between; align-items:center;">
          <span>Pratinjau Langsung (${escapeHTML(sub)})</span>
          <span style="font-size:12px; opacity:0.85;">Live Preview</span>
        </div>
        <iframe
          title="Pratinjau ${escapeHTML(sub)}"
          srcdoc="${srcdoc}"
          sandbox="allow-scripts allow-forms allow-modals"
          style="width:100%; height:440px; border:0; display:block; background:#ffffff;"
        ></iframe>
      </div>
    </div>
  `;
}

function bukaVideo() {
  const app = document.getElementById("app");
  if (!app) return;

  const videoId = "9aKLBcxrrF8";
  const embedUrl = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
  const watchUrl = `https://www.youtube.com/watch?v=${videoId}`;

  app.innerHTML = `
    <div class="content-label">CONTENT AREA</div>
    <h2>VIDEO PEMBELAJARAN</h2>
    <h3>Belajar Cepat Pemrograman Web 1 — 05TPLP025 Kelompok 14</h3>
    <hr>
    <div class="card">
      <div class="card-title">Review Fitur Web Praktikum | K14</div>
      <div class="materi-text">
        Tonton video presentasi dan review fitur portal Kelompok 14 (05TPLP025) langsung di halaman ini atau buka melalui tombol YouTube di bawah.
      </div>
      <div style="position:relative; padding-bottom:56.25%; height:0; overflow:hidden; border-radius:8px; background:#08101c; margin:12px 0;">
        <iframe
          src="${embedUrl}"
          title="Review Fitur Web Praktikum | K14"
          referrerpolicy="strict-origin-when-cross-origin"
          style="position:absolute; top:0; left:0; width:100%; height:100%; border:0;"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
      <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="btn" style="display:inline-block; text-decoration:none;">
        Buka di YouTube
      </a>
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
      <a href="./UTS_05TPLP025_KELOMPOK_14.docx" download="UTS_05TPLP025_KELOMPOK_14.docx" class="btn" style="display:inline-block; text-decoration:none;">
        Download Makalah (.docx)
      </a>
    </div>
    <div class="card">
      <div class="card-title">Unduh Ringkasan Materi Makalah (.txt)</div>
      <div class="materi-text">
        Unduh ringkasan seluruh bab dan subbab dari makalah Kelompok 14 (05TPLP025) langsung ke perangkat Anda.
      </div>
      <button type="button" class="btn" onclick="unduhRingkasanMateri()">Download Ringkasan Materi</button>
    </div>
    <div class="card">
      <div class="card-title">Daftar Berkas Proyek UAS</div>
      <div class="materi-text">
- K14_TPLP025_UAS.html<br>
- K14_TPLP025_UAS_A.html<br>
- K14_TPLP025_UAS_B.html<br>
- K14_TPLP025_UAS.css<br>
- K14_TPLP025_UAS.js<br>
- logok14.jpg<br>
- UTS_05TPLP025_KELOMPOK_14.docx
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
  tautan.download = "Ringkasan_K14_TPLP025_UAS.txt";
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
  localStorage.setItem("profile_uas_kel14", JSON.stringify(data));
  alert("Profile berhasil disimpan!");
}

document.addEventListener("DOMContentLoaded", () => {
  buatMenuBab();
});