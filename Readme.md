# Aplikasi CRUD Biodata Siswa

Aplikasi untuk mengelola data biodata siswa dengan fitur Create, Read, Update, dan Delete.

## Struktur Folder

- `config/` - Konfigurasi aplikasi
- `data/` - Data siswa (JSON)
- `logic/` - Logika aplikasi
  - `crudSiswa.js` - Fungsi CRUD
  - `interaksi.js` - Menu interaktif
  - `tampilkanTabel.js` - Tampilan data
  - `logikaKategori.js` - Logika kategori
  - `tampilkanBiodata.js` - Tampilan biodata

## Cara Menjalankan Program

### 1. Install Dependencies
```bash
npm install
```

### 2. Jalankan Aplikasi
```bash
npm start
```
atau
```bash
node app.js
```

## Menu Aplikasi

Setelah menjalankan aplikasi, Anda akan melihat menu utama dengan pilihan:

```
1. Tampilkan Semua Data Siswa
2. Cari Data Siswa (Berdasarkan Kode)
3. Tambah Data Siswa Baru
4. Update Data Siswa
5. Hapus Data Siswa
0. Keluar
```

## Data Siswa yang Dikelola

Setiap siswa memiliki informasi:
- **Kode Siswa** - Identitas unik siswa
- **Nama Siswa** - Nama lengkap
- **Alamat Siswa** - Alamat tinggal
- **Tanggal Lahir** - Format: YYYY-MM-DD
- **Jurusan** - Program studi

## Contoh Penggunaan

### Menambah Data Siswa
1. Pilih menu 3
2. Isi data: kode, nama, alamat, tanggal lahir, jurusan
3. Konfirmasi dengan mengetik `y`

### Menampilkan Semua Data
1. Pilih menu 1
2. Lihat tabel data siswa

### Mencari Data Siswa
1. Pilih menu 2
2. Masukkan kode siswa yang dicari
3. Data akan ditampilkan dalam format detail

### Update Data Siswa
1. Pilih menu 4
2. Masukkan kode siswa yang akan diupdate
3. Isi field yang ingin diubah (kosongkan jika tidak ingin mengubah)
4. Konfirmasi dengan mengetik `y`

### Menghapus Data Siswa
1. Pilih menu 5
2. Masukkan kode siswa yang akan dihapus
3. Lihat detail data sebelum dihapus
4. Konfirmasi penghapusan dengan mengetik `y`

## File Database

Data siswa disimpan di `data/daftarSiswa.json`

Struktur file:
```json
[
  {
    "kode_siswa": "001",
    "nama_siswa": "Ady",
    "alamat_siswa": "Sorong",
    "tgl_lahir": "2000-01-15",
    "jurusan": "Teknik Informatika"
  }
]
```

## Author
Pandu Diaz Nugraha

## Versi
2.0.0 - Dengan Fitur CRUD Lengkap
