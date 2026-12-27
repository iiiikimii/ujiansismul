# Buku Panduan Ngoding Manual (Super Detail): Website CRUD Multimedia (`frontend` & `backend`)

> **TIPS PENTING SEBELUM MEMBACA:**
> Jika kamu membuka file ini di editor kode dan melihat banyak tanda pagar (`#`) atau bintang (`**`), tekan tombol **`Ctrl` + `Shift` + `V`** di keyboard secara bersamaan. Tampilan akan berubah menjadi halaman buku rapi yang jauh lebih enak dibaca!

---

## Pahami Dulu Secara Sederhana (Tanpa Istilah Rumit!)

Bayangkan website CRUD yang akan kamu buat ini seperti **sebuah Restoran**:

1. **Folder `frontend/` (Ruang Makan & Buku Menu)**:
   - Ini bagian yang dilihat dan diklik oleh pengguna di browser (tombol upload, daftar kartu foto/video/audio/animasi, tombol edit, tombol hapus).
   - Dibuat dengan 3 file: `index.html` (kerangka), `style.css` (warna & desain), dan `app.js` (penggerak tombol).
2. **Folder `backend/` (Dapur & Pelayan)**:
   - Browser tidak boleh langsung mengacak-acak harddisk laptop atau database MySQL. Jadi `frontend` meminta tolong ke `backend`.
   - `backend` yang bertugas menerima file upload, menyimpannya ke folder `backend/uploads/`, dan mencatat datanya ke database MySQL.
3. **XAMPP MySQL (Buku Catatan Gudang)**:
   - Tempat mencatat judul karya, kategori, nama pembuat, deskripsi, dan alamat file-nya di tabel `media` pada database `db_sismul`.

### Peta Struktur Folder Proyek Kita Nanti

Kita memisahkan semuanya dengan sangat rapi agar tidak bercampur aduk:

```text
UjianSismul/                     <-- Folder Utama Proyek kamu
│
├── backend/                     <-- KHUSUS SERVER & DATABASE
│   ├── config/
│   │   └── db.js                <-- File 1: Kabel penghubung ke MySQL XAMPP (15 baris)
│   ├── middleware/
│   │   └── upload.js            <-- File 2: Penjaga format & penyimpan file upload
│   ├── routes/
│   │   └── mediaRoutes.js       <-- File 3: 4 Mesin CRUD (Ambil, Tambah, Edit, Hapus)
│   ├── uploads/                 <-- Tempat file animasi/video/audio/foto tersimpan otomatis
│   ├── package.json             <-- Otomatis muncul saat kita jalankan npm init nanti
│   └── server.js                <-- File 4: Saklar utama penjalan server
│
├── frontend/                    <-- KHUSUS TAMPILAN WEBSITE DI BROWSER
│   ├── css/
│   │   └── style.css            <-- File 6: Desain warna & tata letak website
│   ├── js/
│   │   └── app.js               <-- File 7: Penggerak tombol, filter, & pemutar media
│   └── index.html               <-- File 5: Kerangka halaman website
│
├── database/                    <-- Tempat menaruh file export db_sismul.sql nanti
├── docs/                        <-- Tempat buku panduan ini berada
└── .gitignore                   <-- Agar folder node_modules tidak ikut ter-upload ke GitHub
```

---

## BAB 1 — Menyiapkan Database di XAMPP

> **STATUS LAPTOP KAMU SAAT INI:**
> Saya sudah mengecek XAMPP kamu—database **`db_sismul`** beserta tabel **`media`** di laptopmu **SUDAH BERHASIL DIBUAT DAN 100% BENAR!**
> Kamu **tidak perlu mengulang Bab 1 ini** (cukup pastikan Apache & MySQL di XAMPP tetap menyala hijau, lalu langsung lompat ke **BAB 2**). Langkah di bawah tetap ditulis lengkap jika nanti teman kelompokmu ingin mencoba di laptop lain.

### Langkah 1.1 — Menyalakan XAMPP
1. Tekan tombol **Windows** di keyboard laptop, ketik **`XAMPP`**, lalu buka **XAMPP Control Panel**.
2. Cari baris **Apache** dan baris **MySQL**, lalu klik tombol **Start** di sebelah kanannya.
3. Tunggu sampai tulisan **Apache** dan **MySQL** berubah latar belakangnya menjadi **warna hijau**.

### Langkah 1.2 — Membuat Database `db_sismul` & Tabel `media`
1. Buka browser (Chrome / Edge), ketik alamat `http://localhost/phpmyadmin` lalu tekan `Enter`.
2. Di deretan menu bagian atas layar `phpMyAdmin`, klik tab bertuliskan **SQL**.
3. Copy-paste kode SQL berikut ke dalam kotak putih besar, lalu klik tombol **Go** (atau **Kirim**) di pojok kanan bawah kotak:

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

---

## BAB 2 — Membuat Struktur Folder `backend` & `frontend` (Langkah demi Langkah!)

Sekarang kita mulai dari posisi folder `UjianSismul` yang sudah bersih. Ikuti pelan-pelan dari **Langkah 2.1 sampai 2.5**.

### Langkah 2.1 — Membuka Panel Terminal di Editor
1. Lihat deretan menu paling atas layar editor ini (`File`, `Edit`, `Selection`, `View`, `Go`, `Run`, **`Terminal`**).
2. Klik menu **`Terminal`** -> lalu klik **`New Terminal`** (atau tekan **`Ctrl` + `` ` ``** di keyboard, yaitu tombol di sebelah kiri angka `1`).
3. Di bagian bawah layar akan muncul kotak Terminal dengan tulisan seperti ini:
   ```text
   PS C:\Users\user\Documents\UjianSismul>
   ```

### Langkah 2.2 — Membuat Semua Folder & File Kosong (Pilih Salah Satu Cara!)

Pemula sering tidak sengaja membuat folder baru **nyasar masuk ke dalam folder `docs`**. Agar rapi dan tidak salah tempat, kamu boleh memilih **Cara A (Klik Manual)** atau **Cara B (Perintah Cepat di Terminal)**:

#### Pilihan Cara A: Membuat Manual dengan Klik Mouse di Panel Kiri (Explorer)
1. Lihat panel sebelah kiri (**Explorer**) tempat daftar folder berada.
2. **PENTING:** Klik dulu **area kosong** di bawah folder `docs` supaya folder `docs` tidak sedang tersorot/aktif.
3. Klik ikon **New Folder** (gambar map dengan tanda `+` di samping tulisan `UJIANSISMUL`), lalu buat 3 folder utama satu per satu:
   - `backend`
   - `frontend`
   - `database`
4. Klik folder **`backend`**, lalu di dalamnya klik **New Folder** untuk membuat 4 subfolder:
   - `config`
   - `middleware`
   - `routes`
   - `uploads`
5. Klik folder **`frontend`**, lalu di dalamnya klik **New Folder** untuk membuat 2 subfolder:
   - `css`
   - `js`
6. Sekarang buat **file kosongnya** dengan mengklik folder tujuan terlebih dahulu, lalu klik ikon **New File** (gambar kertas dengan tanda `+`):
   - Klik area kosong paling bawah -> buat file `.gitignore`
   - Klik folder `backend/config` -> buat file `db.js`
   - Klik folder `backend/middleware` -> buat file `upload.js`
   - Klik folder `backend/routes` -> buat file `mediaRoutes.js`
   - Klik folder `backend` -> buat file `server.js`
   - Klik folder `frontend` -> buat file `index.html`
   - Klik folder `frontend/css` -> buat file `style.css`
   - Klik folder `frontend/js` -> buat file `app.js`

#### Pilihan Cara B: Membuat Kerangka Folder & File Kosong via Terminal (Anti Nyasar!)
Kalau kamu takut salah klik folder, copy perintah di bawah ini, paste ke Terminal bawah (`PS C:\Users\user\Documents\UjianSismul>`), lalu tekan `Enter`. *(Perintah ini hanya membuat folder dan file kosong 0 baris, kamu tetap akan mengetik semua kodenya sendiri!)*:

```powershell
mkdir backend\config, backend\middleware, backend\routes, backend\uploads, frontend\css, frontend\js, database -Force; New-Item .gitignore, backend\config\db.js, backend\middleware\upload.js, backend\routes\mediaRoutes.js, backend\server.js, frontend\index.html, frontend\css\style.css, frontend\js\app.js -ItemType File -Force
```

### Langkah 2.3 — Mengisi File `.gitignore` (Supaya GitHub Kamu Tetap Bersih!)
1. Klik file **`.gitignore`** di panel kiri.
2. Ketik 2 baris ini saja:

```text
node_modules/
backend/node_modules/
```

3. Tekan **`Ctrl` + `S`** untuk menyimpan.
   *(Fungsinya: saat kamu upload ke GitHub nanti, ribuan file library `node_modules` tidak ikut membebani GitHub, tetapi karya foto/video/audio/animasi di `backend/uploads/` dan `database/` tetap ikut tersimpan!)*

### Langkah 2.4 — Masuk ke Folder `backend` & Menginstal 3 Library
Perhatikan baik-baik! Kali ini kita menginstal library **di dalam folder `backend`**, bukan di luar!

1. Klik kotak **Terminal** di bagian bawah layar.
2. Ketik perintah ini untuk masuk ke dalam folder `backend`, lalu tekan `Enter`:
   ```powershell
   cd backend
   ```
3. **CEK WAJIB:** Lihat tulisan di sebelah kiri kursor terminalmu sekarang. Pastikan tulisannya sudah berubah menjadi:
   ```text
   PS C:\Users\user\Documents\UjianSismul\backend>
   ```
   *(Harus ada kata `\backend>` di ujungnya!)*
4. Setelah yakin berada di `\backend>`, ketik perintah pertama ini lalu tekan `Enter`:
   ```powershell
   npm init -y
   ```
   *(Ini akan membuat file `package.json` di dalam folder `backend`.)*
5. Lanjut ketik perintah kedua ini lalu tekan `Enter` (tunggu 5–10 detik sampai selesai):
   ```powershell
   npm install express mysql2 multer
   ```

### Langkah 2.5 — Mengatur Tombol Start di `backend/package.json`
1. Di panel kiri, buka folder `backend`, lalu klik file **`package.json`**.
2. Cari bagian `"scripts"` (sekitar baris ke-6) yang awalnya bertuliskan:
   ```json
     "scripts": {
       "test": "echo \"Error: no test specified\" && exit 1"
     },
   ```
3. Ganti bagian `"scripts"` tersebut menjadi seperti ini (hati-hati tanda koma `,` di setelah kurung kurawal `}` jangan sampai terhapus!):
   ```json
     "scripts": {
       "start": "node server.js",
       "dev": "node --watch server.js"
     },
   ```
4. Tekan **`Ctrl` + `S`** untuk menyimpan `package.json`.

---

## BAB 3 — Mengetik Kode `backend/` (4 File Kecil & Rapi)

Sekarang kita akan mengisi 4 file di dalam folder `backend` satu per satu. Jangan lupa selalu tekan **`Ctrl` + `S`** setiap selesai mengetik satu file!

---

### Langkah 3.1 — File 1: `backend/config/db.js` (Kabel ke MySQL XAMPP)

**Tugas file ini:** Hanya satu, yaitu menghubungkan program JavaScript kita ke database `db_sismul` di MySQL XAMPP.

1. Klik file **`backend/config/db.js`** di panel kiri.
2. Ketik (atau salin sambil pahami) 15 baris kode berikut:

```javascript
const mysql = require('mysql2/promise');

// Membuka jalur koneksi ke MySQL XAMPP
const pool = mysql.createPool({
  host: '127.0.0.1',      // Alamat MySQL lokal di laptop
  port: 3306,             // Port standar MySQL di XAMPP
  user: 'root',           // Username standar XAMPP
  password: '',           // Password standar XAMPP memang kosong
  database: 'db_sismul',  // Nama database yang kita buat di phpMyAdmin
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;
```

3. Tekan **`Ctrl` + `S`** untuk menyimpan.

**Penjelasan Mudah untuk Wawancara:**
- `mysql.createPool(...)`: Membuka kolam koneksi ke MySQL supaya server bisa melayani banyak perintah database dengan cepat tanpa buka-tutup koneksi berulang kali.
- `module.exports = pool`: Membagikan koneksi `pool` ini supaya bisa dipakai oleh file `mediaRoutes.js`.

---

### Langkah 3.2 — File 2: `backend/middleware/upload.js` (Penjaga Upload File)

**Tugas file ini:**
1. Memastikan folder `backend/uploads/animasi`, `video`, `audio`, dan `foto` otomatis dibuat.
2. Mengecek apakah format file yang di-upload cocok dengan kategorinya (misalnya jangan sampai pilih kategori `Foto` tapi meng-upload `.mp3`).
3. Memberi nama unik dengan angka waktu (`Date.now()`) di depan nama file supaya kalau ada 2 file bernama `tugas.mp4`, file lama tidak tertimpa.
4. Menyediakan fungsi `hapusFileFisik()` untuk menghapus file dari folder `uploads` saat data karya dihapus atau diganti.

1. Klik file **`backend/middleware/upload.js`** di panel kiri.
2. Ketik kode berikut sampai selesai:

```javascript
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const KATEGORI_VALID = ['animasi', 'video', 'audio', 'foto'];

// Lokasi folder backend/uploads
const UPLOADS_DIR = path.join(__dirname, '..', 'uploads');

// Otomatis membuat folder uploads/animasi, video, audio, foto jika belum ada
KATEGORI_VALID.forEach((kat) => {
  const folderKategori = path.join(UPLOADS_DIR, kat);
  if (!fs.existsSync(folderKategori)) {
    fs.mkdirSync(folderKategori, { recursive: true });
  }
});

// Daftar ekstensi file yang diizinkan untuk tiap kategori
const FORMAT_KATEGORI = {
  animasi: ['.gif', '.webp', '.mp4', '.webm'],
  video: ['.mp4', '.webm', '.ogg', '.mov', '.mkv'],
  audio: ['.mp3', '.wav', '.ogg', '.m4a', '.aac', '.flac'],
  foto: ['.jpg', '.jpeg', '.png', '.webp', '.svg']
};

// Aturan lokasi penyimpanan & penamaan file
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const kat = KATEGORI_VALID.includes(req.body.kategori) ? req.body.kategori : 'foto';
    cb(null, path.join(UPLOADS_DIR, kat));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const namaBersih = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_');
    cb(null, `${Date.now()}-${namaBersih}${ext}`);
  }
});

// Konfigurasi Multer (batas maksimal 200 MB + cek ekstensi)
const upload = multer({
  storage: storage,
  limits: { fileSize: 200 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const kat = req.body.kategori;
    const ext = path.extname(file.originalname).toLowerCase();

    if (!KATEGORI_VALID.includes(kat)) {
      return cb(new Error('Kategori tidak valid!'));
    }

    if (!FORMAT_KATEGORI[kat].includes(ext)) {
      return cb(
        new Error(
          `File ${ext} tidak cocok untuk kategori ${kat}. Gunakan format: ${FORMAT_KATEGORI[kat].join(', ')}`
        )
      );
    }

    cb(null, true);
  }
});

// Fungsi untuk menghapus file asli dari folder backend/uploads saat data dihapus/diganti
function hapusFileFisik(filePathRelatif) {
  if (!filePathRelatif) return;
  const pathBersih = filePathRelatif.replace(/^\/+/, '');
  const fullPath = path.join(__dirname, '..', pathBersih);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
}

module.exports = { upload, hapusFileFisik, KATEGORI_VALID };
```

3. Tekan **`Ctrl` + `S`** untuk menyimpan.

---

### Langkah 3.3 — File 3: `backend/routes/mediaRoutes.js` (4 Mesin CRUD)

**Tugas file ini:** Menjalankan keempat operasi **CRUD** ke tabel `media` di MySQL XAMPP:
1. **READ (`router.get`)**: Mengambil daftar semua karya untuk ditampilkan di galeri.
2. **CREATE (`router.post`)**: Menyimpan karya baru yang di-upload.
3. **UPDATE (`router.put`)**: Mengubah judul/deskripsi/kategori karya (dan mengganti file jika user memilih file baru).
4. **DELETE (`router.delete`)**: Menghapus karya dari database sekaligus menghapus file-nya dari folder `uploads`.

Supaya tidak pusing, ketik isi **`backend/routes/mediaRoutes.js`** secara berurutan dari **Bagian A sampai D** di dalam file yang sama:

#### Bagian A — Memanggil Koneksi Database & Penjaga Upload + Fitur READ (Ambil Data)
Buka **`backend/routes/mediaRoutes.js`**, ketik bagian awal ini:

```javascript
const express = require('express');
const router = express.Router();
const pool = require('../config/db');
const { upload, hapusFileFisik, KATEGORI_VALID } = require('../middleware/upload');

// 1. READ: Mengambil daftar karya dari database MySQL
router.get('/', async (req, res) => {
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
    res.status(500).json({ error: 'Gagal mengambil data dari MySQL: ' + err.message });
  }
});
```

#### Bagian B — Fitur CREATE (Tambah / Upload Karya Baru)
Masih di file **`backend/routes/mediaRoutes.js`**, lanjut ketik tepat di bawah Bagian A:

```javascript
// 2. CREATE: Menyimpan karya baru ke folder uploads & MySQL
router.post('/', upload.single('file_media'), async (req, res) => {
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
```

#### Bagian C — Fitur UPDATE (Edit Karya)
Masih di file **`backend/routes/mediaRoutes.js`**, lanjut ketik di bawah Bagian B:

```javascript
// 3. UPDATE: Mengubah data karya (dan mengganti file jika user memilih file baru)
router.put('/:id', upload.single('file_media'), async (req, res) => {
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

    // Kalau user memilih file baru saat Edit, hapus file lama & pakai file baru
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
```

#### Bagian D — Fitur DELETE (Hapus Karya) & Export Router
Masih di file **`backend/routes/mediaRoutes.js`**, ketik bagian penutup ini di paling bawah, lalu tekan **`Ctrl` + `S`**:

```javascript
// 4. DELETE: Menghapus karya dari MySQL sekaligus menghapus file fisiknya
router.delete('/:id', async (req, res) => {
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

module.exports = router;
```

---

### Langkah 3.4 — File 4: `backend/server.js` (Saklar Utama Server)

**Tugas file ini:** Menyalakan server di `http://localhost:3000`, menghubungkan folder `frontend/` agar tampil di browser, menghubungkan folder `uploads/` agar gambar/video bisa diputar, dan memasang rute `/api/media`.

1. Klik file **`backend/server.js`** di panel kiri.
2. Ketik kode pendek berikut:

```javascript
const express = require('express');
const multer = require('multer');
const path = require('path');
const mediaRoutes = require('./routes/mediaRoutes');

const app = express();
const PORT = 3000;

// Mengizinkan akses antar-port lokal (misalnya jika frontend dibuka via Live Server)
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Menyajikan halaman website dari folder ../frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Menyajikan file multimedia dari folder ./uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Memasang keempat mesin CRUD pada alamat /api/media
app.use('/api/media', mediaRoutes);

// Penangkap pesan error upload (ukuran > 200MB atau salah format file)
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

3. Tekan **`Ctrl` + `S`** untuk menyimpan.

---

### CHECKPOINT UJI COBA BACKEND (Wajib Tes Sekarang!)

Sebelum lanjut mengetik `frontend`, kita buktikan dulu apakah `backend` kamu sudah jalan sempurna:

1. Lihat Terminal bawah. Pastikan tulisannya berada di dalam folder `backend`:
   `PS C:\Users\user\Documents\UjianSismul\backend>`
   *(Jika tulisannya masih `\UjianSismul>`, ketik `cd backend` lalu `Enter`.)*
2. Ketik perintah ini lalu tekan `Enter`:
   ```powershell
   npm run dev
   ```
3. Jika berhasil, di Terminal akan muncul tulisan:
   `Server Sistem Multimedia aktif di http://localhost:3000`
4. Sekarang buka browser (Chrome/Edge) dan ketik alamat ini:
   `http://localhost:3000/api/media`
5. **Tanda Sukses 100%:** Layar browser menampilkan kurung siku kosong **`[]`** tanpa pesan error!
   *(Biarkan terminal itu tetap menyala, tidak usah ditutup! Karena pakai `--watch`, server otomatis menyegarkan diri setiap kamu menyimpan file.)*

#### Kalau Muncul Error di Checkpoint Ini, Cek Tabel Solusi Berikut:
| Pesan Error yang Muncul | Penyebabnya | Solusinya |
| :--- | :--- | :--- |
| `ECONNREFUSED 127.0.0.1:3306` | MySQL di XAMPP belum nyala | Buka XAMPP Control Panel -> klik **Start** pada **MySQL** |
| `Cannot find module './routes/mediaRoutes'` | Nama folder/file salah ketik atau file belum di-Save | Cek ejaan nama file di panel kiri & tekan `Ctrl + S` di semua file |
| `Missing script: "dev"` | Terminal belum masuk ke folder `backend`, atau `package.json` belum di-Save | Ketik `cd backend` di terminal, dan pastikan `backend/package.json` sudah di-Save |

---

## BAB 4 — Mengetik Kode `frontend/` (3 File Tampilan Website)

Sekarang `backend` sudah hidup! Saatnya kita membuat wajah websitenya di folder **`frontend/`**.

---

### Langkah 4.1 — File 5: `frontend/index.html` (Kerangka Halaman Website)

Perhatikan dua baris penghubung di dalam `index.html` ini:
- `<link rel="stylesheet" href="css/style.css" />` (memanggil file desain di `frontend/css/style.css`)
- `<script src="js/app.js"></script>` (memanggil otak tombol di `frontend/js/app.js`)

1. Klik file **`frontend/index.html`** di panel kiri.
2. Ketik kode HTML berikut sampai selesai:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Galeri Sistem Multimedia - CRUD Project</title>
  <link rel="stylesheet" href="css/style.css" />
</head>
<body>
  <!-- BAGIAN 1: Header Judul & Tombol Upload -->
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
    <!-- BAGIAN 2: Kotak Statistik Jumlah Karya -->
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

    <!-- BAGIAN 3: Tombol Filter Kategori & Kotak Pencarian -->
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

    <!-- BAGIAN 4: Tempat Kartu-Kartu Karya Muncul -->
    <section id="mediaGrid" class="media-grid"></section>
    <div id="emptyState" class="empty-state hidden">
      <h3>Belum Ada Karya Multimedia</h3>
      <p>Klik tombol <strong>+ Upload Karya Baru</strong> di kanan atas untuk menambahkan Animasi, Video, Audio, atau Foto kelompokmu.</p>
    </div>
  </main>

  <!-- BAGIAN 5: Popup Modal Form Upload & Edit Karya -->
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
            <!-- PENTING: Pilihan kategori diletakkan di atas input file -->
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

        <!-- Kotak preview media otomatis sebelum klik Simpan -->
        <div id="uploadPreviewBox" class="upload-preview hidden"></div>

        <div class="modal-actions">
          <button type="button" id="btnBatalForm" class="btn btn-secondary">Batal</button>
          <button type="submit" id="btnSimpan" class="btn btn-primary">Simpan Karya</button>
        </div>
      </form>
    </div>
  </div>

  <!-- BAGIAN 6: Popup Modal Pemutar Video/Audio/Foto Ukuran Besar -->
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

  <script src="js/app.js"></script>
</body>
</html>
```

3. Tekan **`Ctrl` + `S`**. Coba buka `http://localhost:3000` di browser — kamu sudah bisa melihat tulisan halaman utamanya (masih putih polos karena `style.css` belum diisi)!

---

### Langkah 4.2 — File 6: `frontend/css/style.css` (Warna & Desain Tampilan)

1. Klik file **`frontend/css/style.css`** di panel kiri.
2. Ketik kode CSS berikut, lalu tekan **`Ctrl` + `S`**:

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

/* Kotak Statistik */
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

/* Filter & Pencarian */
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

/* Grid Kartu Galeri */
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

/* Popup Modal */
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

3. Coba refresh browser di `http://localhost:3000` (`F5`) — sekarang tampilan websitemu langsung berubah jadi tema gelap modern!

---

### Langkah 4.3 — File 7 (Terakhir!): `frontend/js/app.js` (Penggerak Tombol & CRUD)

Sekarang tinggal menghidupkan semua tombolnya! Buka **`frontend/js/app.js`**, lalu ketik **Bagian A sampai D** secara berurutan di dalam file tersebut:

#### Bagian A — Variabel Utama, Deteksi Alamat Backend, & Fungsi Bantuan
```javascript
// Otomatis mengarah ke http://localhost:3000 walaupun dibuka lewat Live Server
const API_ORIGIN = window.location.port === '3000' ? '' : 'http://localhost:3000';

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

// Mengambil elemen-elemen HTML berdasarkan ID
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

// Mengamankan teks judul/deskripsi agar tidak merusak tag HTML
function escapeHtml(teks) {
  return String(teks || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// Mengubah angka byte menjadi KB atau MB yang mudah dibaca
function formatUkuran(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
}

// Mengecek apakah file merupakan format video (.mp4/.webm/dll)
function apakahFileVideo(filePath, tipeMime) {
  if (tipeMime && tipeMime.startsWith('video/')) return true;
  return /\.(mp4|webm|ogg|mov|mkv)$/i.test(filePath || '');
}
```

#### Bagian B — Menampilkan Kartu Galeri & Mengambil Data dari Backend (READ)
Lanjut ketik di bawah Bagian A:

```javascript
// Membuat tampilan gambar/video/audio kecil pada kartu galeri
function buatThumbnailKartu(item) {
  const src = `${API_ORIGIN}${encodeURI(item.file_path)}`;

  if (item.kategori === 'animasi') {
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

  return `
    <img src="${src}" alt="${escapeHtml(item.judul)}" loading="lazy" />
    <span class="play-hint">Perbesar Foto</span>
  `;
}

// Meminta data karya ke backend (GET /api/media)
async function muatDataMedia() {
  try {
    const res = await fetch(`${API_ORIGIN}/api/media`);
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Gagal memuat data');

    allMedia = data;
    perbaruiStatistik();
    renderGaleri();
  } catch (err) {
    alert('Pastikan server backend sudah menyala (npm run dev). Detail: ' + err.message);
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
```

#### Bagian C — Live Preview File & Form Tambah / Edit Karya (CREATE & UPDATE)
Lanjut ketik di bawah Bagian B:

```javascript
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

// Menampilkan preview file begitu dipilih dari laptop (sebelum tombol Simpan diklik)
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

// Ketika tombol "+ Upload Karya Baru" diklik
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

// Ketika tombol "Edit" pada salah satu kartu diklik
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
  fileLabel.textContent = 'Ganti File Multimedia (Kosongkan jika tidak ingin mengganti file)';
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

// Mengirim data form ke Backend saat tombol "Simpan Karya" diklik
mediaForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = mediaIdInput.value;
  const isEdit = Boolean(id);

  const formData = new FormData();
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
    const url = isEdit ? `${API_ORIGIN}/api/media/${id}` : `${API_ORIGIN}/api/media`;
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
```

#### Bagian D — Hapus Karya (DELETE), Popup Media Player, & Filter Tab
Lanjut ketik bagian terakhir ini di bawah Bagian C, lalu tekan **`Ctrl` + `S`**:

```javascript
// Menghapus karya saat tombol "Hapus" diklik
window.hapusKarya = async function (id) {
  const item = allMedia.find((m) => m.id === id);
  if (!item) return;

  const yakin = confirm(`Yakin ingin menghapus karya "${item.judul}" beserta file aslinya?`);
  if (!yakin) return;

  try {
    const res = await fetch(`${API_ORIGIN}/api/media/${id}`, { method: 'DELETE' });
    const hasil = await res.json();
    if (!res.ok) throw new Error(hasil.error || 'Gagal menghapus data');

    await muatDataMedia();
  } catch (err) {
    alert(err.message);
  }
};

// Membuka popup pemutar ukuran besar saat kartu diklik
window.bukaPlayer = function (id) {
  const item = allMedia.find((m) => m.id === id);
  if (!item) return;

  const src = `${API_ORIGIN}${encodeURI(item.file_path)}`;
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
  playerStage.innerHTML = '';
  playerModal.classList.add('hidden');
}

document.getElementById('btnClosePlayer').addEventListener('click', tutupModalPlayer);

// Mengaktifkan tab filter Semua / Animasi / Video / Audio / Foto
filterTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab');
  if (!btn) return;

  document.querySelectorAll('.tab').forEach((t) => t.classList.remove('active'));
  btn.classList.add('active');
  activeKategori = btn.dataset.kategori;
  renderGaleri();
});

searchInput.addEventListener('input', renderGaleri);

// Langsung ambil data saat halaman pertama kali dibuka
muatDataMedia();
```

---

### CHECKPOINT UJI COBA WEBSITE LENGKAP!

1. Pastikan XAMPP (**Apache** & **MySQL**) hijau, dan di Terminal `backend` server masih jalan (`npm run dev`).
2. Buka browser ke `http://localhost:3000` lalu tekan **`Ctrl` + `F5`** (refresh penuh).
3. Klik tombol **`+ Upload Karya Baru`** di pojok kanan atas -> Popup form akan terbuka!
4. Coba pilih 1 file foto atau video dari laptopmu -> Lihat kotak **Live Preview** otomatis muncul!
5. Isi Judul, Kategori, Pembuat, lalu klik **Simpan Karya** -> Karya langsung muncul di galeri, bisa difilter, diputar dalam ukuran besar, di-Edit, dan di-Hapus!

---

## BAB 5 — Mengisi Karya Kelompok & Persiapan Pengumpulan ke Aslab

Sesuai permintaan Kakak Aslab (*"lokal dan di dalamnya sudah ada animasi, video, audio, dan foto yang akan saya upload"*), lakukan langkah akhir ini setelah semua karya kelompokmu siap:

1. **Upload Semua Karya Kelompok lewat Website (`http://localhost:3000`)**:
   - Upload karya **Animasi**, **Video**, **Audio**, dan **Foto** kelompokmu menggunakan tombol `+ Upload Karya Baru`.
   - Otomatis semua file aslinya akan tersimpan rapi di dalam `backend/uploads/animasi/`, `video/`, `audio/`, dan `foto/`.
2. **Export Database `.sql` ke Folder `database/`**:
   - Buka `http://localhost/phpmyadmin`.
   - Klik database **`db_sismul`** di menu sebelah kiri.
   - Klik tab **`Export`** di menu atas -> klik tombol **`Export`** (atau **`Go`**).
   - Pindahkan/simpan file hasil download tadi ke dalam folder proyekmu dengan nama:
     `database/db_sismul.sql`
3. **Simpan ke GitHub (Untuk Link di IFLab) & ZIP (Untuk Google Drive Kelas)**:
   - Karena kita sudah membuat `.gitignore`, folder `backend/node_modules` yang berat tidak akan ikut ke GitHub, sedangkan kode `frontend/`, `backend/`, karya di `backend/uploads/`, dan `database/db_sismul.sql` semuanya ikut tersimpan lengkap!
   - Jika ingin membuat file `.zip` untuk Google Drive kelas, kompres folder `UjianSismul` (hapus dulu `backend/node_modules` sebelum di-zip supaya ukurannya ringan; nanti tinggal jalankan `cd backend` lalu `npm install` dan `npm start`).

---

## BAB 6 — Contekan Tanya-Jawab Wawancara Kakak Aslab

Pelajari jawaban singkat ini sesuai struktur `frontend/` dan `backend/` yang sudah kamu bangun:

1. **"Jelaskan pembagian struktur folder project kelompok kalian!"**
   > "Kami memisahkan project menjadi dua bagian utama yang bersih, Kak: **`frontend/`** berisi antarmuka pengguna (`index.html`, `css/style.css`, dan `js/app.js`), sedangkan **`backend/`** dibangun secara modular menjadi `config/db.js` (koneksi MySQL XAMPP), `middleware/upload.js` (validasi & penyimpanan file Multer ke `backend/uploads/`), `routes/mediaRoutes.js` (endpoint REST API CRUD), dan `server.js` sebagai entry point Express."
2. **"Bagaimana `frontend` dan `backend` saling berkomunikasi?"**
   > "`frontend/js/app.js` mengirim HTTP Request asynchronous menggunakan `fetch()` ke endpoint `/api/media` di `backend`: method `GET` untuk membaca data, `POST` dengan `FormData` untuk upload karya baru, `PUT` untuk edit karya, dan `DELETE` untuk menghapus karya tanpa perlu me-reload halaman."
3. **"Kalau karya dihapus dari website, apakah file di `backend/uploads/` ikut terhapus?"**
   > "Ikut terhapus, Kak. Di `backend/routes/mediaRoutes.js` bagian `router.delete('/:id')`, kami mengambil `file_path` dari database dulu, memanggil `hapusFileFisik()` dari `middleware/upload.js` yang menjalankan `fs.unlinkSync()`, baru menghapus baris datanya di MySQL."
4. **"Bagaimana kalau saat Edit Karya saya hanya mau mengubah judulnya tanpa upload ulang file videonya?"**
   > "Di `router.put('/:id')`, input file bersifat opsional. Jika `req.file` kosong, backend mempertahankan `file_path` file lama di MySQL dan hanya meng-update teks judul/deskripsi/pembuat. Jika `req.file` diisi file baru, file lama dihapus otomatis lalu diganti file baru."
5. **"Kenapa kategori Animasi di website kalian bisa memutar `.gif` sekaligus `.mp4`?"**
   > "Di `frontend/js/app.js` ada fungsi `apakahFileVideo()` yang memeriksa tipe MIME dan ekstensi file. Jika animasi berformat `.mp4`/`.webm`, kami merender tag `<video autoplay loop muted>`, sedangkan jika `.gif`/`.webp` kami merender tag `<img>`."
