/*  Fungsi CRUD untuk Data Siswa (MySQL Version)
  Author: Pandu Diaz Nugraha
  Versi: 2.0.0
  Tanggal: 25 November 2025
*/

const pool = require('../config/database');

// CREATE - Menambah data siswa baru
async function tambahSiswa(siswa) {
  try {
    // Validasi input
    if (!siswa.kode_siswa || !siswa.nama_siswa || !siswa.alamat_siswa || !siswa.tgl_lahir || !siswa.jurusan) {
      console.log('❌ Error: Semua field harus diisi!');
      return false;
    }

    const connection = await pool.getConnection();
    
    // Cek apakah kode siswa sudah ada
    const [existingRows] = await connection.query(
      'SELECT * FROM siswa WHERE kode_siswa = ?',
      [siswa.kode_siswa]
    );

    if (existingRows.length > 0) {
      console.log('❌ Error: Kode siswa sudah terdaftar!');
      connection.release();
      return false;
    }

    // Insert data baru
    await connection.query(
      'INSERT INTO siswa (kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan) VALUES (?, ?, ?, ?, ?)',
      [siswa.kode_siswa, siswa.nama_siswa, siswa.alamat_siswa, siswa.tgl_lahir, siswa.jurusan]
    );

    console.log('✅ Data siswa berhasil ditambahkan!');
    connection.release();
    return true;

  } catch (error) {
    console.error('❌ Error:', error.message);
    return false;
  }
}

// READ - Membaca semua data siswa
async function bacaSemua() {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM siswa ORDER BY kode_siswa');
    connection.release();
    
    if (rows.length === 0) {
      console.log('ℹ️  Tidak ada data siswa');
    }
    
    return rows;

  } catch (error) {
    console.error('❌ Error:', error.message);
    return [];
  }
}

// READ - Mencari data siswa berdasarkan kode
async function cariSiswa(kodeSiswa) {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query(
      'SELECT * FROM siswa WHERE kode_siswa = ?',
      [kodeSiswa]
    );
    connection.release();

    if (rows.length === 0) {
      console.log(`❌ Error: Data siswa dengan kode ${kodeSiswa} tidak ditemukan!`);
      return null;
    }

    return rows[0];

  } catch (error) {
    console.error('❌ Error:', error.message);
    return null;
  }
}

// UPDATE - Mengubah data siswa
async function updateSiswa(kodeSiswa, dataBaru) {
  try {
    const connection = await pool.getConnection();

    // Cek apakah data ada
    const [existingRows] = await connection.query(
      'SELECT * FROM siswa WHERE kode_siswa = ?',
      [kodeSiswa]
    );

    if (existingRows.length === 0) {
      console.log(`❌ Error: Data siswa dengan kode ${kodeSiswa} tidak ditemukan!`);
      connection.release();
      return false;
    }

    // Update data
    const fields = Object.keys(dataBaru).filter(key => key !== 'kode_siswa');
    const values = fields.map(field => dataBaru[field]);
    values.push(kodeSiswa);

    const updateQuery = `UPDATE siswa SET ${fields.map(f => `${f} = ?`).join(', ')} WHERE kode_siswa = ?`;
    await connection.query(updateQuery, values);

    console.log('✅ Data siswa berhasil diperbarui!');
    connection.release();
    return true;

  } catch (error) {
    console.error('❌ Error:', error.message);
    return false;
  }
}

// DELETE - Menghapus data siswa
async function hapusSiswa(kodeSiswa) {
  try {
    const connection = await pool.getConnection();

    // Cek apakah data ada
    const [existingRows] = await connection.query(
      'SELECT * FROM siswa WHERE kode_siswa = ?',
      [kodeSiswa]
    );

    if (existingRows.length === 0) {
      console.log(`❌ Error: Data siswa dengan kode ${kodeSiswa} tidak ditemukan!`);
      connection.release();
      return false;
    }

    // Hapus data
    await connection.query('DELETE FROM siswa WHERE kode_siswa = ?', [kodeSiswa]);

    console.log('✅ Data siswa berhasil dihapus!');
    connection.release();
    return true;

  } catch (error) {
    console.error('❌ Error:', error.message);
    return false;
  }
}

module.exports = {
  tambahSiswa,
  bacaSemua,
  cariSiswa,
  updateSiswa,
  hapusSiswa
};
