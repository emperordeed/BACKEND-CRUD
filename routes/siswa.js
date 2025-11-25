/*
  Routes untuk API CRUD Siswa
  Author: Pandu Diaz Nugraha
  Versi: 2.0.0
  Tanggal: 25 November 2025
*/

const express = require('express');
const router = express.Router();
const crud = require('../logic/crudSiswa');

// GET - Ambil semua data siswa
router.get('/siswa', async (req, res) => {
  try {
    const data = await crud.bacaSemua();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET - Ambil siswa berdasarkan kode
router.get('/siswa/:kode', async (req, res) => {
  try {
    const data = await crud.cariSiswa(req.params.kode);
    if (!data) {
      return res.status(404).json({ error: 'Data siswa tidak ditemukan' });
    }
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST - Tambah siswa baru
router.post('/siswa', async (req, res) => {
  try {
    const { kode_siswa, nama_siswa, alamat_siswa, tgl_lahir, jurusan } = req.body;

    // Validasi
    if (!kode_siswa || !nama_siswa || !alamat_siswa || !tgl_lahir || !jurusan) {
      return res.status(400).json({ error: 'Semua field harus diisi' });
    }

    const result = await crud.tambahSiswa({
      kode_siswa,
      nama_siswa,
      alamat_siswa,
      tgl_lahir,
      jurusan
    });

    if (result) {
      res.status(201).json({ message: 'Data siswa berhasil ditambahkan' });
    } else {
      res.status(400).json({ error: 'Gagal menambahkan data siswa' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT - Update siswa
router.put('/siswa/:kode', async (req, res) => {
  try {
    const { nama_siswa, alamat_siswa, tgl_lahir, jurusan } = req.body;

    // Validasi
    if (!nama_siswa || !alamat_siswa || !tgl_lahir || !jurusan) {
      return res.status(400).json({ error: 'Semua field harus diisi' });
    }

    const result = await crud.updateSiswa(req.params.kode, {
      nama_siswa,
      alamat_siswa,
      tgl_lahir,
      jurusan
    });

    if (result) {
      res.json({ message: 'Data siswa berhasil diperbarui' });
    } else {
      res.status(400).json({ error: 'Gagal memperbarui data siswa' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DELETE - Hapus siswa
router.delete('/siswa/:kode', async (req, res) => {
  try {
    const result = await crud.hapusSiswa(req.params.kode);

    if (result) {
      res.json({ message: 'Data siswa berhasil dihapus' });
    } else {
      res.status(400).json({ error: 'Gagal menghapus data siswa' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
