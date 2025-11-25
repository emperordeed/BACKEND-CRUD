# 📚 Panduan Membuat Database MySQL Secara Manual

## 🔍 Langkah 1: Buka Terminal/Command Prompt

### Windows
1. Buka **Command Prompt** atau **PowerShell**
2. Ketik perintah di bawah

### macOS/Linux
1. Buka **Terminal**
2. Ketik perintah di bawah

---

## 🚀 Langkah 2: Login ke MySQL

Ketik command ini di terminal:

```bash
mysql -u root -p
```

Tekan Enter, lalu masukkan password: `emperordeed`

**Output yang diharapkan:**
```
mysql>
```

---

## 📋 Langkah 3: Buat Database

Setelah berhasil login (melihat `mysql>`), ketik command berikut:

```sql
CREATE DATABASE apk_crud_siswa;
```

**Contoh:**
```
mysql> CREATE DATABASE apk_crud_siswa;
Query OK, 1 row affected (0.01 sec)
```

---

## 🗄️ Langkah 4: Gunakan Database

```sql
USE apk_crud_siswa;
```

**Output:**
```
mysql> USE apk_crud_siswa;
Database changed
```

---

## 📊 Langkah 5: Buat Tabel `siswa`

Copy-paste perintah berikut:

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

**Output:**
```
mysql> CREATE TABLE siswa (
    -> ...
    -> ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
Query OK, 0 rows affected (0.02 sec)
```

---

## 📝 Langkah 6: Masukkan Data Contoh (Opsional)

```sql
INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan) 
VALUES 
  ('001', 'Ady', 'Sorong', '2000-01-15', 'Teknik Informatika'),
  ('002', 'Budi Santoso', 'Jakarta', '1999-05-20', 'Teknik Komputer');
```

**Output:**
```
mysql> INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan) 
    -> VALUES 
    -> ('001', 'Ady', 'Sorong', '2000-01-15', 'Teknik Informatika'),
    -> ('002', 'Budi Santoso', 'Jakarta', '1999-05-20', 'Teknik Komputer');
Query OK, 2 rows affected (0.01 sec)
```

---

## ✅ Langkah 7: Verifikasi

Lihat tabel yang dibuat:

```sql
SHOW TABLES;
```

**Output:**
```
mysql> SHOW TABLES;
+---------------------------+
| Tables_in_apk_crud_siswa |
+---------------------------+
| siswa                     |
+---------------------------+
1 row in set (0.00 sec)
```

Lihat struktur tabel:

```sql
DESCRIBE siswa;
```

**Output:**
```
mysql> DESCRIBE siswa;
+----------+--------------+------+-----+---------------------+-----------------------------+
| Field    | Type         | Null | Key | Default             | Extra                       |
+----------+--------------+------+-----+---------------------+-----------------------------+
| id       | int          | NO   | PRI | NULL                | auto_increment              |
| kode_siswa| varchar(10)  | NO   | UNI | NULL                |                             |
| nama_siswa| varchar(100) | NO   |     | NULL                |                             |
| alamat_siswa| varchar(255)| NO   |     | NULL                |                             |
| tgl_lahir| date         | NO   |     | NULL                |                             |
| jurusan  | varchar(100) | NO   |     | NULL                |                             |
| created_at| timestamp    | NO   |     | CURRENT_TIMESTAMP   | DEFAULT_GENERATED           |
| updated_at| timestamp    | NO   |     | CURRENT_TIMESTAMP   | ON UPDATE CURRENT_TIMESTAMP |
+----------+--------------+------+-----+---------------------+-----------------------------+
8 rows in set (0.00 sec)
```

Lihat data yang ada:

```sql
SELECT * FROM siswa;
```

**Output:**
```
mysql> SELECT * FROM siswa;
+----+------------+---------------+-------+------------+--------------------+---------------------+---------------------+
| id | kode_siswa | nama_siswa    | alamat_siswa | tgl_lahir  | jurusan            | created_at          | updated_at          |
+----+------------+---------------+-------+------------+--------------------+---------------------+---------------------+
|  1 | 001        | Ady           | Sorong     | 2000-01-15 | Teknik Informatika | 2025-11-25 10:30:45 | 2025-11-25 10:30:45 |
|  2 | 002        | Budi Santoso  | Jakarta    | 1999-05-20 | Teknik Komputer    | 2025-11-25 10:30:45 | 2025-11-25 10:30:45 |
+----+------------+---------------+-------+------------+--------------------+---------------------+---------------------+
2 rows in set (0.00 sec)
```

---

## 🚪 Langkah 8: Keluar dari MySQL

```sql
EXIT;
```

atau

```sql
QUIT;
```

---

## ✅ Konfigurasi Sudah Sesuai!

File-file berikut sudah dikonfigurasi otomatis dengan password `emperordeed`:

✅ `config/database.js` - Sudah terhubung ke MySQL  
✅ `logic/crudSiswa.js` - Sudah menggunakan MySQL queries  
✅ `test.js` - Siap untuk testing

---

## 🎯 Langkah Terakhir: Test Aplikasi

Setelah database dibuat, jalankan:

```bash
node app.js
```

atau test dengan:

```bash
node test.js
```

---

**Catatan:** Database sudah seharusnya ada setelah menjalankan `node config/setupDatabase.js`. Jika masih tidak ada, pastikan:
1. MySQL server berjalan
2. Password benar (`emperordeed`)
3. Tidak ada error saat menjalankan script setup

