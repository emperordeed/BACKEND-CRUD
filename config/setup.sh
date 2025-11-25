#!/bin/bash
# Script untuk Setup Database MySQL
# Jalankan dengan: bash config/setup.sh

echo "╔════════════════════════════════════════╗"
echo "║  Setup Database MySQL                 ║"
echo "╚════════════════════════════════════════╝"
echo ""

# Minta input password MySQL
read -sp "Masukkan password MySQL root: " MYSQL_PASSWORD
echo ""

# Create temporary config file
cat > config/setupDatabaseTemp.js << 'EOF'
const mysql = require('mysql2/promise');

async function setupDatabase() {
  let connection;
  
  try {
    // Koneksi ke MySQL tanpa database tertentu
    connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: process.env.MYSQL_PASSWORD || ''
    });

    console.log('📋 Setting up database...\n');

    // 1. Buat database
    console.log('1️⃣  Membuat database "apk_crud_siswa"...');
    await connection.query('CREATE DATABASE IF NOT EXISTS apk_crud_siswa;');
    console.log('✅ Database created successfully!\n');

    // 2. Gunakan database
    await connection.query('USE apk_crud_siswa;');

    // 3. Buat tabel siswa
    console.log('2️⃣  Membuat tabel "siswa"...');
    const createTableQuery = `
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
    `;
    
    await connection.query(createTableQuery);
    console.log('✅ Tabel "siswa" created successfully!\n');

    // 4. Insert data contoh (opsional)
    console.log('3️⃣  Memasukkan data contoh...');
    const insertDataQuery = `
      INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan) 
      VALUES 
        ('001', 'Ady', 'Sorong', '2000-01-15', 'Teknik Informatika'),
        ('002', 'Budi Santoso', 'Jakarta', '1999-05-20', 'Teknik Komputer')
      ON DUPLICATE KEY UPDATE updated_at = CURRENT_TIMESTAMP;
    `;
    
    await connection.query(insertDataQuery);
    console.log('✅ Data contoh inserted successfully!\n');

    console.log('╔════════════════════════════════════════╗');
    console.log('║  ✅ DATABASE SETUP COMPLETED ✅        ║');
    console.log('╚════════════════════════════════════════╝\n');

    await connection.end();

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

setupDatabase();
EOF

# Run setup with password
MYSQL_PASSWORD="$MYSQL_PASSWORD" node config/setupDatabaseTemp.js

# Clean up temporary file
rm -f config/setupDatabaseTemp.js

echo "Setup selesai!"
