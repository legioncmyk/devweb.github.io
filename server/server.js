const express = require('express');
const path = require('path');

const productRoutes = require('./routes/products');
const userRoutes = require('./routes/users');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'client')));

app.use('/products', productRoutes);
app.use('/users', userRoutes);

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'client', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`ZALLSTORE DIGITAL HUB running on http://localhost:${PORT}`);
});
