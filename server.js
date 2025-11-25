/*
  Express Server untuk APK CRUD Siswa
  Author: Pandu Diaz Nugraha
  Versi: 2.0.0
  Tanggal: 25 November 2025
*/

const express = require('express');
const cors = require('cors');
const siswaRoutes = require('./routes/siswa');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', siswaRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'Backend API is running', timestamp: new Date() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Route tidak ditemukan' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: 'Internal server error', message: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log('\n╔══════════════════════════════════════╗');
  console.log('║  🚀 APK CRUD SISWA SERVER             ║');
  console.log('║  📍 http://localhost:' + PORT + '     ║');
  console.log('╚════════════════════════════════════════╝\n');
  console.log('✅ Server berjalan dan siap melayani request');
  console.log('📚 API Documentation:');
  console.log('   GET    /api/siswa         - Ambil semua data');
  console.log('   GET    /api/siswa/:kode   - Ambil data spesifik');
  console.log('   POST   /api/siswa         - Tambah data');
  console.log('   PUT    /api/siswa/:kode   - Update data');
  console.log('   DELETE /api/siswa/:kode   - Hapus data\n');
});
