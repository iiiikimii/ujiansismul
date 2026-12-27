# MANUAL BOOK — Aplikasi Portal Karya Multimedia (Multimedia CRUD Gallery System)

**UNIVERSITAS GUNADARMA — KELAS 4IA15**  
*Panduan Resmi Instalasi, Operasional CRUD, Arsitektur Client-Server, dan Pemeliharaan Aplikasi*  
**Ujian Praktikum Sistem Multimedia • Program Studi S1 Teknik Informatika**

> **Catatan:** Versi dokumen resmi Microsoft Word (`.docx`) dengan tata letak sampul, penomoran halaman, dan gaya tabel resmi tersedia pada berkas [`Manual_Book_Portal_Karya_Multimedia.docx`](Manual_Book_Portal_Karya_Multimedia.docx) di folder yang sama.

---

## INFORMASI DOKUMEN

Dokumen ini merupakan Manual Book resmi **Aplikasi Portal Karya Multimedia (Multimedia CRUD Gallery System)**. Tabel berikut merangkum identitas dokumen, tim penyusun kelompok, ruang lingkup materi praktikum, arsitektur teknologi client-server, serta riwayat revisi dokumen.

| Komponen | Keterangan |
| :--- | :--- |
| **Nama Dokumen** | Manual Book Aplikasi Portal Karya Multimedia (Multimedia CRUD Gallery System) |
| **Jenis Dokumen** | Manual Book — Panduan Instalasi, Operasional CRUD & Pemeliharaan Aplikasi |
| **Versi Dokumen** | 1.0 |
| **Tanggal Pembuatan** | 27 Desember 2026 |
| **Status Dokumen** | Final — Dokumen Ujian Praktikum Sistem Multimedia |
| **Institusi / Kelas** | Universitas Gunadarma — S1 Teknik Informatika (Kelas 4IA15) |
| **Disusun oleh (Kelompok)** | 1. Kimi Sholihudin Sha Jahan Bashori (50423698)<br>2. Farel Dhiyas Ulhaq (50423467)<br>3. Fajar Daffa Desprihandika (50423442)<br>4. Feriyan Eka Nanda (50423500)<br>5. *[Sesuaikan jika ada Anggota 5]*<br>6. *[Sesuaikan jika ada Anggota 6]* |
| **Pengguna Dokumen** | Dosen Penguji, Kakak Asisten Praktikum (IFLab), Tim Pengembang, dan Pengguna |
| **Ruang Lingkup Materi** | Integrasi 5 Materi Praktikum Sistem Multimedia: Pembuatan Website CRUD, Animasi, Video, Audio, dan Foto |
| **Teknologi Utama** | HTML5 Multimedia (`<video>`, `<audio>`, `<img>`), CSS3 Grid/Flexbox, Vanilla JavaScript (`Fetch API`), Node.js v22, Express.js 5.3, Multer 2.5 |
| **Manajemen Paket & Server** | Node Package Manager (`npm`) dengan pemisahan struktur modular `frontend/` dan `backend/` |
| **Basis Data** | MySQL / MariaDB (XAMPP) — Database `db_sismul` (Tabel `media` pada Port `3306`) |
| **Repositori GitHub** | https://github.com/iiiikimii/ujiansismul |

### Riwayat Revisi Dokumen
| Versi | Tanggal | Keterangan Perubahan |
| :---: | :--- | :--- |
| **1.0** | 27 Desember 2026 | Penyusunan awal Manual Book lengkap mencakup gambaran umum sistem, pemisahan arsitektur `frontend` dan `backend`, instalasi lokal XAMPP & Node.js, petunjuk operasional CRUD untuk unggah karya Animasi/Video/Audio/Foto, pemantauan server, serta penanganan kendala teknis. |

---

## DAFTAR ISI
1. [GAMBARAN UMUM SISTEM](#gambaran-umum-sistem)
2. [KEBUTUHAN HARDWARE dan SOFTWARE](#kebutuhan-hardware-dan-software)
3. [PETUNJUK INSTALASI dan AKSES APLIKASI](#petunjuk-instalasi-dan-akses-aplikasi)
4. [PETUNJUK PENGGUNAAN](#petunjuk-penggunaan)
   - [A. Memulai Aplikasi & Struktur Antarmuka Utama](#a-memulai-aplikasi--struktur-antarmuka-utama)
   - [B. Mengunggah Karya Multimedia Baru (Create / Upload)](#b-mengunggah-karya-multimedia-baru-create--upload)
     - [a. Klasifikasi Kategori Materi & Validasi Format File](#a-klasifikasi-kategori-materi--validasi-format-file)
     - [b. Indikator Warna Badge Kategori & Pemutar Thumbnail](#b-indikator-warna-badge-kategori--pemutar-thumbnail)
   - [C. Memutar & Melihat Detail Karya pada Modal Media Player](#c-memutar--melihat-detail-karya-pada-modal-media-player)
   - [D. Memperbarui Informasi & Mengganti File Karya (Update / Edit)](#d-memperbarui-informasi--mengganti-file-karya-update--edit)
   - [E. Menghapus Karya Multimedia & File Fisik (Delete / Hapus)](#e-menghapus-karya-multimedia--file-fisik-delete--hapus)
   - [F. Pemantauan Konsol Server Backend & Penyimpanan Uploads](#f-pemantauan-konsol-server-backend--penyimpanan-uploads)
   - [G. Penanganan Kendala Teknis & Pemeliharaan Basis Data](#g-penanganan-kendala-teknis--pemeliharaan-basis-data)

---

## GAMBARAN UMUM SISTEM

Manual Book ini disusun sebagai pedoman resmi instalasi, operasional, dan pemeliharaan **Aplikasi Portal Karya Multimedia (Multimedia CRUD Gallery System)**. Aplikasi berbasis web lokal ini dirancang khusus untuk memenuhi Ujian Praktikum Sistem Multimedia dengan mengintegrasikan seluruh hasil karya kelompok—yaitu **Animasi, Video, Audio, dan Foto**—ke dalam satu platform pengelolaan konten (CRUD) yang interaktif dan terhubung langsung dengan basis data MySQL pada XAMPP.

Secara arsitektural, aplikasi memisahkan lapisan antarmuka pengguna (`frontend/`) dan layanan server (`backend/`) secara modular. Sisi frontend dibangun menggunakan HTML5 semantik, CSS3 Grid/Flexbox bertema studio gelap, serta Vanilla JavaScript berbasis `Fetch API` agar seluruh operasi CRUD berjalan mulus tanpa memuat ulang halaman (*no full-page reload*). Sisi backend dibangun di atas Node.js dan Express.js dengan middleware `Multer` untuk menangani penyimpanan file fisik berukuran hingga 200 MB ke dalam subfolder kategori terpisah, sedangkan metadata karya disimpan secara terstruktur di tabel `media` pada MySQL melalui pustaka `mysql2/promise`.

**Fitur Utama Aplikasi:**
- **Unggah Karya Multimedia & Live Preview (Create):** Menyimpan karya baru mencakup judul, kategori materi (Animasi, Video, Audio, Foto), nama anggota pembuat, deskripsi teknis, serta file fisik. Dilengkapi fitur *Live Preview* berbasis `URL.createObjectURL` agar pengguna dapat memeriksa tampilan/suara file sebelum tombol **Simpan Karya** ditekan.
- **Galeri Interaktif, Statistik Real-Time & Pencarian (Read):** Menampilkan ringkasan jumlah total karya per kategori secara otomatis, tab penyaringan instan (*Semua, Animasi, Video, Audio, Foto*), serta pencarian kata kunci berdasarkan judul, pembuat, atau deskripsi.
- **Pemutar Multi-Format Cerdas (Modal Media Player):** Mendeteksi tipe MIME dan ekstensi secara otomatis—memutar animasi berformat `.mp4`/`.webm` secara *autoplay-loop* maupun `.gif`/`.webp`, menyediakan pemutar audio langsung pada kartu, serta menyajikan *Modal Media Player* ukuran penuh lengkap dengan rincian ukuran file dan waktu unggah.
- **Pembaruan Metadata & Penggantian File Opsional (Update):** Memungkinkan perubahan judul, kategori, pembuat, atau deskripsi karya tanpa harus mengunggah ulang file media. Apabila pengguna memilih file pengganti baru, server otomatis menghapus file lama agar penyimpanan tetap bersih.
- **Penghapusan Terproteksi & Auto-Unlink File Fisik (Delete):** Menampilkan kotak dialog konfirmasi sebelum menghapus rekaman dari basis data MySQL sekaligus menghapus file aslinya dari direktori `backend/uploads/` menggunakan `fs.unlinkSync`.
- **Validasi Ekstensi Ketat per Kategori Materi:** Mencegah kesalahan unggah silang kategori (seperti mengunggah berkas `.mp3` pada kategori Foto) baik melalui atribut `accept` dinamis di sisi browser maupun `fileFilter` Multer di sisi server.

| Paket / Lapisan | Nama File Utama | Tanggung Jawab Arsitektural |
| :--- | :--- | :--- |
| **backend / entry** | `backend/server.js` | Titik masuk utama server HTTP Express pada port `3000`, menyajikan folder statis `frontend/` dan `/uploads`, mengatur header CORS lokal, serta menangani error global Multer. |
| **backend / config** | `backend/config/db.js` | Mengelola Connection Pool asynchronous (`mysql2/promise`) ke server MySQL/MariaDB XAMPP pada host `127.0.0.1` port `3306` (basis data `db_sismul`). |
| **backend / middleware** | `backend/middleware/upload.js` | Mengonfigurasi penyimpanan `diskStorage` Multer otomatis ke subfolder `animasi`, `video`, `audio`, dan `foto`, memvalidasi ekstensi per kategori (maks. 200 MB), serta fungsi `hapusFileFisik()`. |
| **backend / routes** | `backend/routes/mediaRoutes.js` | Menyediakan 4 endpoint REST API CRUD pada rute `/api/media`: `GET` (daftar & filter), `POST` (unggah karya baru), `PUT /:id` (edit metadata/ganti file), dan `DELETE /:id` (hapus data & file fisik). |
| **backend / storage** | `backend/uploads/*` | Direktori penyimpanan fisik berkas multimedia yang terbagi rapi ke dalam empat subfolder: `animasi/`, `video/`, `audio/`, dan `foto/` dengan penamaan unik berbasis timestamp. |
| **frontend / view** | `frontend/index.html` | Struktur kerangka antarmuka halaman utama mencakup header identitas, 5 kartu statistik, bar filter & pencarian, grid kartu galeri, Modal Form Upload/Edit, dan Modal Media Player. |
| **frontend / style** | `frontend/css/style.css` | Desain visual responsif bertema studio gelap modern menggunakan CSS Custom Properties dan kode warna badge khusus untuk keempat kategori materi Sistem Multimedia. |
| **frontend / script** | `frontend/js/app.js` | Logika interaktif sisi klien: komunikasi Fetch API CRUD, pembuatan `FormData`, sanitasi XSS (`escapeHtml`), pratinjau media lokal sebelum unggah, dan pengendalian pemutaran audio/video. |
| **database** | `database/db_sismul.sql` | Berkas ekspor SQL dari phpMyAdmin yang memuat struktur tabel `media` beserta data awal karya Animasi, Video, Audio, dan Foto milik kelompok untuk pengumpulan lokal. |

---

## KEBUTUHAN HARDWARE dan SOFTWARE

### *Hardware*
- **Komputer Desktop / Laptop:** Prosesor minimal Dual-Core (Intel Core i3 / AMD Ryzen 3 atau setara), disarankan Quad-Core agar pemutaran video/animasi 1080p di peramban berjalan lancar bersamaan dengan layanan XAMPP dan Node.js.
- **Memori (RAM) & Penyimpanan:** RAM minimal 4 GB (disarankan 8 GB) serta ruang penyimpanan kosong minimal 2 GB untuk menampung berkas karya video, animasi, audio, dan foto beresolusi tinggi di dalam folder `backend/uploads/`.
- **Perangkat Audio & Layar:** Resolusi layar minimal 1280 × 720 piksel (HD) atau 1920 × 1080 piksel (Full HD) serta speaker/headphone aktif untuk menguji pemutaran karya Audio dan suara pada karya Video.

### *Software*
- **Sistem Operasi:** Microsoft Windows 10 / 11 (64-bit), macOS, atau distribusi Linux yang mendukung Node.js LTS dan XAMPP.
- **Runtime JavaScript:** Node.js versi 18 LTS ke atas (diuji pada Node.js v22.13.1 dengan dukungan fitur bawaan `node --watch`) beserta Node Package Manager (`npm` v11).
- **Layanan Basis Data & Web Admin:** XAMPP Control Panel dengan modul MySQL/MariaDB 10.4 aktif pada port `3306` dan modul Apache untuk manajemen basis data melalui antarmuka `phpMyAdmin` (`http://localhost/phpmyadmin`).
- **Peramban Web & Editor Kode:** Google Chrome, Microsoft Edge, atau Mozilla Firefox modern dengan dukungan penuh HTML5 Video/Audio codec, serta Visual Studio Code sebagai editor kode.

| Paket / Modul | Jenis Pustaka | Versi | Fungsi dalam Aplikasi |
| :--- | :--- | :--- | :--- |
| **express** | NPM Dependency | `^5.3.0` | Framework web server HTTP untuk menyajikan halaman statis `frontend/`, berkas media `/uploads`, dan routing REST API CRUD. |
| **mysql2** | NPM Dependency | `^3.27.0` | Driver klien MySQL berkinerja tinggi (mode Promise/`async-await`) untuk eksekusi query berparameter ke `db_sismul`. |
| **multer** | NPM Dependency | `^2.5.0` | Middleware penanganan `multipart/form-data` untuk validasi ekstensi dan penyimpanan unggahan file multimedia hingga 200 MB. |
| **fs & path** | Node.js Built-in | Node v22 | Modul bawaan Node.js untuk pembuatan otomatis subfolder kategori `uploads/` dan penghapusan file fisik (`fs.unlinkSync`). |

---

## PETUNJUK INSTALASI dan AKSES APLIKASI

1. **Aktifkan Apache & MySQL di XAMPP:** Buka XAMPP Control Panel (`C:\xampp\xampp-control.exe`), kemudian klik tombol **Start** pada baris **Apache** dan **MySQL** hingga kedua indikator modul berlatar warna hijau (MySQL aktif pada port `3306`).
2. **Siapkan Basis Data `db_sismul` di phpMyAdmin:** Buka peramban ke alamat `http://localhost/phpmyadmin`, buat basis data baru bernama `db_sismul`. Apabila sudah tersedia berkas `database/db_sismul.sql` pada paket pengumpulan proyek, buka tab **Import**, pilih berkas tersebut, lalu klik **Import / Go** agar tabel `media` beserta seluruh data karya kelompok langsung termuat.
3. **Instalasi Pustaka Backend melalui Terminal:** Buka PowerShell atau Terminal VS Code pada folder utama proyek `UjianSismul`, masuk ke folder backend dengan perintah `cd backend`, lalu jalankan `npm install` untuk mengunduh pustaka `express`, `mysql2`, dan `multer`.
4. **Menjalankan Server Aplikasi:** Masih di dalam terminal folder `backend/`, jalankan perintah `npm run dev` (mode pengembangan dengan auto-reload) atau `npm start`. Pastikan muncul pesan `Server Sistem Multimedia aktif di http://localhost:3000`.
5. **Mengakses Portal di Peramban Web:** Buka Google Chrome atau Microsoft Edge, lalu kunjungi alamat `http://localhost:3000`. Seluruh karya Animasi, Video, Audio, dan Foto kelompok yang telah tersimpan akan langsung tampil pada halaman galeri utama.

### Spesifikasi Skema Tabel Basis Data (`db_sismul.media`)
| Nama Kolom | Tipe Data SQL | Atribut / Constraint | Keterangan Data |
| :--- | :--- | :--- | :--- |
| **id** | `INT(11)` | `PRIMARY KEY, AUTO_INCREMENT` | Identitas unik setiap karya multimedia yang dibangkitkan otomatis. |
| **judul** | `VARCHAR(150)` | `NOT NULL` | Judul karya multimedia yang tampil pada kartu galeri dan pemutar. |
| **kategori** | `ENUM(...)` | `NOT NULL` | Klasifikasi materi praktikum: `'animasi'`, `'video'`, `'audio'`, atau `'foto'`. |
| **pembuat** | `VARCHAR(100)` | `NOT NULL` | Nama anggota kelompok pembuat atau penanggung jawab karya. |
| **deskripsi** | `TEXT` | `NULLABLE` | Penjelasan konsep karya serta perangkat lunak pembuat (Blender, Premiere, dll.). |
| **nama_file_asli** | `VARCHAR(255)` | `NOT NULL` | Nama berkas asli dari perangkat pengguna saat pertama kali diunggah. |
| **file_path** | `VARCHAR(255)` | `NOT NULL` | Jalur URL relatif lokasi penyimpanan file di `/uploads/<kategori>/<nama_unik>`. |
| **tipe_mime** | `VARCHAR(100)` | `NOT NULL` | Tipe MIME standar media (contoh: `video/mp4`, `image/gif`, `audio/mpeg`, `image/jpeg`). |
| **ukuran_file** | `BIGINT(20)` | `NOT NULL` | Ukuran fisik berkas dalam satuan byte (dikonversi ke KB/MB pada antarmuka). |
| **created_at** | `TIMESTAMP` | `DEFAULT CURRENT_TIMESTAMP` | Waktu pencatatan awal saat karya pertama kali berhasil diunggah. |
| **updated_at** | `TIMESTAMP` | `ON UPDATE CURRENT_TIMESTAMP` | Waktu pembaruan otomatis terakhir saat data karya diubah. |

**Catatan Konfigurasi Koneksi:** Koneksi basis data dikonfigurasi menggunakan alamat IPv4 eksplisit `127.0.0.1` pada port `3306` dengan user `'root'` dan password kosong di dalam berkas `backend/config/db.js` guna menghindari kendala resolusi IPv6 (`::1`) pada Node.js versi modern di lingkungan Windows.

---

## PETUNJUK PENGGUNAAN

### A. Memulai Aplikasi & Struktur Antarmuka Utama
Saat alamat `http://localhost:3000` dibuka di peramban, Express menyajikan antarmuka `frontend/index.html` dan skrip `frontend/js/app.js` langsung memanggil endpoint `GET /api/media` untuk memuat data karya dari MySQL.

![Gambar 1. Tampilan Awal Portal Karya Multimedia Kelompok dalam Kondisi Kosong](assets/gambar1_tampilan_awal.png)  
*Gambar 1. Tampilan Awal Portal Karya Multimedia Kelompok dalam Kondisi Kosong beserta Kartu Statistik*

- **Header Identitas & Tombol Aksi Utama:** Bagian atas menampilkan lencana *Ujian Praktikum Sistem Multimedia*, judul portal kelompok, serta tombol **`+ Upload Karya Baru`** berwarna indigo di sudut kanan atas.
- **Lima Kartu Statistik Real-Time:** Menampilkan penghitung jumlah *Total Karya* beserta rincian jumlah masing-masing materi (*Animasi, Video, Audio,* dan *Foto*).
- **Baris Filter Kategori & Pencarian Cepat:** Menyediakan lima tombol tab kategori (*Semua, Animasi, Video, Audio, Foto*) dan kotak pencarian instan berdasarkan judul, pembuat, maupun deskripsi.

---

### B. Mengunggah Karya Multimedia Baru (Create / Upload)
Klik tombol **`+ Upload Karya Baru`** hingga jendela popup formulir muncul seperti pada Gambar 2, lalu lengkapi seluruh informasi karya.

![Gambar 2. Pengisian Formulir Upload Karya Baru Beserta Fitur Live Preview](assets/gambar2_form_upload_preview.png)  
*Gambar 2. Pengisian Formulir Upload Karya Baru Beserta Fitur Live Preview Sebelum Diunggah*

- **Pengisian Metadata & Pilihan Kategori:** Isi *Judul Karya*, pilih *Kategori Materi*, isi *Nama Pembuat/Anggota*, serta tuliskan konsep dan software pembuatan pada kolom *Deskripsi*.
- **Pratinjau Media Instan (Live Preview):** Saat berkas dipilih dari komputer, aplikasi langsung membentuk pratinjau lokal menggunakan `URL.createObjectURL` sehingga media dapat diperiksa sebelum dikirim.
- **Proses Unggah & Penyegaran Galeri Otomatis:** Klik **`Simpan Karya`**. Multer menyimpan berkas fisik ke `backend/uploads/<kategori>/`, MySQL mencatat metadatanya, dan kartu karya langsung tampil di galeri seperti pada Gambar 3.

![Gambar 3. Galeri Utama Menampilkan Keempat Kategori Karya](assets/gambar3_galeri_empat_kategori.png)  
*Gambar 3. Galeri Utama Menampilkan Keempat Kategori Karya (Animasi, Video, Audio, dan Foto)*

#### a. Klasifikasi Kategori Materi & Validasi Format File
Sistem membatasi ukuran unggahan maksimal **200 MB** per berkas dan memvalidasi kecocokan ekstensi file:
1. **Animasi:** `.gif`, `.webp`, `.mp4`, `.webm`
2. **Video:** `.mp4`, `.webm`, `.ogg`, `.mov`, `.mkv`
3. **Audio:** `.mp3`, `.wav`, `.ogg`, `.m4a`, `.aac`, `.flac`
4. **Foto:** `.jpg`, `.jpeg`, `.png`, `.webp`, `.svg`

#### b. Indikator Warna Badge Kategori & Pemutar Thumbnail
Setiap kartu karya memiliki badge warna pembeda: **Ungu** untuk Animasi (berputar *loop* otomatis), **Merah/Rose** untuk Video, **Hijau Emerald** untuk Audio (dilengkapi pemutar langsung pada kartu), serta **Biru Langit** untuk Foto.

---

### C. Memutar & Melihat Detail Karya pada Modal Media Player
Klik thumbnail atau judul pada salah satu kartu karya untuk membuka jendela **Modal Media Player** berukuran besar beserta rincian metadata teknisnya (Gambar 4).

![Gambar 4. Tampilan Modal Media Player Ukuran Penuh](assets/gambar4_modal_media_player.png)  
*Gambar 4. Tampilan Modal Media Player Ukuran Penuh Beserta Informasi Metadata Teknis Karya*

- **Pemutaran Ukuran Penuh & Penghentian Suara Otomatis:** Saat tombol tutup (`×`) ditekan, fungsi `tutupModalPlayer()` mengosongkan kontainer `playerStage` sehingga pemutaran suara video/audio langsung berhenti total.

---

### D. Memperbarui Informasi & Mengganti File Karya (Update / Edit)
Klik tombol **`Edit`** pada kartu karya yang ingin diperbarui hingga formulir *Edit Data Karya* terbuka dengan data lama terisi otomatis (Gambar 5).

![Gambar 5. Formulir Edit Data Karya](assets/gambar5_form_edit_karya.png)  
*Gambar 5. Formulir Edit Data Karya dengan Opsi Penggantian File Multimedia*

- **Edit Teks Tanpa Unggah Ulang vs Ganti File Baru:** Apabila input berkas dibiarkan kosong, server hanya memperbarui metadata teks di MySQL dan mempertahankan file lama. Apabila file baru dipilih, server menghapus file lama secara otomatis dan menyimpan file baru.

---

### E. Menghapus Karya Multimedia & File Fisik (Delete / Hapus)
Klik tombol **`Hapus`** berwarna merah pada kartu karya. Peramban akan menampilkan kotak dialog konfirmasi terlebih dahulu (Gambar 6).

![Gambar 6. Kotak Dialog Konfirmasi Penghapusan Karya](assets/gambar6_konfirmasi_hapus.png)  
*Gambar 6. Kotak Dialog Konfirmasi Penghapusan Karya Beserta File Fisiknya*

- **Sinkronisasi Hapus Database & Filesystem:** Saat menekan **OK**, endpoint `DELETE /api/media/:id` menghapus berkas fisik di `backend/uploads/` melalui `hapusFileFisik()`, lalu menghapus baris rekaman dari tabel `media` di MySQL.

---

### F. Pemantauan Konsol Server Backend & Penyimpanan Uploads
Selama aplikasi dijalankan menggunakan `npm run dev` pada folder `backend/`, fitur `node --watch` memantau perubahan kode server secara langsung dan menginisialisasi subfolder kategori di `backend/uploads/` secara otomatis (Gambar 7).

![Gambar 7. Output Terminal Server Backend Express](assets/gambar7_terminal_server.png)  
*Gambar 7. Output Terminal Server Backend Express pada Port 3000*

---

### G. Penanganan Kendala Teknis & Pemeliharaan Basis Data
- **Pesan `ECONNREFUSED 127.0.0.1:3306`:** Buka XAMPP Control Panel lalu klik **Start** pada baris **MySQL** hingga indikator berubah hijau.
- **Galat `Unknown database db_sismul`:** Buka `http://localhost/phpmyadmin`, buat database `db_sismul`, lalu jalankan skrip pembuatan tabel `media` atau impor berkas `database/db_sismul.sql`.
- **Pesan `File tidak cocok untuk kategori ...`:** Pastikan pilihan dropdown *Kategori Materi* sesuai dengan ekstensi berkas yang diunggah.
- **Pesan `Ukuran file terlalu besar! Maksimal 200 MB`:** Kompres video berdurasi panjang menggunakan HandBrake (MP4 H.264 1080p) agar berada di bawah batas 200 MB.
- **Prosedur Ekspor & Backup Basis Data untuk Pengumpulan Ujian:** Setelah seluruh karya Animasi, Video, Audio, dan Foto kelompok selesai diunggah ke website, buka `http://localhost/phpmyadmin` -> pilih database `db_sismul` -> klik tab **Export** -> pilih format **SQL**, lalu simpan hasilnya ke `database/db_sismul.sql`.
