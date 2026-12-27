# Buku Panduan Ngoding Manual: Website CRUD Sistem Multimedia (JS + XAMPP)

Panduan ini dirancang khusus agar kamu bisa **mengetik dan membangun sendiri dari nol secara bertahap** website CRUD galeri multimedia (**Animasi, Video, Audio, dan Foto**) menggunakan **100% JavaScript** dan **XAMPP**, sekaligus memahami setiap bagian kodenya untuk menghadapi **sesi wawancara Kakak Aslab**.

---

## Gambaran Besar: Bagaimana JS dan XAMPP Bekerja Sama?

> [!NOTE]
> Di laptop kamu sudah terinstal **XAMPP** (MariaDB/MySQL) dan **Node.js v22**. Kita akan menggunakan **XAMPP** sebagai server Database MySQL + `phpMyAdmin` (agar tabel mudah dilihat & didemokan ke Aslab), sedangkan seluruh kode aplikasi—baik Backend (`server.js`) maupun Frontend (`app.js`)—menggunakan **JavaScript**.

```mermaid
flowchart LR
    subgraph Browser["Frontend (Browser)"]
        UI["index.html + style.css"]
        JS["app.js (Fetch API)"]
    end

    subgraph NodeServer["Backend JS (Node.js)"]
        API["server.js (Express + Multer)"]
    end

    subgraph LocalStorage["Penyimpanan Lokal Project"]
        UP["Folder uploads/ (animasi, video, audio, foto)"]
    end

    subgraph XAMPP["XAMPP (Nyalakan Apache & MySQL)"]
        DB[("MySQL: db_sismul (Tabel media)")]
        PMA["phpMyAdmin (localhost/phpmyadmin)"]
    end

    UI <--> JS
    JS <-->|"HTTP Fetch (GET, POST, PUT, DELETE)"| API
    API <-->|"Simpan / Hapus File Fisik"| UP
    API <-->|"Query SQL (mysql2)"| DB
    PMA <--> DB
```

### Peta Tahapan Pengerjaan
1. **Tahap 1 (Langkah Pertama!)**: Menyalakan XAMPP & membuat database `db_sismul` di `phpMyAdmin`.
2. **Tahap 2**: Menyiapkan proyek JavaScript (`npm init`) & struktur folder di `UjianSismul`.
3. **Tahap 3**: Menulis kode Backend `server.js` (Koneksi MySQL XAMPP + Upload File + API CRUD).
4. **Tahap 4**: Menulis kerangka halaman `public/index.html` (Galeri, Form Upload/Edit, Modal Player).
5. **Tahap 5**: Menulis desain tampilan `public/style.css` (Tema Studio Multimedia Responsif).
6. **Tahap 6**: Menulis logika Frontend `public/app.js` (CRUD tanpa reload + Live Preview Media).
7. **Tahap 7**: Meng-upload karya kelompok (Animasi, Video, Audio, Foto) & Export `.sql` untuk pengumpulan.
8. **Tahap 8**: Pelajari Contekan Tanya-Jawab Wawancara Aslab di bagian akhir buku ini.

---

## Tahap 1 (Lakukan Pertama Kali!): Setup Database di XAMPP

Hal **pertama** yang harus kamu lakukan sebelum menulis kode apa pun adalah menyiapkan tempat penyimpanan datanya di XAMPP.

### Langkah 1.1 — Nyalakan XAMPP
1. Buka aplikasi **XAMPP Control Panel**.
2. Klik tombol **Start** pada baris **Apache** dan **MySQL** sampai keduanya berlatar **hijau**.
   - *Kenapa Apache juga dinyalakan?* Karena halaman `phpMyAdmin` berjalan di atas Apache.

### Langkah 1.2 — Buat Database & Tabel `media`
1. Buka browser dan akses: http://localhost/phpmyadmin
2. Klik tab **SQL** di bagian atas halaman awal `phpMyAdmin`.
3. Ketik (atau salin) perintah SQL berikut, lalu klik tombol **Go / Kirim**:

```sql
CREATE DATABASE IF NOT EXISTS db_sismul;
USE db_sismul;

CREATE TABLE IF NOT EXISTS media (
    id INT AUTO_INCREMENT PRIMARY KEY,
    judul VARCHAR(150) NOT NULL,
    kategori ENUM('animasi', 'video', 'audio', 'foto') NOT NULL,
    pembuat VARCHAR(100) NOT NULL,
    deskripsi TEXT,
    nama_file_asli VARCHAR(255) NOT NULL,
    file_path VARCHAR(255) NOT NULL,
    tipe_mime VARCHAR(100) NOT NULL,
    ukuran_file BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

```mermaid
erDiagram
    MEDIA {
        int id PK "ID unik otomatis"
        varchar judul "Judul karya multimedia"
        enum kategori "animasi | video | audio | foto"
        varchar pembuat "Nama anggota pembuat"
        text deskripsi "Penjelasan karya & tools"
        varchar nama_file_asli "Nama file saat diupload"
        varchar file_path "Lokasi file di folder uploads/"
        varchar tipe_mime "Contoh: video/mp4, image/gif"
        bigint ukuran_file "Ukuran file dalam satuan byte"
        timestamp created_at "Waktu pertama diupload"
        timestamp updated_at "Waktu terakhir diedit"
    }
```

> [!TIP]
> **Poin Plus Wawancara Aslab:** Mengapa file video/foto tidak disimpan langsung sebagai `BLOB` di dalam MySQL, melainkan disimpan di folder `uploads/` dan database hanya menyimpan `file_path`?
> **Jawaban:** Menyimpan file multimedia berukuran puluhan MB langsung di database (`BLOB`) membuat ukuran database membengkak dan query menjadi lambat. Best practice-nya adalah menyimpan **file fisik di filesystem (`uploads/`)** dan menyimpan **path/lokasinya beserta metadata di MySQL**.

---

## Tahap 2: Inisialisasi Proyek JS & Struktur Folder

Pastikan kamu bekerja di dalam folder proyek `c:\Users\user\Documents\UjianSismul`.

### Langkah 2.1 — Buka Terminal & Install 3 Library Utama
Buka Terminal (PowerShell / Terminal VS Code) di folder `c:\Users\user\Documents\UjianSismul`, lalu jalankan perintah ini satu per satu:

```powershell
npm init -y
npm install express mysql2 multer
```

Penjelasan fungsi ketiga library (wajib hafal untuk wawancara):
- `express`: Membuat web server HTTP dan rute REST API CRUD (`/api/media`).
- `mysql2`: Menghubungkan JavaScript (Node.js) dengan database MySQL/MariaDB di XAMPP.
- `multer`: Menangani upload file (`multipart/form-data`) dari form browser ke folder `uploads/`.

### Langkah 2.2 — Atur Script di `package.json`
Buka file `package.json` yang baru terbentuk, lalu ubah bagian `"scripts"` menjadi seperti ini:

```json
  "scripts": {
    "start": "node server.js",
    "dev": "node --watch server.js"
  },
```
*(Fitur `--watch` adalah fitur bawaan Node.js v22 di laptopmu agar server otomatis restart setiap kali kamu menyimpan perubahan pada `server.js`.)*

### Langkah 2.3 — Buat Folder Proyek Secara Manual
Buat folder dan file kosong berikut di dalam `UjianSismul` sehingga strukturnya menjadi seperti ini:

```text
UjianSismul/
├── database/              <-- Tempat menyimpan export db_sismul.sql nanti
├── public/                <-- Tempat semua kode tampilan (Frontend)
│   ├── index.html
│   ├── style.css
│   └── app.js
├── uploads/               <-- Tempat file multimedia tersimpan otomatis
│   ├── animasi/
│   ├── video/
│   ├── audio/
│   └── foto/
├── package.json
└── server.js              <-- Kode server & API CRUD (Backend)
```

---

## Tahap 3: Membuat Backend JavaScript (`server.js`)

Buka file `server.js` yang masih kosong, lalu **ketik bertahap dari Bagian 3A sampai 3D** di bawah ini secara berurutan di dalam file yang sama.

### Bagian 3A — Import Module & Siapkan Folder Otomatis
Bagian ini memanggil library yang dibutuhkan dan memastikan keempat subfolder `uploads/` selalu tersedia.

```javascript
const express = require('express');
const mysql = require('mysql2/promise');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

const KATEGORI_VALID = ['animasi', 'video', 'audio', 'foto'];

// Pastikan folder uploads beserta sub-kategorinya selalu ada
KATEGORI_VALID.forEach((kat) => {
  const dir = path.join(__dirname, 'uploads', kat);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

// Middleware pembaca JSON & penyaji file statis
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
```

### Bagian 3B — Koneksi ke MySQL XAMPP & Fungsi Hapus File Fisik
Lanjutkan mengetik di bawah Bagian 3A:

```javascript
// Konfigurasi koneksi ke MySQL XAMPP
// Gunakan 127.0.0.1 (IPv4) agar tidak bentrok dengan IPv6 ::1 di Windows
const pool = mysql.createPool({
  host: '127.0.0.1',
  port: 3306,
  user: 'root',
  password: '',
  database: 'db_sismul',
  waitForConnections: true,
  connectionLimit: 10
});

// Helper: Menghapus file fisik dari folder uploads/ saat data diedit/dihapus
function hapusFileFisik(filePathRelatif) {
  if (!filePathRelatif) return;
  const cleanPath = filePathRelatif.replace(/^\/+/, '');
  const fullPath = path.join(__dirname, cleanPath);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}
```

### Bagian 3C — Konfigurasi Upload File Multimedia (`Multer`)
Lanjutkan mengetik di bawah Bagian 3B. Di sini kita mengatur folder tujuan sesuai kategori serta memvalidasi ekstensi file:
- **Animasi**: `.gif`, `.webp`, `.mp4`, `.webm`
- **Video**: `.mp4`, `.webm`, `.ogg`, `.mov`, `.mkv`
- **Audio**: `.mp3`, `.wav`, `.ogg`, `.m4a`, `.aac`, `.flac`
- **Foto**: `.jpg`, `.jpeg`, `.png`, `.webp`, `.svg`

```javascript
const FORMAT_KATEGORI = {
  animasi: ['.gif', '.webp', '.mp4', '.webm'],
  video: ['.mp4', '.webm', '.ogg', '.mov', '.mkv'],
  audio: ['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.flac'],
  foto: ['.jpg', '.jpeg', '.png', '.webp', '.svg']
};

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const kat = KATEGORI_VALID.includes(req.body.kategori) ? req.body.kategori : 'foto';
    cb(null, path.join(__dirname, 'uploads', kat));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const baseName = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `${Date.now()}-${baseName}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 200 * 1024 * 1024 }, // Maksimal 200 MB
  fileFilter: (req, file, cb) => {
    const kat = req.body.kategori;
    const ext = path.extname(file.originalname).toLowerCase();

    if (!KATEGORI_VALID.includes(kat)) {
      return cb(new Error('Kategori tidak valid! Pilih animasi, video, audio, atau foto.'));
    }

    if (!FORMAT_KATEGORI[kat].includes(ext)) {
      return cb(
        new Error(
          `Format ${ext} tidak cocok untuk kategori ${kat}. Gunakan: ${FORMAT_KATEGORI[kat].join(', ')}`
        )
      );
    }

    cb(null, true);
  }
});
```

### Bagian 3D — Endpoint REST API CRUD (`GET`, `POST`, `PUT`, `DELETE`) & Menjalankan Server
Lanjutkan mengetik di bawah Bagian 3C hingga selesai:

```javascript
// 1. READ: Ambil semua karya multimedia (mendukung filter kategori & pencarian)
app.get('/api/media', async (req, res) => {
  try {
    const { kategori, search } = req.query;
    let sql = 'SELECT * FROM media WHERE 1=1';
    const params = [];

    if (kategori && KATEGORI_VALID.includes(kategori)) {
      sql += ' AND kategori = ?';
      params.push(kategori);
    }

    if (search && search.trim() !== '') {
      sql += ' AND (judul LIKE ? OR pembuat LIKE ? OR deskripsi LIKE ?)';
      const keyword = `%${search.trim()}%`;
      params.push(keyword, keyword, keyword);
    }

    sql += ' ORDER BY created_at DESC';
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: 'Gagal mengambil data dari MySQL XAMPP: ' + err.message });
  }
});

// 2. CREATE: Upload karya multimedia baru
app.post('/api/media', upload.single('file_media'), async (req, res) => {
  try {
    const { judul, kategori, pembuat, deskripsi } = req.body;

    if (!req.file) {
      return res.status(400).json({ error: 'Silakan pilih file multimedia terlebih dahulu!' });
    }

    if (!judul || !kategori || !pembuat) {
      hapusFileFisik(`/uploads/${kategori}/${req.file.filename}`);
      return res.status(400).json({ error: 'Judul, kategori, dan nama pembuat wajib diisi!' });
    }

    const filePath = `/uploads/${kategori}/${req.file.filename}`;

    const [result] = await pool.query(
      `INSERT INTO media
        (judul, kategori, pembuat, deskripsi, nama_file_asli, file_path, tipe_mime, ukuran_file)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        judul.trim(),
        kategori,
        pembuat.trim(),
        (deskripsi || '').trim(),
        req.file.originalname,
        filePath,
        req.file.mimetype,
        req.file.size
      ]
    );

    res.status(201).json({ message: 'Karya berhasil di-upload!', id: result.insertId });
  } catch (err) {
    res.status(500).json({ error: 'Gagal menyimpan karya: ' + err.message });
  }
});

// 3. UPDATE: Edit informasi karya (dan ganti file jika user mengupload file baru)
app.put('/api/media/:id', upload.single('file_media'), async (req, res) => {
  try {
    const { id } = req.params;
    const { judul, kategori, pembuat, deskripsi } = req.body;

    const [existing] = await pool.query('SELECT * FROM media WHERE id = ?', [id]);
    if (existing.length === 0) {
      if (req.file) hapusFileFisik(`/uploads/${kategori}/${req.file.filename}`);
      return res.status(404).json({ error: 'Data karya tidak ditemukan!' });
    }

    const lama = existing[0];

    if (!judul || !KATEGORI_VALID.includes(kategori) || !pembuat) {
      if (req.file) hapusFileFisik(`/uploads/${kategori}/${req.file.filename}`);
      return res.status(400).json({ error: 'Judul, kategori, dan nama pembuat wajib diisi!' });
    }

    let namaFileAsli = lama.nama_file_asli;
    let filePath = lama.file_path;
    let tipeMime = lama.tipe_mime;
    let ukuranFile = lama.ukuran_file;

    // Jika user meng-upload file pengganti baru
    if (req.file) {
      hapusFileFisik(lama.file_path);
      namaFileAsli = req.file.originalname;
      filePath = `/uploads/${kategori}/${req.file.filename}`;
      tipeMime = req.file.mimetype;
      ukuranFile = req.file.size;
    }

    await pool.query(
      `UPDATE media
       SET judul = ?, kategori = ?, pembuat = ?, deskripsi = ?,
           nama_file_asli = ?, file_path = ?, tipe_mime = ?, ukuran_file = ?
       WHERE id = ?`,
      [
        judul.trim(),
        kategori,
        pembuat.trim(),
        (deskripsi || '').trim(),
        namaFileAsli,
        filePath,
        tipeMime,
        ukuranFile,
        id
      ]
    );

    res.json({ message: 'Data karya berhasil diperbarui!' });
  } catch (err) {
    res.status(500).json({ error: 'Gagal memperbarui karya: ' + err.message });
  }
});

// 4. DELETE: Hapus karya dari database sekaligus hapus file fisiknya
app.delete('/api/media/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const [existing] = await pool.query('SELECT * FROM media WHERE id = ?', [id]);

    if (existing.length === 0) {
      return res.status(404).json({ error: 'Data karya tidak ditemukan!' });
    }

    hapusFileFisik(existing[0].file_path);
    await pool.query('DELETE FROM media WHERE id = ?', [id]);

    res.json({ message: 'Karya beserta file fisiknya berhasil dihapus!' });
  } catch (err) {
    res.status(500).json({ error: 'Gagal menghapus karya: ' + err.message });
  }
});

// Penanganan error dari Multer (misal ukuran file > 200MB atau ekstensi salah)
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'Ukuran file terlalu besar! Maksimal 200 MB.' });
    }
    return res.status(400).json({ error: 'Error upload: ' + err.message });
  }
  if (err) {
    return res.status(400).json({ error: err.message });
  }
  next();
});

app.listen(PORT, () => {
  console.log(`Server Sistem Multimedia aktif di http://localhost:${PORT}`);
});
```

### Checkpoint Uji Coba Tahap 3!
Sebelum lanjut ke HTML, tes dulu backend kamu:
1. Jalankan di terminal: `npm run dev`
2. Buka browser ke: http://localhost:3000/api/media
3. Jika layar menampilkan **`[]`** (array kosong tanpa pesan error), selamat! Backend JavaScript kamu sudah resmi terhubung ke MySQL XAMPP!

---

## Tahap 4: Membuat Kerangka Halaman (`public/index.html`)

> [!IMPORTANT]
> Perhatikan urutan input di dalam `<form id="mediaForm">`: elemen `<select id="kategori" name="kategori">` **wajib berada di atas** `<input type="file" id="file_media">`. Dengan begitu, saat browser mengirim `FormData`, `Multer` di `server.js` sudah mengetahui kategori yang dipilih sebelum menyimpan file ke folder `uploads/<kategori>`.

Buka `public/index.html` dan ketik kode berikut:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Galeri Sistem Multimedia - CRUD Project</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- Header Utama -->
  <header class="topbar">
    <div class="container topbar-inner">
      <div>
        <span class="badge-praktikum">Ujian Praktikum Sistem Multimedia</span>
        <h1>Portal Karya Multimedia Kelompok</h1>
        <p class="subtitle">Galeri CRUD Animasi, Video, Audio, dan Foto</p>
      </div>
      <button id="btnTambah" class="btn btn-primary">+ Upload Karya Baru</button>
    </div>
  </header>

  <main class="container">
    <!-- Ringkasan Statistik Karya -->
    <section class="stats-grid">
      <div class="stat-card">
        <span class="stat-label">Total Karya</span>
        <strong id="statTotal">0</strong>
      </div>
      <div class="stat-card stat-animasi">
        <span class="stat-label">Animasi</span>
        <strong id="statAnimasi">0</strong>
      </div>
      <div class="stat-card stat-video">
        <span class="stat-label">Video</span>
        <strong id="statVideo">0</strong>
      </div>
      <div class="stat-card stat-audio">
        <span class="stat-label">Audio</span>
        <strong id="statAudio">0</strong>
      </div>
      <div class="stat-card stat-foto">
        <span class="stat-label">Foto</span>
        <strong id="statFoto">0</strong>
      </div>
    </section>

    <!-- Filter Kategori & Pencarian -->
    <section class="toolbar">
      <div class="filter-tabs" id="filterTabs">
        <button class="tab active" data-kategori="semua">Semua</button>
        <button class="tab" data-kategori="animasi">Animasi</button>
        <button class="tab" data-kategori="video">Video</button>
        <button class="tab" data-kategori="audio">Audio</button>
        <button class="tab" data-kategori="foto">Foto</button>
      </div>
      <div class="search-box">
        <input
          type="text"
          id="searchInput"
          placeholder="Cari judul karya atau nama pembuat..."
        />
      </div>
    </section>

    <!-- Daftar Kartu Galeri -->
    <section id="mediaGrid" class="media-grid"></section>
    <div id="emptyState" class="empty-state hidden">
      <h3>Belum Ada Karya Multimedia</h3>
      <p>Klik tombol <strong>+ Upload Karya Baru</strong> di kanan atas untuk menambahkan Animasi, Video, Audio, atau Foto kelompokmu.</p>
    </div>
  </main>

  <!-- MODAL 1: Form Tambah & Edit Karya -->
  <div id="formModal" class="modal-overlay hidden">
    <div class="modal-card">
      <div class="modal-header">
        <h2 id="formModalTitle">Upload Karya Baru</h2>
        <button type="button" id="btnCloseForm" class="btn-close">&times;</button>
      </div>

      <form id="mediaForm">
        <input type="hidden" id="mediaId" />

        <div class="form-group">
          <label for="judul">Judul Karya *</label>
          <input type="text" id="judul" name="judul" required placeholder="Contoh: Animasi Bumper Opening Kelompok" />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label for="kategori">Kategori Materi *</label>
            <select id="kategori" name="kategori" required>
              <option value="animasi">Animasi</option>
              <option value="video">Video</option>
              <option value="audio">Audio</option>
              <option value="foto">Foto</option>
            </select>
          </div>

          <div class="form-group">
            <label for="pembuat">Nama Pembuat / Anggota *</label>
            <input type="text" id="pembuat" name="pembuat" required placeholder="Contoh: Budi & Siti" />
          </div>
        </div>

        <div class="form-group">
          <label for="deskripsi">Deskripsi & Tools Pembuatan</label>
          <textarea
            id="deskripsi"
            name="deskripsi"
            rows="3"
            placeholder="Jelaskan konsep karya dan software yang digunakan (misal: Blender, Premiere Pro, Audacity, Lightroom)..."
          ></textarea>
        </div>

        <div class="form-group">
          <label for="file_media" id="fileLabel">File Multimedia *</label>
          <input type="file" id="file_media" name="file_media" />
          <small id="formatHint" class="hint-text">Format yang didukung: .gif, .webp, .mp4, .webm</small>
        </div>

        <!-- Kotak Live Preview sebelum tombol Simpan diklik -->
        <div id="uploadPreviewBox" class="upload-preview hidden"></div>

        <div class="modal-actions">
          <button type="button" id="btnBatalForm" class="btn btn-secondary">Batal</button>
          <button type="submit" id="btnSimpan" class="btn btn-primary">Simpan Karya</button>
        </div>
      </form>
    </div>
  </div>

  <!-- MODAL 2: Pemutar & Detail Karya -->
  <div id="playerModal" class="modal-overlay hidden">
    <div class="modal-card modal-large">
      <div class="modal-header">
        <h2 id="playerTitle">Detail Karya</h2>
        <button type="button" id="btnClosePlayer" class="btn-close">&times;</button>
      </div>
      <div id="playerStage" class="player-stage"></div>
      <div id="playerMeta" class="player-meta"></div>
    </div>
  </div>

  <script src="app.js"></script>
</body>
</html>
```

---

## Tahap 5: Membuat Desain Tampilan (`public/style.css`)

Buka `public/style.css` dan ketik kode styling berikut untuk membuat tampilan studio gelap modern dengan pembeda warna jelas di tiap kategori multimedia:

```css
:root {
  --bg-main: #0f172a;
  --bg-card: #1e293b;
  --bg-input: #0b1120;
  --border: #334155;
  --text-main: #f8fafc;
  --text-muted: #94a3b8;
  --primary: #6366f1;
  --primary-hover: #4f46e5;
  --danger: #ef4444;
  --animasi: #a855f7;
  --video: #f43f5e;
  --audio: #10b981;
  --foto: #0ea5e9;
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
}

body {
  background-color: var(--bg-main);
  color: var(--text-main);
  min-height: 100vh;
  padding-bottom: 3rem;
}

.container {
  max-width: 1180px;
  margin: 0 auto;
  padding: 0 1.25rem;
}

.hidden {
  display: none !important;
}

/* Header */
.topbar {
  background: linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%);
  border-bottom: 1px solid var(--border);
  padding: 1.75rem 0;
  margin-bottom: 1.75rem;
}

.topbar-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
}

.badge-praktikum {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  background: rgba(99, 102, 241, 0.2);
  color: #a5b4fc;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
  margin-bottom: 0.4rem;
}

.topbar h1 {
  font-size: 1.65rem;
  margin-bottom: 0.2rem;
}

.subtitle {
  color: var(--text-muted);
  font-size: 0.95rem;
}

/* Tombol */
.btn {
  border: none;
  border-radius: 0.55rem;
  padding: 0.65rem 1.15rem;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s ease;
}

.btn-primary {
  background: var(--primary);
  color: #fff;
}

.btn-primary:hover {
  background: var(--primary-hover);
}

.btn-secondary {
  background: #334155;
  color: var(--text-main);
}

.btn-danger {
  background: rgba(239, 68, 68, 0.16);
  color: #fca5a5;
  border: 1px solid rgba(239, 68, 68, 0.35);
}

.btn-danger:hover {
  background: var(--danger);
  color: #fff;
}

.btn-sm {
  padding: 0.4rem 0.75rem;
  font-size: 0.82rem;
}

/* Statistik */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 0.9rem;
  margin-bottom: 1.5rem;
}

.stat-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 0.75rem;
  padding: 1rem 1.1rem;
  border-left: 4px solid var(--primary);
}

.stat-animasi { border-left-color: var(--animasi); }
.stat-video { border-left-color: var(--video); }
.stat-audio { border-left-color: var(--audio); }
.stat-foto { border-left-color: var(--foto); }

.stat-label {
  display: block;
  font-size: 0.82rem;
  color: var(--text-muted);
  margin-bottom: 0.25rem;
}

.stat-card strong {
  font-size: 1.55rem;
}

/* Filter & Search */
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 1.5rem;
}

.filter-tabs {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tab {
  background: var(--bg-card);
  color: var(--text-muted);
  border: 1px solid var(--border);
  padding: 0.5rem 0.95rem;
  border-radius: 999px;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.85rem;
}

.tab.active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

.search-box {
  flex: 1;
  min-width: 240px;
  max-width: 360px;
}

.search-box input {
  width: 100%;
  padding: 0.6rem 0.9rem;
  border-radius: 0.55rem;
  border: 1px solid var(--border);
  background: var(--bg-card);
  color: var(--text-main);
}

/* Grid Kartu Media */
.media-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
  gap: 1.25rem;
}

.media-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 0.85rem;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.18s ease, border-color 0.18s ease;
}

.media-card:hover {
  transform: translateY(-3px);
  border-color: #64748b;
}

.media-thumb {
  position: relative;
  height: 195px;
  background: #090d16;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  overflow: hidden;
}

.media-thumb img,
.media-thumb video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.audio-thumb {
  width: 100%;
  padding: 1.2rem;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
}

.audio-icon {
  font-size: 2.5rem;
}

.audio-thumb audio {
  width: 100%;
  max-width: 250px;
}

.play-hint {
  position: absolute;
  bottom: 0.6rem;
  right: 0.6rem;
  background: rgba(15, 23, 42, 0.82);
  color: #fff;
  font-size: 0.75rem;
  padding: 0.25rem 0.55rem;
  border-radius: 0.4rem;
}

.badge-kat {
  position: absolute;
  top: 0.65rem;
  left: 0.65rem;
  padding: 0.22rem 0.6rem;
  border-radius: 999px;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  color: #fff;
}

.kat-animasi { background: var(--animasi); }
.kat-video { background: var(--video); }
.kat-audio { background: var(--audio); }
.kat-foto { background: var(--foto); }

.media-body {
  padding: 1rem 1.1rem;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.media-title {
  font-size: 1.05rem;
  margin-bottom: 0.3rem;
  cursor: pointer;
}

.media-creator {
  font-size: 0.82rem;
  color: #cbd5e1;
  margin-bottom: 0.55rem;
}

.media-desc {
  font-size: 0.85rem;
  color: var(--text-muted);
  line-height: 1.45;
  margin-bottom: 0.9rem;
  flex: 1;
}

.media-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border);
  padding-top: 0.75rem;
  gap: 0.5rem;
}

.file-size {
  font-size: 0.78rem;
  color: var(--text-muted);
}

.card-actions {
  display: flex;
  gap: 0.4rem;
}

.empty-state {
  text-align: center;
  padding: 3.5rem 1.5rem;
  background: var(--bg-card);
  border: 1px dashed var(--border);
  border-radius: 0.85rem;
  color: var(--text-muted);
}

.empty-state h3 {
  color: var(--text-main);
  margin-bottom: 0.45rem;
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(2, 6, 23, 0.78);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  z-index: 50;
}

.modal-card {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 0.9rem;
  width: 100%;
  max-width: 540px;
  max-height: 92vh;
  overflow-y: auto;
  padding: 1.4rem;
}

.modal-large {
  max-width: 780px;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.1rem;
}

.btn-close {
  background: transparent;
  border: none;
  color: var(--text-muted);
  font-size: 1.65rem;
  cursor: pointer;
}

.form-group {
  margin-bottom: 0.95rem;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.85rem;
}

.form-group label {
  display: block;
  font-size: 0.85rem;
  font-weight: 600;
  margin-bottom: 0.35rem;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.6rem 0.8rem;
  border-radius: 0.5rem;
  border: 1px solid var(--border);
  background: var(--bg-input);
  color: var(--text-main);
}

.hint-text {
  display: block;
  margin-top: 0.3rem;
  font-size: 0.78rem;
  color: var(--text-muted);
}

.upload-preview {
  background: var(--bg-input);
  border: 1px solid var(--border);
  border-radius: 0.6rem;
  padding: 0.75rem;
  margin-bottom: 1rem;
  text-align: center;
}

.upload-preview img,
.upload-preview video {
  max-width: 100%;
  max-height: 210px;
  border-radius: 0.4rem;
}

.upload-preview audio {
  width: 100%;
}

.modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.65rem;
  margin-top: 0.5rem;
}

.player-stage {
  background: #050811;
  border-radius: 0.65rem;
  padding: 1rem;
  text-align: center;
  margin-bottom: 1rem;
}

.player-stage img,
.player-stage video {
  max-width: 100%;
  max-height: 460px;
  border-radius: 0.4rem;
}

.player-stage audio {
  width: 100%;
  margin: 1rem 0;
}

.player-meta {
  font-size: 0.9rem;
  line-height: 1.6;
  color: #cbd5e1;
}

@media (max-width: 600px) {
  .form-row {
    grid-template-columns: 1fr;
  }
}
```

---

## Tahap 6: Membuat Logika Frontend JavaScript (`public/app.js`)

Inilah otak sisi browser yang memanggil API CRUD di `server.js` menggunakan `fetch()` tanpa me-reload halaman. Buka `public/app.js` dan ketik secara bertahap:

```javascript
// State utama di sisi browser
let allMedia = [];
let activeKategori = 'semua';
let previewObjectUrl = null;

const INFO_FORMAT = {
  animasi: {
    accept: '.gif,.webp,.mp4,.webm',
    hint: 'Format Animasi: .gif, .webp, .mp4, .webm (maks. 200 MB)'
  },
  video: {
    accept: '.mp4,.webm,.ogg,.mov,.mkv',
    hint: 'Format Video: .mp4, .webm, .ogg, .mov, .mkv (maks. 200 MB)'
  },
  audio: {
    accept: '.mp3,.wav,.ogg,.m4a,.aac,.flac',
    hint: 'Format Audio: .mp3, .wav, .ogg, .m4a, .aac, .flac (maks. 200 MB)'
  },
  foto: {
    accept: '.jpg,.jpeg,.png,.webp,.svg',
    hint: 'Format Foto: .jpg, .jpeg, .png, .webp, .svg (maks. 200 MB)'
  }
};

// Referensi elemen DOM
const mediaGrid = document.getElementById('mediaGrid');
const emptyState = document.getElementById('emptyState');
const searchInput = document.getElementById('searchInput');
const filterTabs = document.getElementById('filterTabs');

const formModal = document.getElementById('formModal');
const formModalTitle = document.getElementById('formModalTitle');
const mediaForm = document.getElementById('mediaForm');
const mediaIdInput = document.getElementById('mediaId');
const judulInput = document.getElementById('judul');
const kategoriInput = document.getElementById('kategori');
const pembuatInput = document.getElementById('pembuat');
const deskripsiInput = document.getElementById('deskripsi');
const fileInput = document.getElementById('file_media');
const fileLabel = document.getElementById('fileLabel');
const formatHint = document.getElementById('formatHint');
const uploadPreviewBox = document.getElementById('uploadPreviewBox');
const btnSimpan = document.getElementById('btnSimpan');

const playerModal = document.getElementById('playerModal');
const playerTitle = document.getElementById('playerTitle');
const playerStage = document.getElementById('playerStage');
const playerMeta = document.getElementById('playerMeta');

// Helper keamanan teks HTML & format ukuran file
function escapeHtml(teks) {
  return String(teks || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatUkuran(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

function apakahFileVideo(filePath, tipeMime) {
  if (tipeMime && tipeMime.startsWith('video/')) return true;
  return /\.(mp4|webm|ogg|mov|mkv)$/i.test(filePath || '');
}

// Menentukan cara merender thumbnail kartu berdasarkan kategori & jenis file
function buatThumbnailKartu(item) {
  const src = encodeURI(item.file_path);

  if (item.kategori === 'animasi') {
    // Animasi bisa berupa video loop (.mp4/.webm) atau gambar bergerak (.gif/.webp)
    if (apakahFileVideo(item.file_path, item.tipe_mime)) {
      return `
        <video src="${src}" autoplay loop muted playsinline></video>
        <span class="play-hint">Animasi Loop</span>
      `;
    }
    return `
      <img src="${src}" alt="${escapeHtml(item.judul)}" loading="lazy" />
      <span class="play-hint">Animasi</span>
    `;
  }

  if (item.kategori === 'video') {
    return `
      <video src="${src}#t=0.5" preload="metadata" muted></video>
      <span class="play-hint">&#9654; Putar Video</span>
    `;
  }

  if (item.kategori === 'audio') {
    return `
      <div class="audio-thumb">
        <div class="audio-icon">&#127925;</div>
        <audio controls preload="none" src="${src}" onclick="event.stopPropagation()"></audio>
      </div>
    `;
  }

  // Default: Foto
  return `
    <img src="${src}" alt="${escapeHtml(item.judul)}" loading="lazy" />
    <span class="play-hint">Perbesar Foto</span>
  `;
}

// 1. READ: Mengambil seluruh data karya dari server.js
async function muatDataMedia() {
  try {
    const res = await fetch('/api/media');
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Gagal memuat data');

    allMedia = data;
    perbaruiStatistik();
    renderGaleri();
  } catch (err) {
    alert('Error koneksi server/database: ' + err.message);
  }
}

function perbaruiStatistik() {
  document.getElementById('statTotal').textContent = allMedia.length;
  document.getElementById('statAnimasi').textContent = allMedia.filter(m => m.kategori === 'animasi').length;
  document.getElementById('statVideo').textContent = allMedia.filter(m => m.kategori === 'video').length;
  document.getElementById('statAudio').textContent = allMedia.filter(m => m.kategori === 'audio').length;
  document.getElementById('statFoto').textContent = allMedia.filter(m => m.kategori === 'foto').length;
}

function renderGaleri() {
  const keyword = searchInput.value.trim().toLowerCase();

  const terfilter = allMedia.filter((item) => {
    const cocokKategori = activeKategori === 'semua' || item.kategori === activeKategori;
    const cocokKeyword =
      !keyword ||
      item.judul.toLowerCase().includes(keyword) ||
      item.pembuat.toLowerCase().includes(keyword) ||
      (item.deskripsi || '').toLowerCase().includes(keyword);
    return cocokKategori && cocokKeyword;
  });

  if (terfilter.length === 0) {
    mediaGrid.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  mediaGrid.innerHTML = terfilter
    .map(
      (item) => `
      <article class="media-card">
        <div class="media-thumb" onclick="bukaPlayer(${item.id})">
          <span class="badge-kat kat-${item.kategori}">${item.kategori}</span>
          ${buatThumbnailKartu(item)}
        </div>
        <div class="media-body">
          <h3 class="media-title" onclick="bukaPlayer(${item.id})">${escapeHtml(item.judul)}</h3>
          <p class="media-creator">Oleh: <strong>${escapeHtml(item.pembuat)}</strong></p>
          <p class="media-desc">${escapeHtml(item.deskripsi || 'Tidak ada deskripsi tambahan.')}</p>
          <div class="media-footer">
            <span class="file-size">${formatUkuran(item.ukuran_file)}</span>
            <div class="card-actions">
              <button class="btn btn-secondary btn-sm" onclick="bukaModalEdit(${item.id})">Edit</button>
              <button class="btn btn-danger btn-sm" onclick="hapusKarya(${item.id})">Hapus</button>
            </div>
          </div>
        </div>
      </article>
    `
    )
    .join('');
}

// Menyesuaikan atribut accept & petunjuk format saat dropdown kategori berubah
function sinkronkanInputFormat() {
  const info = INFO_FORMAT[kategoriInput.value];
  fileInput.accept = info.accept;
  formatHint.textContent = info.hint;
}

function bersihkanLivePreview() {
  if (previewObjectUrl) {
    URL.revokeObjectURL(previewObjectUrl);
    previewObjectUrl = null;
  }
  uploadPreviewBox.innerHTML = '';
  uploadPreviewBox.classList.add('hidden');
}

// Live preview file lokal sebelum tombol Simpan ditekan
fileInput.addEventListener('change', () => {
  bersihkanLivePreview();
  const file = fileInput.files[0];
  if (!file) return;

  previewObjectUrl = URL.createObjectURL(file);
  uploadPreviewBox.classList.remove('hidden');

  if (file.type.startsWith('video/')) {
    uploadPreviewBox.innerHTML = `<video src="${previewObjectUrl}" controls muted autoplay loop></video>`;
  } else if (file.type.startsWith('audio/')) {
    uploadPreviewBox.innerHTML = `<audio src="${previewObjectUrl}" controls></audio>`;
  } else if (file.type.startsWith('image/')) {
    uploadPreviewBox.innerHTML = `<img src="${previewObjectUrl}" alt="Preview" />`;
  } else {
    uploadPreviewBox.textContent = `File dipilih: ${file.name} (${formatUkuran(file.size)})`;
  }
});

kategoriInput.addEventListener('change', sinkronkanInputFormat);

// Buka Modal Mode CREATE
document.getElementById('btnTambah').addEventListener('click', () => {
  mediaForm.reset();
  mediaIdInput.value = '';
  formModalTitle.textContent = 'Upload Karya Baru';
  fileLabel.textContent = 'File Multimedia *';
  fileInput.required = true;
  sinkronkanInputFormat();
  bersihkanLivePreview();
  formModal.classList.remove('hidden');
});

// Buka Modal Mode UPDATE (Edit)
window.bukaModalEdit = function (id) {
  const item = allMedia.find((m) => m.id === id);
  if (!item) return;

  mediaForm.reset();
  bersihkanLivePreview();

  mediaIdInput.value = item.id;
  judulInput.value = item.judul;
  kategoriInput.value = item.kategori;
  pembuatInput.value = item.pembuat;
  deskripsiInput.value = item.deskripsi || '';

  formModalTitle.textContent = 'Edit Data Karya';
  fileLabel.textContent = 'Ganti File Multimedia (Kosongkan jika tidak diganti)';
  fileInput.required = false;
  sinkronkanInputFormat();

  formModal.classList.remove('hidden');
};

function tutupModalForm() {
  bersihkanLivePreview();
  formModal.classList.add('hidden');
}

document.getElementById('btnCloseForm').addEventListener('click', tutupModalForm);
document.getElementById('btnBatalForm').addEventListener('click', tutupModalForm);

// 2. CREATE & 3. UPDATE: Kirim FormData ke Backend
mediaForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = mediaIdInput.value;
  const isEdit = Boolean(id);

  const formData = new FormData();
  // Penting: append kategori sebelum file_media agar Multer membaca kategori lebih dulu!
  formData.append('judul', judulInput.value);
  formData.append('kategori', kategoriInput.value);
  formData.append('pembuat', pembuatInput.value);
  formData.append('deskripsi', deskripsiInput.value);

  if (fileInput.files[0]) {
    formData.append('file_media', fileInput.files[0]);
  }

  btnSimpan.disabled = true;
  btnSimpan.textContent = 'Menyimpan...';

  try {
    const url = isEdit ? `/api/media/${id}` : '/api/media';
    const method = isEdit ? 'PUT' : 'POST';

    const res = await fetch(url, { method, body: formData });
    const hasil = await res.json();

    if (!res.ok) throw new Error(hasil.error || 'Terjadi kesalahan saat menyimpan');

    tutupModalForm();
    await muatDataMedia();
  } catch (err) {
    alert(err.message);
  } finally {
    btnSimpan.disabled = false;
    btnSimpan.textContent = 'Simpan Karya';
  }
});

// 4. DELETE: Hapus karya beserta file fisiknya
window.hapusKarya = async function (id) {
  const item = allMedia.find((m) => m.id === id);
  if (!item) return;

  const yakin = confirm(`Yakin ingin menghapus karya "${item.judul}" beserta file aslinya?`);
  if (!yakin) return;

  try {
    const res = await fetch(`/api/media/${id}`, { method: 'DELETE' });
    const hasil = await res.json();
    if (!res.ok) throw new Error(hasil.error || 'Gagal menghapus data');

    await muatDataMedia();
  } catch (err) {
    alert(err.message);
  }
};

// MODAL PLAYER: Menampilkan karya dalam ukuran penuh + detail metadata
window.bukaPlayer = function (id) {
  const item = allMedia.find((m) => m.id === id);
  if (!item) return;

  const src = encodeURI(item.file_path);
  playerTitle.textContent = item.judul;

  if (item.kategori === 'video' || (item.kategori === 'animasi' && apakahFileVideo(item.file_path, item.tipe_mime))) {
    const loopAttr = item.kategori === 'animasi' ? 'loop' : '';
    playerStage.innerHTML = `<video src="${src}" controls autoplay ${loopAttr}></video>`;
  } else if (item.kategori === 'audio') {
    playerStage.innerHTML = `<audio src="${src}" controls autoplay></audio>`;
  } else {
    playerStage.innerHTML = `<img src="${src}" alt="${escapeHtml(item.judul)}" />`;
  }

  const tanggal = new Date(item.created_at).toLocaleString('id-ID');
  playerMeta.innerHTML = `
    <p><strong>Kategori:</strong> ${item.kategori.toUpperCase()} &nbsp;|&nbsp; <strong>Pembuat:</strong> ${escapeHtml(item.pembuat)}</p>
    <p><strong>Nama File Asli:</strong> ${escapeHtml(item.nama_file_asli)} (${formatUkuran(item.ukuran_file)} - ${escapeHtml(item.tipe_mime)})</p>
    <p><strong>Waktu Upload:</strong> ${tanggal}</p>
    <p style="margin-top:0.5rem;"><strong>Deskripsi:</strong><br/>${escapeHtml(item.deskripsi || '-')}</p>
  `;

  playerModal.classList.remove('hidden');
};

function tutupModalPlayer() {
  // Kosongkan playerStage agar suara video/audio langsung berhenti saat modal ditutup
  playerStage.innerHTML = '';
  playerModal.classList.add('hidden');
}

document.getElementById('btnClosePlayer').addEventListener('click', tutupModalPlayer);

// Event Filter Tab & Pencarian
filterTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;

  document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
  btn.classList.add('active');
  activeKategori = btn.dataset.kategori;
  renderGaleri();
});

searchInput.addEventListener('input', renderGaleri);

// Muat data pertama kali saat halaman dibuka
muatDataMedia();
```

---

## Tahap 7: Upload Karya Kelompok & Siapkan Paket Pengumpulan Lokal

Karena Kakak Aslab meminta **aplikasi berjalan lokal dan di dalamnya sudah terisi karya Animasi, Video, Audio, dan Foto kelompokmu**, ikuti urutan ini setelah website selesai diketik:

### Langkah 7.1 — Upload Keempat Karya Melalui Website
1. Pastikan **XAMPP (Apache & MySQL)** menyala dan jalankan `npm run dev`.
2. Buka http://localhost:3000 di browser.
3. Klik **+ Upload Karya Baru** dan upload seluruh hasil praktikum kelompokmu:
   - **Animasi** (`.gif` / `.webp` / `.mp4` / `.webm`)
   - **Video** (`.mp4` / `.webm`)
   - **Audio** (`.mp3` / `.wav` / `.ogg`)
   - **Foto** (`.jpg` / `.png` / `.webp`)
4. Cek folder `uploads/` di proyekmu — kamu akan melihat semua file tersebut sudah tersimpan rapi di dalam subfolder `animasi/`, `video/`, `audio/`, dan `foto/`!

### Langkah 7.2 — Export Database `.sql` (Wajib Setelah Upload Selesai!)
> [!WARNING]
> Lakukan export `.sql` **setelah** semua karya kelompok selesai di-upload ke website, supaya data baris di file `.sql` sinkron dengan nama file fisik yang ada di dalam folder `uploads/`.

1. Buka http://localhost/phpmyadmin dan klik database **`db_sismul`** di panel kiri.
2. Klik menu **Export** di bagian atas.
3. Pilih format **SQL**, lalu klik **Export / Go**.
4. Simpan file hasil download ke dalam folder proyekmu di: `database/db_sismul.sql`.

### Langkah 7.3 — Pengumpulan ke Google Drive & Link IFLab
- **Untuk Google Drive Kelas**: Kompres folder `UjianSismul` menjadi `.zip` (pastikan folder `uploads/` yang berisi karya dan `database/db_sismul.sql` ikut di dalamnya, namun folder **`node_modules/` sebaiknya dihapus dulu sebelum di-zip** agar ukuran file kecil—cukup jalankan `npm install` jika ingin dibuka kembali). Sertakan juga PDF **Manual Book** kelompok.
- **Untuk Link Project di IFLab**: Kamu bisa meng-upload repository proyek ini ke **GitHub** (atau menyalin link folder project sesuai instruksi kelas IFLab) sehingga Kakak Aslab bisa langsung melihat kode, database `database/db_sismul.sql`, dan sampel karya di `uploads/`.

---

## Tahap 8: Contekan Tanya-Jawab Wawancara Aslab

Pelajari 7 pertanyaan favorit Aslab berikut supaya kelompokmu lancar saat diwawancara:

| Pertanyaan Kakak Aslab | Jawaban Teknis Singkat & Tepat |
| :--- | :--- |
| **1. Jelaskan alur proses saat tombol Simpan Karya diklik!** | Frontend (`app.js`) membungkus teks dan file ke dalam objek `FormData`, lalu mengirim request `POST /api/media` via `fetch()`. Di backend (`server.js`), middleware `Multer` memvalidasi format file dan menyimpannya ke folder `uploads/<kategori>`, lalu `mysql2` menyimpan metadatanya (`judul`, `kategori`, `file_path`, dll.) ke tabel `media` di MySQL XAMPP. |
| **2. Kalau data karya dihapus di website, apakah file di folder `uploads/` ikut terhapus?** | **Ikut terhapus, Kak.** Di endpoint `DELETE /api/media/:id`, kami mengambil `file_path` dari MySQL terlebih dahulu, menghapus file fisiknya menggunakan fungsi `fs.unlinkSync()` di `hapusFileFisik()`, baru menjalankan query `DELETE FROM media WHERE id = ?`. |
| **3. Bagaimana kalau saat Edit Karya saya cuma mau mengganti judul tanpa upload ulang videonya?** | Sudah kami tangani di `PUT /api/media/:id`. Input file saat mode Edit dibuat opsional (`required = false`). Jika `req.file` kosong, backend mempertahankan `file_path` lama dan hanya meng-update metadata teks. Jika `req.file` ada, file lama dihapus lalu diganti file baru. |
| **4. Kenapa kategori Animasi bisa memutar `.gif` sekaligus `.mp4`?** | Di `app.js` ada fungsi `apakahFileVideo()` yang mengecek MIME type dan ekstensi file. Jika file animasi berformat `.mp4`/`.webm`, sistem merender tag HTML5 `<video autoplay loop muted>`, sedangkan jika `.gif`/`.webp` sistem merender tag `<img>`. |
| **5. Kenapa saat mengirim `FormData`, field `kategori` di-append lebih dulu sebelum `file_media`?** | Karena `Multer` memproses stream `multipart/form-data` secara berurutan. Dengan mengirim `kategori` sebelum `file_media`, `req.body.kategori` sudah terbaca saat fungsi `destination` Multer menentukan apakah file harus masuk ke `uploads/animasi`, `video`, `audio`, atau `foto`. |
| **6. Kenapa koneksi database di `server.js` memakai `127.0.0.1`, bukan `localhost`?** | Pada Node.js versi modern (v17 ke atas, termasuk v22) di Windows, `localhost` sering diterjemahkan ke alamat IPv6 (`::1`) lebih dulu, sedangkan MariaDB di XAMPP mendengarkan di IPv4 (`127.0.0.1`). Memakai `127.0.0.1` mencegah error `ECONNREFUSED`. |
| **7. Bagaimana cara mencegah suara video/audio tetap berbunyi setelah popup player ditutup?** | Saat fungsi `tutupModalPlayer()` dipanggil, kami mengosongkan `playerStage.innerHTML = ''`, sehingga elemen `<video>` atau `<audio>` langsung dilepas dari DOM dan pemutaran suara berhenti seketika. |
