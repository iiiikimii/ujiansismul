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
