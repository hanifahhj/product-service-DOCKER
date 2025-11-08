const express = require('express');
const cors = require('cors'); // <-- WAJIB: Impor paket CORS
const app = express();

app.use(cors()); // <-- WAJIB: Menggunakan middleware CORS

//Dummy data produk
const products = [
  { id: 1, name: 'iPhone 17 Pro Max', price: 100, Description: 'This is iPhone 17 Pro Max' },
  { id: 2, name: 'Microwave', price: 150, Description: 'This is Microwave' },
  { id: 3, name: 'Laptop Macbook', price: 200, Description: 'This is Laptop Macbook' },
];

// Endpoint untuk mendapatkan daftar produk
app.get('/products', (req, res) => {
  res.json(products);
});

// Endpoint untuk mendapatkan detail produk berdasarkan ID
app.get('/products/:id', (req, res) => {
  const productId = parseInt(req.params.id);
  const product = products.find(p => p.id === productId);

  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Product not found' });
  }
});

// Menjalankan server pada port 3000
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Product service is running on port ${PORT}`);
});