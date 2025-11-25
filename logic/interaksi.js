/*
  Fungsi Interaksi dengan User
  Author: Pandu Diaz Nugraha
  Versi: 1.0.0
  Tanggal: 25 November 2025
*/

const prompt = require('prompt-sync')();
const crud = require('./crudSiswa');
const { tampilkanTabel, tampilkanDetail } = require('./tampilkanTabel');

// ========== MENU UTAMA ==========
function tampilkanMenuUtama() {
  console.clear();
  console.log('╔════════════════════════════════════════╗');
  console.log('║   🎓 APLIKASI CRUD BIODATA SISWA 🎓   ║');
  console.log('╠════════════════════════════════════════╣');
  console.log('║ 1. Tampilkan Semua Data Siswa         ║');
  console.log('║ 2. Cari Data Siswa (Berdasarkan Kode)  ║');
  console.log('║ 3. Tambah Data Siswa Baru             ║');
  console.log('║ 4. Update Data Siswa                  ║');
  console.log('║ 5. Hapus Data Siswa                   ║');
  console.log('║ 0. Keluar                             ║');
  console.log('╚════════════════════════════════════════╝\n');
}

// ========== FUNGSI TAMPILKAN SEMUA ==========
function menuTampilkanSemua() {
  console.clear();
  console.log('📋 MENAMPILKAN SEMUA DATA SISWA\n');
  
  const semuaData = crud.bacaSemua();
  if (semuaData.length > 0) {
    tampilkanTabel(semuaData);
  } else {
    console.log('❌ Tidak ada data siswa.\n');
  }
  
  prompt('Tekan Enter untuk kembali ke menu utama...');
}

// ========== FUNGSI CARI DATA ==========
function menuCariData() {
  console.clear();
  console.log('🔍 CARI DATA SISWA\n');
  
  const kode = prompt('Masukkan Kode Siswa: ');
  const siswa = crud.cariSiswa(kode);
  
  if (siswa) {
    tampilkanDetail(siswa);
  }
  
  prompt('Tekan Enter untuk kembali ke menu utama...');
}

// ========== FUNGSI TAMBAH DATA ==========
function menuTambahData() {
  console.clear();
  console.log('➕ TAMBAH DATA SISWA BARU\n');
  
  const kode_siswa = prompt('Masukkan Kode Siswa: ');
  const nama_siswa = prompt('Masukkan Nama Siswa: ');
  const alamat_siswa = prompt('Masukkan Alamat Siswa: ');
  const tgl_lahir = prompt('Masukkan Tanggal Lahir (YYYY-MM-DD): ');
  const jurusan = prompt('Masukkan Jurusan: ');
  
  console.log('\n📝 Konfirmasi Data:');
  console.log(`  Kode Siswa    : ${kode_siswa}`);
  console.log(`  Nama Siswa    : ${nama_siswa}`);
  console.log(`  Alamat Siswa  : ${alamat_siswa}`);
  console.log(`  Tanggal Lahir : ${tgl_lahir}`);
  console.log(`  Jurusan       : ${jurusan}`);
  
  const konfirmasi = prompt('\nApakah data sudah benar? (y/n): ');
  
  if (konfirmasi.toLowerCase() === 'y' || konfirmasi.toLowerCase() === 'yes') {
    crud.tambahSiswa({
      kode_siswa,
      nama_siswa,
      alamat_siswa,
      tgl_lahir,
      jurusan
    });
  } else {
    console.log('❌ Data dibatalkan.\n');
  }
  
  prompt('Tekan Enter untuk kembali ke menu utama...');
}

// ========== FUNGSI UPDATE DATA ==========
function menuUpdateData() {
  console.clear();
  console.log('✏️  UPDATE DATA SISWA\n');
  
  const semuaData = crud.bacaSemua();
  if (semuaData.length === 0) {
    console.log('❌ Tidak ada data siswa untuk diupdate.\n');
    prompt('Tekan Enter untuk kembali ke menu utama...');
    return;
  }
  
  tampilkanTabel(semuaData);
  
  const kode = prompt('Masukkan Kode Siswa yang ingin diupdate: ');
  const siswa = crud.cariSiswa(kode);
  
  if (!siswa) {
    prompt('Tekan Enter untuk kembali ke menu utama...');
    return;
  }
  
  console.log('\n📝 Data Lama:');
  tampilkanDetail(siswa);
  
  console.log('🔧 Update Data (kosongkan jika tidak ingin mengubah):');
  const nama_siswa = prompt('Nama Siswa [' + siswa.nama_siswa + ']: ') || siswa.nama_siswa;
  const alamat_siswa = prompt('Alamat Siswa [' + siswa.alamat_siswa + ']: ') || siswa.alamat_siswa;
  const tgl_lahir = prompt('Tanggal Lahir [' + siswa.tgl_lahir + ']: ') || siswa.tgl_lahir;
  const jurusan = prompt('Jurusan [' + siswa.jurusan + ']: ') || siswa.jurusan;
  
  const konfirmasi = prompt('\nApakah data sudah benar? (y/n): ');
  
  if (konfirmasi.toLowerCase() === 'y' || konfirmasi.toLowerCase() === 'yes') {
    crud.updateSiswa(kode, {
      nama_siswa,
      alamat_siswa,
      tgl_lahir,
      jurusan
    });
  } else {
    console.log('❌ Update dibatalkan.\n');
  }
  
  prompt('Tekan Enter untuk kembali ke menu utama...');
}

// ========== FUNGSI HAPUS DATA ==========
function menuHapusData() {
  console.clear();
  console.log('🗑️  HAPUS DATA SISWA\n');
  
  const semuaData = crud.bacaSemua();
  if (semuaData.length === 0) {
    console.log('❌ Tidak ada data siswa untuk dihapus.\n');
    prompt('Tekan Enter untuk kembali ke menu utama...');
    return;
  }
  
  tampilkanTabel(semuaData);
  
  const kode = prompt('Masukkan Kode Siswa yang ingin dihapus: ');
  const siswa = crud.cariSiswa(kode);
  
  if (!siswa) {
    prompt('Tekan Enter untuk kembali ke menu utama...');
    return;
  }
  
  console.log('\n📝 Data yang akan dihapus:');
  tampilkanDetail(siswa);
  
  const konfirmasi = prompt('⚠️  Apakah Anda yakin ingin menghapus data ini? (y/n): ');
  
  if (konfirmasi.toLowerCase() === 'y' || konfirmasi.toLowerCase() === 'yes') {
    crud.hapusSiswa(kode);
    console.log('✅ Data siswa berhasil dihapus!\n');
  } else {
    console.log('❌ Penghapusan dibatalkan.\n');
  }
  
  prompt('Tekan Enter untuk kembali ke menu utama...');
}

// ========== LOOP MENU UTAMA ==========
function menuLoop() {
  let isRunning = true;
  
  while (isRunning) {
    tampilkanMenuUtama();
    const pilihan = prompt('Pilih menu (0-5): ');
    
    switch (pilihan) {
      case '1':
        menuTampilkanSemua();
        break;
      case '2':
        menuCariData();
        break;
      case '3':
        menuTambahData();
        break;
      case '4':
        menuUpdateData();
        break;
      case '5':
        menuHapusData();
        break;
      case '0':
        console.log('\n👋 Terima kasih telah menggunakan Aplikasi CRUD Biodata Siswa!');
        isRunning = false;
        break;
      default:
        console.log('❌ Pilihan tidak valid!\n');
        prompt('Tekan Enter untuk kembali ke menu utama...');
    }
  }
}

module.exports = {
  menuLoop,
  tampilkanMenuUtama
};
