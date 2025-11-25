/*
  Konfigurasi Database MySQL
  Author: Pandu Diaz Nugraha
  Versi: 2.0.0
  Tanggal: 25 November 2025
*/

const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'emperordeed', 
  database: 'apk_crud_siswa',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelayMs: 0
});

// Test koneksi
pool.getConnection()
  .then(connection => {
    console.log('✅ Database connected successfully!');
    connection.release();
  })
  .catch(err => {
    console.error('❌ Database connection failed:', err.message);
  });

module.exports = pool;
