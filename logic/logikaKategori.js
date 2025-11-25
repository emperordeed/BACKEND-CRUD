/*
  Fungsi untuk menentukan kategori kelulusan siswa
  Author: Pandu Diaz Nugraha
  Versi: 1.0.0
  Tanggal: 23 September 2025
*/
function tentukanKategori(tahunLulus) {
  // Jika tahun lulus <2019
  if (tahunLulus < 2019) {
    return 'Lulus Sebelum Covid';
  }
  // Jika tahun lulus 2019-2021
  else if (tahunLulus >= 2019 && tahunLulus <= 2021) {
    return 'Lulus Saat Covid';
  }
  // Jika tahun lulus >2021
  else {
    return 'Lulus Setelah Covid';
  }
}

module.exports = tentukanKategori;
