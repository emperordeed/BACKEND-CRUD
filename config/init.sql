-- Script untuk membuat database dan tabel MySQL
-- Cara penggunaan: mysql -u root -p < config/init.sql

-- 1. Buat Database
CREATE DATABASE IF NOT EXISTS apk_crud_siswa;
USE apk_crud_siswa;

-- 2. Buat Tabel siswa
CREATE TABLE IF NOT EXISTS siswa (
  id INT PRIMARY KEY AUTO_INCREMENT,
  kode_siswa VARCHAR(10) UNIQUE NOT NULL,
  nama_siswa VARCHAR(100) NOT NULL,
  alamat_siswa VARCHAR(255) NOT NULL,
  tgl_lahir DATE NOT NULL,
  jurusan VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Insert data contoh
INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan) 
VALUES 
  ('001', 'Ady', 'Sorong', '2000-01-15', 'Teknik Informatika'),
  ('002', 'Budi Santoso', 'Jakarta', '1999-05-20', 'Teknik Komputer')
ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;

-- 4. Verifikasi
SELECT '✅ Database setup completed!' as Status;
SELECT * FROM siswa;
