#  PANDUAN PENGGUNAAN APLIKASI CRUD BIODATA SISWA

##  Cara Memulai

### Step 1: Buka Terminal
Buka terminal/command prompt di folder `biodata-siswa`

### Step 2: Jalankan Aplikasi
```bash
npm start
```

Atau bisa juga:
```bash
node app.js
```

##  Menu Interaktif

Setelah menjalankan aplikasi, Anda akan melihat menu seperti ini:

```
╔════════════════════════════════════════╗
║       APLIKASI CRUD BIODATA SISWA      ║
╠════════════════════════════════════════╣
║ 1. Tampilkan Semua Data Siswa          ║
║ 2. Cari Data Siswa (Berdasarkan Kode)  ║
║ 3. Tambah Data Siswa Baru              ║
║ 4. Update Data Siswa                   ║
║ 5. Hapus Data Siswa                    ║
║ 0. Keluar                              ║
╚════════════════════════════════════════╝

Pilih menu (0-5): _
```

##  Panduan Setiap Menu

### 1️ TAMPILKAN SEMUA DATA SISWA
**Cara:**
1. Pilih menu `1`
2. Tekan Enter

**Hasil:**
Semua data siswa akan ditampilkan dalam bentuk tabel.

---

### 2️ CARI DATA SISWA
**Cara:**
1. Pilih menu `2`
2. Masukkan Kode Siswa (contoh: `001`)
3. Tekan Enter

**Hasil:**
Data siswa dengan kode tersebut akan ditampilkan dalam format detail.

---

### 3️ TAMBAH DATA SISWA BARU 
**Cara:**
1. Pilih menu `3`
2. Isi setiap field yang diminta:
   - **Kode Siswa:** Masukkan kode unik (contoh: `005`)
   - **Nama Siswa:** Masukkan nama lengkap (contoh: `Eka Putri`)
   - **Alamat Siswa:** Masukkan alamat (contoh: `Surabaya`)
   - **Tanggal Lahir:** Format YYYY-MM-DD (contoh: `2001-07-15`)
   - **Jurusan:** Masukkan jurusan (contoh: `Teknik Sipil`)
3. Sistem akan menampilkan data yang akan ditambahkan
4. Ketik `y` atau `yes` untuk konfirmasi, atau ketik yang lain untuk membatalkan

**Contoh Input:**
```
Masukkan Kode Siswa: 005
Masukkan Nama Siswa: Eka Putri
Masukkan Alamat Siswa: Surabaya
Masukkan Tanggal Lahir (YYYY-MM-DD): 2001-07-15
Masukkan Jurusan: Teknik Sipil

Konfirmasi Data:
  Kode Siswa    : 005
  Nama Siswa    : Eka Putri
  Alamat Siswa  : Surabaya
  Tanggal Lahir : 2001-07-15
  Jurusan       : Teknik Sipil

Apakah data sudah benar? (y/n): y
 Data siswa berhasil ditambahkan!
```

---

### 4️ UPDATE DATA SISWA
**Cara:**
1. Pilih menu `4`
2. Sistem akan menampilkan daftar semua siswa
3. Masukkan Kode Siswa yang ingin diupdate
4. Untuk setiap field, Anda bisa:
   - Kosongkan input (tekan Enter) jika tidak ingin mengubah
   - Ketik data baru jika ingin mengubah
5. Sistem akan menampilkan data lama dan data baru
6. Ketik `y` atau `yes` untuk konfirmasi

**Contoh:**
```
Data Lama:
  Nama Siswa    : Budi Santoso
  Alamat Siswa  : Jakarta
  Tanggal Lahir : 1999-05-20
  Jurusan       : Teknik Komputer

Update Data:
Nama Siswa [Budi Santoso]: Budi Santo (baru)
Alamat Siswa [Jakarta]: (tekan Enter untuk tidak mengubah)
Tanggal Lahir [1999-05-20]: (tekan Enter untuk tidak mengubah)
Jurusan [Teknik Komputer]: Teknik Elektronika (baru)

Apakah data sudah benar? (y/n): y
 Data siswa berhasil diperbarui!
```

---

### 5️ HAPUS DATA SISWA
**Cara:**
1. Pilih menu `5`
2. Sistem akan menampilkan daftar semua siswa
3. Masukkan Kode Siswa yang ingin dihapus
4. Sistem akan menampilkan data yang akan dihapus
5. Ketik `y` atau `yes` untuk konfirmasi penghapusan
6. Data akan dihapus dari sistem

**Catatan:** ⚠️ Penghapusan TIDAK dapat dibatalkan setelah dikonfirmasi!

**Contoh:**
```
Masukkan Kode Siswa yang ingin dihapus: 005

Data yang akan dihapus:
  Kode Siswa    : 005
  Nama Siswa    : Eka Putri
  Alamat Siswa  : Surabaya
  Tanggal Lahir : 2001-07-15
  Jurusan       : Teknik Sipil

⚠️  Apakah Anda yakin ingin menghapus data ini? (y/n): y
✅ Data siswa berhasil dihapus!
```

---

### 0️ KELUAR
1. Pilih menu `0`
2. Aplikasi akan tutup dengan pesan terimakasih

---

##  Tempat Data Disimpan

Semua data siswa disimpan di file:
```
data/daftarSiswa.json
```

File ini berisi data dalam format JSON yang bisa dibuka dengan text editor.

---

## ⚠️ TIPS PENTING

✅ **Gunakan nomor urut untuk Kode Siswa:**
- Siswa ke-1: `001`
- Siswa ke-2: `002`
- Siswa ke-3: `003`
- dst.

✅ **Format Tanggal Harus YYYY-MM-DD:**
- ✓ Benar: `2001-07-15`
- ✗ Salah: `07/15/2001` atau `15-07-2001`

✅ **Kode Siswa harus UNIK:**
- Tidak bisa menambah siswa dengan kode yang sudah ada
- Pastikan cek data terlebih dahulu sebelum menambah

✅ **Setiap perubahan otomatis disimpan:**
- Tidak perlu menekan tombol "Save"
- Data otomatis tersimpan di file JSON

❌ **Hindari:**
- Mengedit file JSON secara langsung (gunakan menu aplikasi)
- Menghapus file JSON (berisi semua data siswa)
- Input data yang tidak sesuai format

---

## 🧪 Testing

Untuk menjalankan script test:
```bash
node test.js
```

Script ini akan mendemonstrasikan semua fitur CRUD secara otomatis.

---

##  Bantuan

Jika mengalami masalah:
1. Pastikan file `package.json` ada di folder
2. Pastikan semua file di folder `logic/`, `config/`, dan `data/` lengkap
3. Coba jalankan `npm install` lagi untuk reinstall dependencies
4. Periksa file `Readme.md` untuk informasi lebih lanjut

---

**Created by:** Pandu Diaz Nugraha  
**Version:** 2.0.0  
**Last Updated:** November 25, 2025
