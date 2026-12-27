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
