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
