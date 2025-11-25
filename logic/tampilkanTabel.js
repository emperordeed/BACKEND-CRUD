/*
  Fungsi untuk menampilkan data siswa dalam format tabel
  Author: Pandu Diaz Nugraha
  Versi: 1.0.0
  Tanggal: 25 November 2025
*/

function tampilkanTabel(daftarSiswa) {
  if (daftarSiswa.length === 0) {
    console.log('📋 Tidak ada data siswa untuk ditampilkan.');
    return;
  }

  console.log('\n╔════════════════════════════════════════════════════════════════════════════════╗');
  console.log('║                          📚 DAFTAR DATA SISWA 📚                              ║');
  console.log('╠═══════╦══════════════╦═══════════════════╦════════════╦════════════════════════╣');
  console.log('║ KODE  ║ NAMA SISWA   ║ ALAMAT SISWA      ║ TGL LAHIR  ║ JURUSAN              ║');
  console.log('╠═══════╬══════════════╬═══════════════════╬════════════╬════════════════════════╣');

  daftarSiswa.forEach((siswa) => {
    const kode = siswa.kode_siswa.padEnd(5);
    const nama = siswa.nama_siswa.padEnd(12);
    const alamat = siswa.alamat_siswa.slice(0, 17).padEnd(17);
    const tglLahir = siswa.tgl_lahir.padEnd(10);
    const jurusan = siswa.jurusan.slice(0, 20).padEnd(20);

    console.log(`║ ${kode} ║ ${nama} ║ ${alamat} ║ ${tglLahir} ║ ${jurusan} ║`);
  });

  console.log('╚═══════╩══════════════╩═══════════════════╩════════════╩════════════════════════╝\n');
}

function tampilkanDetail(siswa) {
  console.log('\n╔════════════════════════════════════════════╗');
  console.log('║           📖 DETAIL DATA SISWA 📖          ║');
  console.log('╠════════════════════════════════════════════╣');
  console.log(`║ Kode Siswa    : ${siswa.kode_siswa.padEnd(28)} ║`);
  console.log(`║ Nama Siswa    : ${siswa.nama_siswa.padEnd(28)} ║`);
  console.log(`║ Alamat Siswa  : ${siswa.alamat_siswa.padEnd(28)} ║`);
  console.log(`║ Tanggal Lahir : ${siswa.tgl_lahir.padEnd(28)} ║`);
  console.log(`║ Jurusan       : ${siswa.jurusan.padEnd(28)} ║`);
  console.log('╚════════════════════════════════════════════╝\n');
}

module.exports = {
  tampilkanTabel,
  tampilkanDetail
};
