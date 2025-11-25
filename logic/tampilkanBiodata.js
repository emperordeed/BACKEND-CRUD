/*
  Fungsi untuk menampilkan biodata siswa dan kategori kelulusan
  Author: Pandu Diaz Nugraha
  Versi: 1.0.0
  Tanggal: 23 September 2025
*/
function tampilkanBiodata(siswa, kategori, config) {
  // Header Biodata Siswa
    // menampilkan informasi biodata siswa
  console.log("==== BIODATA SISWA ===");
  console.log(`Nama                : ${siswa.nama}`);
  console.log(`Umur                : ${siswa.umur} tahun`);
  console.log(`Asal                : ${siswa.asal}`);
  console.log(`Sekolah             : ${siswa.sekolah}`);
  console.log(`Tahun Lulus         : ${siswa.tahunLulus}`);
  console.log(`Kategori Kondisi    : ${kategori}`);

  // Menampilkan informasi Aplikasi
  console.log("\n=== INFO APLIKASI ===");
  console.log(`Versi                : ${config.VERSI}`);
  console.log(`Penanggung Jawab     : ${config.PENANGGUNG_JAWAB}`);
}

module.exports = tampilkanBiodata;
