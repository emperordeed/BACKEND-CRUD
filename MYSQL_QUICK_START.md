# ⚡ Quick Setup MySQL Integration

## 🚀 Langkah Cepat

### 1. Update Password MySQL (WAJIB)
Edit file `config/database.js` dan `config/setupDatabase.js`:

**Cari baris ini:**
```javascript
password: 'root', // Ganti dengan password MySQL Anda
```

**Ganti dengan password MySQL Anda atau kosongkan jika tidak ada:**
```javascript
password: '', // Tidak ada password
// atau
password: 'your_password', // Ada password
```

### 2. Pastikan MySQL Berjalan
```bash
# Cek status MySQL (semua platform)
mysql -u root -p

# Jika berhasil, ketik:
exit
```

### 3. Setup Database
```bash
node config/setupDatabase.js
```

### 4. Output Berhasil?
Jika melihat pesan seperti ini, selamat! ✅
```
📋 Setting up database...
1️⃣  Membuat database "apk_crud_siswa"...
✅ Database created successfully!
2️⃣  Membuat tabel "siswa"...
✅ Tabel "siswa" created successfully!
3️⃣  Memasukkan data contoh...
✅ Data contoh inserted successfully!
✅ DATABASE SETUP COMPLETED ✅
```

---

## 📝 Contoh Konfigurasi

### Windows
```javascript
// config/database.js
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'password123', // Ganti sesuai password Anda
  database: 'apk_crud_siswa',
  // ... rest of config
});
```

### macOS (Homebrew)
```javascript
// config/database.js
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Biasanya kosong di macOS
  database: 'apk_crud_siswa',
  // ... rest of config
});
```

### Linux
```javascript
// config/database.js
const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: '', // Sesuaikan dengan setup Anda
  database: 'apk_crud_siswa',
  // ... rest of config
});
```

---

## 🧪 Test Koneksi
Jalankan test untuk verifikasi:
```bash
node test.js
```

---

## 📚 File yang Berubah
- ✅ `config/database.js` - Konfigurasi MySQL
- ✅ `config/setupDatabase.js` - Script setup database
- ✅ `logic/crudSiswa.js` - Update ke MySQL version
- ✅ `MYSQL_SETUP.md` - Dokumentasi lengkap

---

**Butuh bantuan?** Baca `MYSQL_SETUP.md` untuk troubleshooting.
