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
