const express = require('express');
const app = express();

//Dummy data produk
const dosen = [
  { 
    id: 1, 
    NIDN: '0415088001', 
    nama: 'Dr. Rina Puspitasari, S.Kom., M.T.', 
    email: 'rina.puspitasari@fkip.ac.id', 
    NoHp: '081123456701', 
    alamat: 'Jl. Diponegoro No. 45, Bandung' 
  },
  { 
    id: 2, 
    NIDN: '0005077502', 
    nama: 'Prof. Budi Santoso, Ph.D.', 
    email: 'budi.santoso@fmipa.ac.id', 
    NoHp: '081378901202', 
    alamat: 'Komplek Griya Indah Blok C-5, Surabaya' 
  },
  { 
    id: 3, 
    NIDN: '0420018803', 
    nama: 'Ahmad Fauzi, S.E., M.M.', 
    email: 'ahmad.fauzi@feb.ac.id', 
    NoHp: '085243210903', 
    alamat: 'Perumahan Elite Abadi No. 12B, Jakarta' 
  },
  { 
    id: 4, 
    NIDN: '0310049004', 
    nama: 'Siti Aminah, M.Pd.', 
    email: 'siti.aminah@fsrd.ac.id', 
    NoHp: '087798765404', 
    alamat: 'Jalan Pahlawan Revolusi Gg. 3, Semarang' 
  },
  { 
    id: 5, 
    NIDN: '0025097805', 
    nama: 'Dr. Ir. Joko Susilo, M.Eng.', 
    email: 'joko.susilo@ft.ac.id', 
    NoHp: '082167890105', 
    alamat: 'Komp. Dosen Blok H-10, Yogyakarta' 
  },
  { 
    id: 6, 
    NIDN: '0101018506', 
    nama: 'Maria Ulfah, S.H., M.H.', 
    email: 'maria.ulfah@fh.ac.id', 
    NoHp: '081954321006', 
    alamat: 'Jl. Veteran No. 7, Medan' 
  },
  { 
    id: 7, 
    NIDN: '0308069207', 
    nama: 'Bambang Kusuma, M.A.', 
    email: 'bambang.kusuma@fisip.ac.id', 
    NoHp: '085611223307', 
    alamat: 'Jalan Gatot Subroto No. 22A, Palembang' 
  },
  { 
    id: 8, 
    NIDN: '0011037608', 
    nama: 'Dr. Citra Dewi, M.Kes.', 
    email: 'citra.dewi@fkes.ac.id', 
    NoHp: '089600998808', 
    alamat: 'Gedung Rektorat Lt. 3, Ruang 301, Makassar' 
  },
  { 
    id: 9, 
    NIDN: '0414078309', 
    nama: 'Haris Wijaya, S.T., M.Sc.', 
    email: 'haris.wijaya@ftsp.ac.id', 
    NoHp: '081288776609', 
    alamat: 'Jl. Cempaka Putih Raya No. 15, Bali' 
  },
  { 
    id: 10, 
    NIDN: '0022057910', 
    nama: 'Dewi Kartika, M.Kom.', 
    email: 'dewi.kartika@fti.ac.id', 
    NoHp: '081701020310', 
    alamat: 'Komplek Permata Biru Blok A-9, Pontianak' 
  },
];

// Endpoint untuk mendapatkan daftar produk
app.get('/dosen', (req, res) => {
  res.json(dosen);
});

// Endpoint untuk mendapatkan detail produk berdasarkan ID
app.get('/dosen/:id', (req, res) => {
  const dosenId = parseInt(req.params.id);
  const dosen = dosen.find(p => p.id === dosenId);

  if (dosen) {
    res.json(dosen);
  } else {
    res.status(404).json({ message: 'Dosen not found' });
  }
});
// Menjalankan server pada port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Service dosen is running on port ${PORT}`);
});