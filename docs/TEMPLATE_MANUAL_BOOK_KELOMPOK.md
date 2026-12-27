# Template Manual Book Project — Ujian Praktikum Sistem Multimedia

> [!TIP]
> File ini adalah **kerangka siap isi** untuk memenuhi **Poin 4 Soal Ujian (Manual Book)**. Setelah website dan karya kelompok selesai di-upload, isi bagian bertanda `[...]` bersama anggota kelompokmu, tambahkan screenshot website kalian, lalu simpan/export menjadi **PDF** untuk dikumpulkan ke Google Drive kelas.

---

## SAMPUL & IDENTITAS KELOMPOK

- **Judul Project**: Portal Galeri CRUD Karya Sistem Multimedia
- **Mata Kuliah / Praktikum**: Praktikum Sistem Multimedia
- **Kelas**: `[Isi Kelas, misal: IF-47-XX]`
- **Kelompok**: `[Isi Nomor/Nama Kelompok]`
- **Link Repository / Project (IFLab)**: `[Isi Link GitHub / Link Pengumpulan]`

### Daftar Anggota Kelompok & Pembagian Tugas (Maks. 6 Orang)

| No | Nama Lengkap | NIM | Peran & Kontribusi dalam Project |
| :-: | :--- | :--- | :--- |
| 1 | `[Nama Anggota 1]` | `[NIM]` | Pembuatan Website Backend (`server.js` & Database MySQL XAMPP) |
| 2 | `[Nama Anggota 2]` | `[NIM]` | Pembuatan Website Frontend (`index.html`, `style.css`, `app.js`) |
| 3 | `[Nama Anggota 3]` | `[NIM]` | Pembuatan Karya **Animasi** |
| 4 | `[Nama Anggota 4]` | `[NIM]` | Pembuatan Karya **Video** |
| 5 | `[Nama Anggota 5]` | `[NIM]` | Pembuatan Karya **Audio** |
| 6 | `[Nama Anggota 6]` | `[NIM]` | Pembuatan Karya **Foto** & Penyusunan Manual Book |

---

## BAB 1 — PENDAHULUAN

### 1.1 Deskripsi Singkat Aplikasi
**Portal Karya Multimedia Kelompok** adalah aplikasi berbasis web lokal dengan fitur **CRUD (Create, Read, Update, Delete)** yang dibangun untuk mengelola, menampilkan, dan memutar seluruh hasil karya praktikum Sistem Multimedia dalam satu platform terpadu. Aplikasi ini mendukung empat jenis media utama: **Animasi, Video, Audio, dan Foto**.

### 1.2 Tujuan Pembuatan Project
1. Mengintegrasikan lima materi utama Praktikum Sistem Multimedia (Website, Animasi, Audio, Video, dan Foto) ke dalam satu sistem aplikasi web yang fungsional.
2. Menerapkan pengelolaan data dan file fisik multimedia secara dinamis menggunakan operasi CRUD berbasis JavaScript dan MySQL (XAMPP).
3. Menyediakan antarmuka galeri interaktif untuk memutar audio/video, menampilkan animasi loop, dan melihat detail karya secara langsung di browser.

---

## BAB 2 — SPESIFIKASI TEKNIS & ARSITEKTUR SISTEM

### 2.1 Teknologi & Perangkat Lunak yang Digunakan
- **Frontend**: HTML5 (`<video>`, `<audio>`, `<img>`), CSS3 Grid/Flexbox, Vanilla JavaScript (`Fetch API`, `FormData`, `URL.createObjectURL`).
- **Backend**: Node.js, Express.js, Multer (manajemen upload file `multipart/form-data`), `mysql2` (koneksi database asynchronous).
- **Database Server**: XAMPP (Apache untuk `phpMyAdmin` & MariaDB/MySQL untuk penyimpanan tabel `media`).

### 2.2 Struktur Direktori Proyek
```text
UjianSismul/
├── database/
│   └── db_sismul.sql       # File dump database MySQL beserta data karya yang telah di-upload
├── public/
│   ├── index.html          # Struktur antarmuka halaman utama & modal
│   ├── style.css           # Desain antarmuka responsif
│   └── app.js              # Logika CRUD sisi klien, filter, search, dan media player
├── uploads/
│   ├── animasi/            # Penyimpanan file fisik karya Animasi
│   ├── video/              # Penyimpanan file fisik karya Video
│   ├── audio/              # Penyimpanan file fisik karya Audio
│   └── foto/               # Penyimpanan file fisik karya Foto
├── package.json            # Konfigurasi proyek & dependensi Node.js
└── server.js               # Server Express, konfigurasi Multer, dan REST API CRUD
```

### 2.3 Struktur Tabel Database (`db_sismul.media`)

| Nama Kolom | Tipe Data | Keterangan |
| :--- | :--- | :--- |
| `id` | `INT (PK, AI)` | Penanda unik setiap karya multimedia |
| `judul` | `VARCHAR(150)` | Judul karya yang ditampilkan pada kartu galeri |
| `kategori` | `ENUM` | Kategori materi (`animasi`, `video`, `audio`, `foto`) |
| `pembuat` | `VARCHAR(100)` | Nama anggota pembuat karya |
| `deskripsi` | `TEXT` | Penjelasan konsep karya dan software yang digunakan |
| `nama_file_asli` | `VARCHAR(255)` | Nama asli file saat dipilih dari komputer pengguna |
| `file_path` | `VARCHAR(255)` | Lokasi relatif file di dalam folder `/uploads/<kategori>/` |
| `tipe_mime` | `VARCHAR(100)` | Tipe MIME media (contoh: `video/mp4`, `audio/mpeg`, `image/gif`) |
| `ukuran_file` | `BIGINT` | Ukuran file dalam satuan byte |
| `created_at` | `TIMESTAMP` | Waktu karya pertama kali diunggah |
| `updated_at` | `TIMESTAMP` | Waktu karya terakhir diperbarui |

---

## BAB 3 — DOKUMENTASI KARYA MULTIMEDIA KELOMPOK

*(Bagian ini sangat membantu saat wawancara karena Kakak Aslab sering menanyakan detail teknis masing-masing media yang di-upload.)*

### 3.1 Karya Animasi
- **Judul Karya**: `[Isi Judul Animasi]`
- **Software Pembuat**: `[Misal: Blender / Adobe Animate / After Effects / Canva]`
- **Format & Spesifikasi**: `[Misal: .mp4 atau .gif | Resolusi 1920x1080 | 30 FPS | Durasi 10 detik]`
- **Konsep & Proses Pembuatan**: `[Jelaskan 2-3 kalimat bagaimana animasi dibuat]`

### 3.2 Karya Video
- **Judul Karya**: `[Isi Judul Video]`
- **Software Editing**: `[Misal: Adobe Premiere Pro / CapCut / DaVinci Resolve]`
- **Format & Spesifikasi**: `[Misal: .mp4 (H.264) | Resolusi 1080p | 30 FPS | Durasi 1 menit 30 detik]`
- **Konsep & Proses Pembuatan**: `[Jelaskan 2-3 kalimat pengambilan gambar & proses editing]`

### 3.3 Karya Audio
- **Judul Karya**: `[Isi Judul Audio / Podcast / BGM / Dubbing]`
- **Software Editing**: `[Misal: Audacity / Adobe Audition / FL Studio]`
- **Format & Spesifikasi**: `[Misal: .mp3 atau .wav | Sample Rate 44.1 kHz | Bitrate 192 kbps | Stereo]`
- **Konsep & Proses Pembuatan**: `[Jelaskan proses perekaman suara, noise reduction, dan mixing]`

### 3.4 Karya Foto
- **Judul Karya**: `[Isi Judul Foto]`
- **Perangkat & Software Editing**: `[Misal: Kamera DSLR/Mirrorless/Smartphone + Adobe Lightroom / Photoshop]`
- **Format & Spesifikasi**: `[Misal: .jpg atau .png | Dimensi 3000x2000 px | ISO 200, f/2.8, 1/250s]`
- **Konsep & Proses Pembuatan**: `[Jelaskan teknik komposisi fotografi & color grading yang diterapkan]`

---

## BAB 4 — PANDUAN INSTALASI & MENJALANKAN APLIKASI (LOKAL)

Ikuti langkah berikut untuk menjalankan project ini di komputer lokal:

1. **Prasyarat Sistem**:
   - Pastikan **XAMPP** dan **Node.js** sudah terinstal di komputer.
2. **Menyalakan Database XAMPP**:
   - Buka **XAMPP Control Panel**, lalu klik **Start** pada modul **Apache** dan **MySQL**.
3. **Import Database Beserta Data Karya**:
   - Buka browser ke `http://localhost/phpmyadmin`.
   - Buat database baru bernama **`db_sismul`**.
   - Masuk ke database `db_sismul`, klik menu **Import**, pilih file `database/db_sismul.sql` dari dalam folder proyek, lalu klik **Import / Go**.
4. **Instalasi Dependensi & Menjalankan Server**:
   - Buka terminal di dalam folder proyek `UjianSismul`, lalu jalankan:
     ```powershell
     npm install
     npm start
     ```
5. **Membuka Website**:
   - Buka browser dan akses alamat: `http://localhost:3000`. Seluruh karya Animasi, Video, Audio, dan Foto yang telah di-upload akan langsung tampil di halaman utama.

---

## BAB 5 — PANDUAN PENGGUNAAN FITUR WEBSITE (USER GUIDE)

### 5.1 Melihat, Memfilter, dan Memutar Karya (Read)
1. Pada halaman utama, pengguna dapat melihat ringkasan jumlah karya di bagian atas (Total, Animasi, Video, Audio, Foto).
2. Klik tab kategori (**Semua / Animasi / Video / Audio / Foto**) atau ketik kata kunci di kolom pencarian untuk menyaring karya secara instan.
3. Klik gambar/video pada kartu karya untuk membuka **Modal Media Player** dan melihat pemutar ukuran penuh beserta detail ukuran file, format MIME, dan deskripsi karya.
   - `[Tempelkan Screenshot Halaman Utama & Modal Player di sini]`

### 5.2 Meng-upload Karya Baru (Create)
1. Klik tombol **+ Upload Karya Baru** di pojok kanan atas.
2. Isi **Judul Karya**, pilih **Kategori Materi**, isi **Nama Pembuat**, serta **Deskripsi**.
3. Pilih file multimedia dari komputer. Sistem akan menampilkan **Live Preview** media sebelum diunggah.
4. Klik **Simpan Karya**. File otomatis tersimpan di folder `uploads/<kategori>/` dan tampil di galeri.
   - `[Tempelkan Screenshot Form Upload & Live Preview di sini]`

### 5.3 Mengubah Data atau Mengganti File Karya (Update)
1. Klik tombol **Edit** pada kartu karya yang ingin diubah.
2. Ubah informasi teks (Judul, Kategori, Pembuat, Deskripsi).
3. Apabila ingin mengganti file medianya, pilih file baru pada input file (file lama akan dihapus otomatis oleh server). Jika tidak ingin mengganti file, biarkan input file kosong.
4. Klik **Simpan Karya**.
   - `[Tempelkan Screenshot Form Edit Karya di sini]`

### 5.4 Menghapus Karya Multimedia (Delete)
1. Klik tombol **Hapus** pada kartu karya yang ingin dihapus.
2. Klik **OK** pada kotak konfirmasi.
3. Sistem akan menghapus data dari database MySQL sekaligus menghapus file fisiknya dari folder `uploads/`.
   - `[Tempelkan Screenshot Konfirmasi Hapus di sini]`
