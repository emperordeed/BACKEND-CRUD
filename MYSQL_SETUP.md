# Panduan Integrasi MySQL dengan APK CRUD Siswa

## 📋 Daftar Isi
1. [Tabel Database](#tabel-database)
2. [Instalasi](#instalasi)
3. [Konfigurasi Database](#konfigurasi-database)
4. [Setup Database](#setup-database)
5. [Cara Penggunaan](#cara-penggunaan)
6. [Troubleshooting](#troubleshooting)

---

## 🗄️ Tabel Database

### Tabel `siswa`
```sql
CREATE TABLE siswa (
  id INT PRIMARY KEY AUTO_INCREMENT,
  kode_siswa VARCHAR(10) UNIQUE NOT NULL,
  nama_siswa VARCHAR(100) NOT NULL,
  alamat_siswa VARCHAR(255) NOT NULL,
  tgl_lahir DATE NOT NULL,
  jurusan VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
```

**Penjelasan kolom:**
- `id`: Primary key dengan auto-increment
- `kode_siswa`: Kode unik siswa (max 10 karakter)
- `nama_siswa`: Nama lengkap siswa
- `alamat_siswa`: Alamat tempat tinggal
- `tgl_lahir`: Tanggal lahir (format: YYYY-MM-DD)
- `jurusan`: Program jurusan yang diambil
- `created_at`: Timestamp pembuatan data
- `updated_at`: Timestamp perubahan data terakhir

---

## 🔧 Instalasi

### 1. Install MySQL Server
- **Windows**: Download dari [mysql.com](https://dev.mysql.com/downloads/mysql/)
- **macOS**: `brew install mysql`
- **Linux**: `sudo apt-get install mysql-server`

### 2. Install Node Packages
```bash
npm install mysql2
```

---

## ⚙️ Konfigurasi Database

Edit file `config/database.js` sesuai dengan konfigurasi MySQL Anda:

```javascript
const pool = mysql.createPool({
  host: 'localhost',        // Host MySQL
  user: 'root',             // Username MySQL
  password: '',             // Password MySQL (kosong jika tidak ada)
  database: 'apk_crud_siswa', // Nama database
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});
```

---

## 🚀 Setup Database

### Langkah 1: Pastikan MySQL Server Berjalan
```bash
# Windows - cek di Services
# macOS/Linux
mysql -u root -p

# Jika berhasil login, ketik:
exit
```

### Langkah 2: Jalankan Script Setup
```bash
node config/setupDatabase.js
```

**Output yang diharapkan:**
```
📋 Setting up database...

1️⃣  Membuat database "apk_crud_siswa"...
✅ Database created successfully!

2️⃣  Membuat tabel "siswa"...
✅ Tabel "siswa" created successfully!

3️⃣  Memasukkan data contoh...
✅ Data contoh inserted successfully!

╔════════════════════════════════════════╗
║  ✅ DATABASE SETUP COMPLETED ✅       ║
╚════════════════════════════════════════╝
```

---

## 💻 Cara Penggunaan

### 1. Memulai Aplikasi
```bash
node app.js
```

### 2. Menggunakan Fungsi CRUD (dalam kode)

#### **Membaca semua data**
```javascript
const crud = require('./logic/crudSiswa');

async function lihatData() {
  const semuaData = await crud.bacaSemua();
  console.log(semuaData);
}

lihatData();
```

#### **Mencari data siswa**
```javascript
async function cariData() {
  const siswa = await crud.cariSiswa('001');
  console.log(siswa);
}

cariData();
```

#### **Menambah data siswa baru**
```javascript
async function tambahData() {
  const result = await crud.tambahSiswa({
    kode_siswa: '003',
    nama_siswa: 'Citra',
    alamat_siswa: 'Bandung',
    tgl_lahir: '2001-07-10',
    jurusan: 'Teknik Elektro'
  });
  
  console.log(result ? 'Berhasil' : 'Gagal');
}

tambahData();
```

#### **Update data siswa**
```javascript
async function updateData() {
  const result = await crud.updateSiswa('001', {
    nama_siswa: 'Ady Updated',
    jurusan: 'Teknik Informatika (Updated)'
  });
  
  console.log(result ? 'Berhasil' : 'Gagal');
}

updateData();
```

#### **Hapus data siswa**
```javascript
async function hapusData() {
  const result = await crud.hapusSiswa('001');
  console.log(result ? 'Berhasil' : 'Gagal');
}

hapusData();
```

---

## 🐛 Troubleshooting

### Error: `connect ECONNREFUSED 127.0.0.1:3306`
**Penyebab**: MySQL Server tidak berjalan
**Solusi**:
```bash
# Windows
net start MySQL80  # atau versi MySQL Anda

# macOS
brew services start mysql

# Linux
sudo systemctl start mysql
```

### Error: `Access denied for user 'root'@'localhost'`
**Penyebab**: Username/password MySQL salah
**Solusi**: Update di `config/database.js` dengan credentials yang benar

### Error: `Database 'apk_crud_siswa' doesn't exist`
**Penyebab**: Setup database belum dijalankan
**Solusi**: Jalankan `node config/setupDatabase.js`

### Error: `ER_DUP_ENTRY` saat insert data
**Penyebab**: Kode siswa sudah terdaftar
**Solusi**: Gunakan kode siswa yang unik

---

## 📊 Verifikasi Database

Untuk melihat data di MySQL:
```bash
mysql -u root -p apk_crud_siswa
SELECT * FROM siswa;
```

---

**Dibuat oleh**: Pandu Diaz Nugraha  
**Versi**: 2.0.0  
**Tanggal**: 25 November 2025
