const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '..', 'data', 'products.json');

async function readProducts() {
  const raw = await fs.readFile(dataPath, 'utf8');
  return JSON.parse(raw || '[]');
}

async function writeProducts(products) {
  await fs.writeFile(dataPath, JSON.stringify(products, null, 2));
}

router.get('/', async (_req, res) => {
  const products = await readProducts();
  res.json(products);
});

router.post('/', async (req, res) => {
  const products = await readProducts();
  const product = req.body;

  if (!product.name || product.price == null || product.stock == null || !product.status) {
    return res.status(400).json({ message: 'Data produk belum lengkap.' });
  }

  const newProduct = {
    id: products.length ? Math.max(...products.map((item) => item.id)) + 1 : 1,
    name: product.name,
    category: product.category || 'General',
    price: Number(product.price),
    stock: Number(product.stock),
    status: product.status,
    description: product.description || ''
  };

  products.push(newProduct);
  await writeProducts(products);
  res.status(201).json(newProduct);
});

router.put('/:id', async (req, res) => {
  const products = await readProducts();
  const id = Number(req.params.id);
  const index = products.findIndex((item) => item.id === id);

  if (index === -1) {
    return res.status(404).json({ message: 'Produk tidak ditemukan.' });
  }

  products[index] = {
    ...products[index],
    ...req.body,
    id,
    price: Number(req.body.price ?? products[index].price),
    stock: Number(req.body.stock ?? products[index].stock)
  };

  await writeProducts(products);
  res.json(products[index]);
});

router.delete('/:id', async (req, res) => {
  const products = await readProducts();
  const id = Number(req.params.id);
  const filtered = products.filter((item) => item.id !== id);

  if (filtered.length === products.length) {
    return res.status(404).json({ message: 'Produk tidak ditemukan.' });
  }

  await writeProducts(filtered);
  res.json({ message: 'Produk berhasil dihapus.' });
});

module.exports = router;
