# Portal Karya Multimedia Kelompok — Website CRUD Sistem Multimedia

**Aplikasi Web Galeri CRUD untuk Pengelolaan Karya Animasi, Video, Audio, dan Foto**  
**Ujian Praktikum Sistem Multimedia — Universitas Gunadarma (Kelas 4IA15)**

![Node.js](https://img.shields.io/badge/Node.js-v22_LTS-339933?logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-5.3.0-000000?logo=express&logoColor=white)
![Multer](https://img.shields.io/badge/Multer-2.5.0-FF6600)
![MySQL](https://img.shields.io/badge/MySQL_%2F_MariaDB-XAMPP_3306-4479A1?logo=mysql&logoColor=white)
![Vanilla JS](https://img.shields.io/badge/Frontend-HTML5_%7C_CSS3_%7C_Vanilla_JS-F7DF1E?logo=javascript&logoColor=black)

---

## Daftar Isi
1. [Deskripsi Proyek & Cakupan Materi Praktikum](#1-deskripsi-proyek--cakupan-materi-praktikum)
2. [Pratinjau Antarmuka Aplikasi](#2-pratinjau-antarmuka-aplikasi)
3. [Fitur Utama (Full CRUD + Multimedia Player)](#3-fitur-utama-full-crud--multimedia-player)
4. [Arsitektur Sistem & Struktur Direktori](#4-arsitektur-sistem--struktur-direktori)
5. [Spesifikasi Kategori & Format File Multimedia](#5-spesifikasi-kategori--format-file-multimedia)
6. [Skema Basis Data MySQL (`db_sismul.media`)](#6-skema-basis-data-mysql-db_sismulmedia)
7. [Dokumentasi REST API (`/api/media`)](#7-dokumentasi-rest-api-apimedia)
8. [Panduan Instalasi & Menjalankan Aplikasi Lokal](#8-panduan-instalasi--menjalankan-aplikasi-lokal)
9. [Prosedur Pengumpulan Karya Kelompok & Backup SQL](#9-prosedur-pengumpulan-karya-kelompok--backup-sql)
10. [Dokumen Manual Book & Panduan Pengembangan](#10-dokumen-manual-book--panduan-pengembangan)
11. [Penanganan Kendala Teknis (Troubleshooting)](#11-penanganan-kendala-teknis-troubleshooting)

---

## 1. Deskripsi Proyek & Cakupan Materi Praktikum

**Portal Karya Multimedia Kelompok** adalah aplikasi berbasis web lokal dengan arsitektur terpisah antara **`frontend/`** dan **`backend/`** yang dibangun untuk memenuhi **Ujian Praktikum Sistem Multimedia (Project + Wawancara)**. Proyek ini mengintegrasikan kelima materi utama praktikum dalam satu sistem fungsional:

| No | Materi Praktikum | Implementasi di Dalam Proyek |
| :-: | :--- | :--- |
| 1 | **Pembuatan Website** | Aplikasi web CRUD responsif berbasis HTML5, CSS3 Grid/Flexbox, Vanilla JavaScript (`Fetch API`), Node.js/Express.js, dan MySQL (XAMPP). |
| 2 | **Animasi** | Pengunggahan dan pemutaran otomatis (*autoplay loop*) karya animasi berformat `.gif`, `.webp`, `.mp4`, maupun `.webm`. |
| 3 | **Video** | Pengunggahan, pratinjau frame awal, dan pemutaran karya video beresolusi tinggi (`.mp4`, `.webm`, `.ogg`, `.mov`, `.mkv`) hingga 200 MB. |
| 4 | **Audio** | Pengunggahan dan pemutaran karya audio (`.mp3`, `.wav`, `.ogg`, `.m4a`, `.aac`, `.flac`) baik langsung pada kartu galeri maupun pada *Modal Media Player*. |
| 5 | **Foto** | Pengunggahan, tampilan thumbnail proporsional, dan perbesaran karya fotografi digital (`.jpg`, `.jpeg`, `.png`, `.webp`, `.svg`). |

### Identitas Kelompok Penyusun (Kelas 4IA15)
- **Kimi Sholihudin Sha Jahan Bashori** (`50423698`)
- **Farel Dhiyas Ulhaq** (`50423467`)
- **Fajar Daffa Desprihandika** (`50423442`)
- **Feriyan Eka Nanda** (`50423500`)
- *(Tambahkan Anggota 5 & 6 apabila kelompok beranggotakan hingga 6 mahasiswa)*

---

## 2. Pratinjau Antarmuka Aplikasi

### Galeri Utama Empat Kategori Multimedia
![Galeri Empat Kategori](docs/manualbook/assets/gambar3_galeri_empat_kategori.png)

### Formulir Upload Karya Baru dengan Fitur *Live Preview*
![Form Upload dan Live Preview](docs/manualbook/assets/gambar2_form_upload_preview.png)

### *Modal Media Player* Ukuran Penuh & Rincian Metadata
![Modal Media Player](docs/manualbook/assets/gambar4_modal_media_player.png)

---

## 3. Fitur Utama (Full CRUD + Multimedia Player)

- **Create (Unggah Karya + Live Preview Lokal)**:
  - Mengunggah karya baru lengkap dengan *Judul Karya*, *Kategori Materi*, *Nama Pembuat/Anggota*, *Deskripsi & Tools Pembuatan*, serta berkas fisik hingga **200 MB**.
  - Dilengkapi **Live Preview** berbasis `URL.createObjectURL()` sehingga video, animasi, audio, maupun foto dapat diperiksa terlebih dahulu sebelum tombol **Simpan Karya** ditekan.
  - Penamaan file di server dibuat unik menggunakan *timestamp* (`Date.now()`) dan disimpan rapi ke dalam subfolder kategori (`backend/uploads/animasi`, `video`, `audio`, `foto`).
- **Read (Statistik Real-Time, Filter Kategori, Pencarian, & Modal Player)**:
  - **5 Kartu Statistik Real-Time** yang menghitung jumlah *Total Karya*, *Animasi*, *Video*, *Audio*, dan *Foto* secara otomatis.
  - **Filter Tab Instan** (`Semua`, `Animasi`, `Video`, `Audio`, `Foto`) dan **Kotak Pencarian Real-Time** berdasarkan judul, pembuat, maupun deskripsi tanpa *reload* halaman.
  - **Pemutar Multi-Format Cerdas**: membedakan karya animasi berformat gambar (`.gif`/`.webp`) dan video (`.mp4`/`.webm`), menyediakan kontrol audio langsung di kartu, serta menghentikan suara otomatis saat modal ditutup.
- **Update (Edit Metadata & Ganti File Opsional)**:
  - Memperbarui judul, kategori, pembuat, dan deskripsi karya tanpa wajib mengunggah ulang file media.
  - Apabila pengguna memilih file pengganti baru saat mode Edit, server secara otomatis menghapus file fisik lama (`fs.unlinkSync`) dan menggantinya dengan file baru.
- **Delete (Konfirmasi Hapus & Auto-Cleanup Storage)**:
  - Dilengkapi dialog konfirmasi sebelum penghapusan.
  - Menghapus rekaman metadata dari tabel `media` di MySQL **sekaligus** menghapus file fisiknya dari folder `backend/uploads/` sehingga tidak meninggalkan *orphan files* (file sampah).

---

## 4. Arsitektur Sistem & Struktur Direktori

```mermaid
flowchart LR
    subgraph Frontend["Frontend (Browser Client)"]
        HTML["frontend/index.html"]
        CSS["frontend/css/style.css"]
        JS["frontend/js/app.js (Fetch API & FormData)"]
    end

    subgraph Backend["Backend (Node.js + Express 5)"]
        SRV["backend/server.js (Port 3000)"]
        RTR["backend/routes/mediaRoutes.js"]
        UPL["backend/middleware/upload.js (Multer)"]
        DBC["backend/config/db.js (mysql2 Pool)"]
    end

    subgraph Storage["Penyimpanan Lokal & XAMPP"]
        DIR["backend/uploads/{animasi,video,audio,foto}"]
        SQL[("XAMPP MySQL 3306\ndb_sismul.media")]
    end

    HTML --- CSS
    HTML --- JS
    JS <-->|"GET / POST / PUT / DELETE\n/api/media"| SRV
    SRV --> RTR
    RTR --> UPL
    RTR --> DBC
    UPL <-->|"Simpan & Unlink File"| DIR
    DBC <-->|"Parameterized SQL"| SQL
```

### Struktur Folder Lengkap
```text
UjianSismul/
├── backend/                                      # Lapisan Server, REST API & Penyimpanan File
│   ├── config/
│   │   └── db.js                                 # Konfigurasi Connection Pool MySQL XAMPP (127.0.0.1:3306)
│   ├── middleware/
│   │   └── upload.js                             # Validasi ekstensi Multer, diskStorage per kategori & hapusFileFisik()
│   ├── routes/
│   │   └── mediaRoutes.js                        # Endpoint CRUD: GET, POST, PUT /:id, DELETE /:id
│   ├── uploads/                                  # Penyimpanan file fisik otomatis per kategori materi
│   │   ├── animasi/
│   │   ├── video/
│   │   ├── audio/
│   │   └── foto/
│   ├── package.json                              # Konfigurasi paket & script npm (start, dev)
│   └── server.js                                 # Entry point Express (port 3000), static files, CORS & error handler
│
├── frontend/                                     # Lapisan Antarmuka Pengguna (Client-Side)
│   ├── css/
│   │   └── style.css                             # Desain studio gelap responsif & warna badge kategori
│   ├── js/
│   │   └── app.js                                # Logika Fetch API CRUD, live preview, filter, search & media player
│   └── index.html                                # Halaman utama galeri, Modal Form Upload/Edit & Modal Player
│
├── database/                                     # Penyimpanan Dump Basis Data MySQL
│   └── db_sismul.sql                             # Hasil export database beserta data karya kelompok dari phpMyAdmin
│
├── docs/                                         # Dokumentasi Proyek & Manual Book Ujian
│   ├── manualbook/
│   │   ├── Manual_Book_Portal_Karya_Multimedia.docx        # Manual Book resmi siap cetak/PDF (Format Word)
│   │   ├── MANUAL_BOOK_PORTAL_KARYA_MULTIMEDIA.md          # Manual Book versi Markdown untuk GitHub
│   │   └── assets/                                         # Ilustrasi tangkapan layar antarmuka aplikasi
│   └── BUKU_PANDUAN_NGODING_MANUAL.md            # Buku panduan belajar pembuatan kode langkah demi langkah
│
├── .gitignore                                    # Mengabaikan node_modules/ dan file sementara Word (~$*)
└── README.md                                     # Dokumentasi utama repositori proyek
```

---

## 5. Spesifikasi Kategori & Format File Multimedia

Sistem menerapkan validasi ganda (atribut `accept` dinamis di `frontend/js/app.js` dan `fileFilter` Multer di `backend/middleware/upload.js`) dengan batas ukuran maksimal **200 MB** per file:

| Kategori | Warna Badge | Ekstensi File yang Diizinkan | Folder Penyimpanan | Komponen Pemutar HTML5 |
| :--- | :--- | :--- | :--- | :--- |
| **Animasi** | Ungu (`#A855F7`) | `.gif`, `.webp`, `.mp4`, `.webm` | `backend/uploads/animasi/` | `<video autoplay loop muted>` (untuk video) atau `<img>` (untuk GIF/WebP) |
| **Video** | Merah (`#F43F5E`) | `.mp4`, `.webm`, `.ogg`, `.mov`, `.mkv` | `backend/uploads/video/` | `<video controls>` dengan pratinjau frame `#t=0.5` |
| **Audio** | Hijau (`#10B981`) | `.mp3`, `.wav`, `.ogg`, `.m4a`, `.aac`, `.flac` | `backend/uploads/audio/` | `<audio controls>` langsung di kartu & di Modal Player |
| **Foto** | Biru (`#0EA5E9`) | `.jpg`, `.jpeg`, `.png`, `.webp`, `.svg` | `backend/uploads/foto/` | `<img loading="lazy">` dengan tampilan resolusi penuh di Modal |

---

## 6. Skema Basis Data MySQL (`db_sismul.media`)

Jalankan perintah SQL berikut pada tab **SQL** di `http://localhost/phpmyadmin` apabila memulai dari basis data kosong (atau langsung *Import* berkas `database/db_sismul.sql` jika sudah tersedia):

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

### Rincian Kolom Tabel `media`
| Kolom | Tipe SQL | Constraint | Fungsi |
| :--- | :--- | :--- | :--- |
| `id` | `INT(11)` | `PK, AUTO_INCREMENT` | ID unik untuk setiap karya yang diunggah |
| `judul` | `VARCHAR(150)` | `NOT NULL` | Judul karya multimedia |
| `kategori` | `ENUM` | `NOT NULL` | Nilai kategori: `'animasi'`, `'video'`, `'audio'`, atau `'foto'` |
| `pembuat` | `VARCHAR(100)` | `NOT NULL` | Nama anggota kelompok pembuat karya |
| `deskripsi` | `TEXT` | `NULLABLE` | Konsep karya serta software pembuat (Blender, Premiere Pro, Audacity, Lightroom, dll.) |
| `nama_file_asli` | `VARCHAR(255)` | `NOT NULL` | Nama file asli dari komputer pengunggah |
| `file_path` | `VARCHAR(255)` | `NOT NULL` | Path relatif file untuk diakses browser (contoh: `/uploads/animasi/1735280000-intro.mp4`) |
| `tipe_mime` | `VARCHAR(100)` | `NOT NULL` | Tipe MIME berkas (contoh: `video/mp4`, `image/gif`, `audio/mpeg`, `image/jpeg`) |
| `ukuran_file` | `BIGINT(20)` | `NOT NULL` | Ukuran berkas dalam satuan byte |
| `created_at` | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Waktu karya pertama kali diunggah |
| `updated_at` | `TIMESTAMP` | `ON UPDATE CURRENT_TIMESTAMP` | Waktu terakhir informasi/berkas karya diperbarui |

---

## 7. Dokumentasi REST API (`/api/media`)

Seluruh endpoint dilayani oleh `backend/routes/mediaRoutes.js` pada `http://localhost:3000/api/media`:

| Method | Endpoint | Content-Type | Deskripsi & Parameter |
| :---: | :--- | :--- | :--- |
| `GET` | `/api/media` | `application/json` | Mengambil seluruh daftar karya terurut dari terbaru (`created_at DESC`). Mendukung query opsional `?kategori=animasi` dan `?search=kata_kunci`. |
| `POST` | `/api/media` | `multipart/form-data` | Mengunggah karya baru. Field wajib: `judul`, `kategori`, `pembuat`, `file_media`. Field opsional: `deskripsi`. *(Pastikan field `kategori` dikirim sebelum `file_media`.)* |
| `PUT` | `/api/media/:id` | `multipart/form-data` | Memperbarui karya berdasarkan `id`. Field `file_media` bersifat opsional; jika diisi, file lama otomatis dihapus dari `backend/uploads/`. |
| `DELETE` | `/api/media/:id` | `application/json` | Menghapus baris karya dari MySQL sekaligus menghapus file fisiknya di `backend/uploads/`. |

---

## 8. Panduan Instalasi & Menjalankan Aplikasi Lokal

### Prasyarat
- **XAMPP** (dengan modul **Apache** & **MySQL/MariaDB** pada port `3306`)
- **Node.js** versi 18+ / v22 LTS beserta **npm**

### Langkah 1 — Clone Repositori (Jika Mengunduh dari GitHub)
```powershell
git clone https://github.com/iiiikimii/ujiansismul.git
cd ujiansismul
```

### Langkah 2 — Aktifkan XAMPP & Siapkan Database `db_sismul`
1. Buka **XAMPP Control Panel**, klik **Start** pada **Apache** dan **MySQL** hingga berwarna hijau.
2. Buka browser ke `http://localhost/phpmyadmin`.
3. Buat database baru bernama **`db_sismul`**.
4. Jika file `database/db_sismul.sql` sudah tersedia, buka tab **Import**, pilih `database/db_sismul.sql`, lalu klik **Import / Go**. Jika belum tersedia, jalankan query SQL pada [Bagian 6](#6-skema-basis-data-mysql-db_sismulmedia) di tab **SQL**.

### Langkah 3 — Instalasi Dependensi & Menjalankan Server `backend`
```powershell
cd backend
npm install
npm run dev
```
*(Gunakan `npm start` untuk menjalankan tanpa mode `--watch`.)*

### Langkah 4 — Buka Aplikasi di Browser
Kunjungi alamat berikut di Google Chrome / Microsoft Edge:
- **Halaman Utama Portal Galeri**: http://localhost:3000
- **Cek Data JSON API**: http://localhost:3000/api/media

---

## 9. Prosedur Pengumpulan Karya Kelompok & Backup SQL

Agar proyek yang dikumpulkan secara lokal ke Kakak Aslab / Google Drive / IFLab sudah langsung berisi karya **Animasi, Video, Audio, dan Foto** kelompok:

1. Jalankan website (`http://localhost:3000`) dan **unggah seluruh karya kelompok** melalui tombol **`+ Upload Karya Baru`**.
2. Pastikan file fisik karya sudah masuk di dalam `backend/uploads/animasi/`, `video/`, `audio/`, dan `foto/`.
3. Buka `http://localhost/phpmyadmin` -> klik database **`db_sismul`** -> klik menu **Export** -> pilih format **SQL** -> klik **Export / Go**.
4. Simpan hasil unduhan tersebut ke lokasi **`database/db_sismul.sql`** di dalam proyek ini.
5. Untuk pengumpulan ke **GitHub (Link IFLab)**:
   ```powershell
   git add .
   git commit -m "Upload karya kelompok dan update database db_sismul.sql"
   git push
   ```
   *(File `.gitignore` sudah memastikan `backend/node_modules/` tidak ikut ter-push, sedangkan karya di `backend/uploads/` dan `database/db_sismul.sql` tetap tersimpan lengkap.)*
6. Untuk pengumpulan **ZIP ke Google Drive Kelas**: hapus folder `backend/node_modules` terlebih dahulu sebelum mengompres folder proyek menjadi `.zip` agar ukuran arsip ringan, lalu sertakan PDF Manual Book dari `docs/manualbook/`.

---

## 10. Dokumen Manual Book & Panduan Pengembangan

Seluruh dokumentasi pendukung tersedia di dalam folder `docs/`:
- **Manual Book Resmi (Microsoft Word `.docx` — siap edit & cetak ke PDF)**: [`docs/manualbook/Manual_Book_Portal_Karya_Multimedia.docx`](docs/manualbook/Manual_Book_Portal_Karya_Multimedia.docx)
- **Manual Book Resmi (Versi Markdown GitHub)**: [`docs/manualbook/MANUAL_BOOK_PORTAL_KARYA_MULTIMEDIA.md`](docs/manualbook/MANUAL_BOOK_PORTAL_KARYA_MULTIMEDIA.md)
- **Buku Panduan Belajar Ngoding Bertahap**: [`docs/BUKU_PANDUAN_NGODING_MANUAL.md`](docs/BUKU_PANDUAN_NGODING_MANUAL.md)

---

## 11. Penanganan Kendala Teknis (Troubleshooting)

| Gejala / Pesan Error | Penyebab | Solusi |
| :--- | :--- | :--- |
| `ECONNREFUSED 127.0.0.1:3306` | Modul MySQL pada XAMPP belum dinyalakan | Buka XAMPP Control Panel lalu klik **Start** pada baris **MySQL** hingga hijau. |
| `Unknown database 'db_sismul'` | Database `db_sismul` belum dibuat di MySQL lokal | Buka `http://localhost/phpmyadmin`, buat database `db_sismul`, lalu jalankan SQL tabel `media` atau import `database/db_sismul.sql`. |
| `Access denied for user 'root'@'localhost'` | MySQL lokal menggunakan password pada akun `root` | Sesuaikan nilai `password` pada `backend/config/db.js`. |
| `File .xxx tidak cocok untuk kategori ...` | Ekstensi berkas tidak sesuai dengan dropdown kategori yang dipilih | Pilih kategori yang cocok dengan format berkas (lihat tabel pada Bagian 5). |
| `Ukuran file terlalu besar! Maksimal 200 MB.` | File video melebihi batas 200 MB | Kompres video menggunakan HandBrake (H.264 1080p) atau naikkan `limits.fileSize` pada `backend/middleware/upload.js`. |
