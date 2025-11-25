#!/usr/bin/env node

/*
  Script untuk Testing Fitur CRUD
  Demonstrasi penggunaan menu interaktif
*/

const crud = require('./logic/crudSiswa');
const { tampilkanTabel, tampilkanDetail } = require('./logic/tampilkanTabel');

console.clear();
console.log('╔════════════════════════════════════════╗');
console.log('║  ✅ TEST SCRIPT - FITUR CRUD SISWA ✅ ║');
console.log('╚════════════════════════════════════════╝\n');

// Test 1: Tampilkan semua data
console.log('📋 TEST 1: TAMPILKAN SEMUA DATA SISWA');
console.log('─'.repeat(50));
const semuaData = crud.bacaSemua();
tampilkanTabel(semuaData);

// Test 2: Cari data
console.log('🔍 TEST 2: CARI DATA SISWA DENGAN KODE "001"');
console.log('─'.repeat(50));
const siswa001 = crud.cariSiswa('001');
if (siswa001) {
  tampilkanDetail(siswa001);
}

// Test 3: Tambah data
console.log('➕ TEST 3: TAMBAH DATA SISWA BARU');
console.log('─'.repeat(50));
const berhasilTambah = crud.tambahSiswa({
  kode_siswa: '004',
  nama_siswa: 'Dina',
  alamat_siswa: 'Manado',
  tgl_lahir: '2002-03-22',
  jurusan: 'Teknik Mesin'
});

if (berhasilTambah) {
  console.log('✅ Data berhasil ditambahkan\n');
  const dataSetelahTambah = crud.bacaSemua();
  tampilkanTabel(dataSetelahTambah);
}

// Test 4: Update data
console.log('✏️ TEST 4: UPDATE DATA SISWA');
console.log('─'.repeat(50));
const berhasilUpdate = crud.updateSiswa('001', {
  jurusan: 'Teknik Informatika (Diperbaharui)'
});

if (berhasilUpdate) {
  const dataSetelahUpdate = crud.bacaSemua();
  tampilkanTabel(dataSetelahUpdate);
}

// Test 5: Hapus data
console.log('🗑️ TEST 5: HAPUS DATA SISWA');
console.log('─'.repeat(50));
const berhasilHapus = crud.hapusSiswa('004');

if (berhasilHapus) {
  const dataSetelahHapus = crud.bacaSemua();
  tampilkanTabel(dataSetelahHapus);
}

console.log('✅ SEMUA TEST SELESAI!\n');
console.log('📌 Catatan: Semua perubahan data telah disimpan di file: data/daftarSiswa.json');
