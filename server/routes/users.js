const express = require('express');
const fs = require('fs/promises');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '..', 'data', 'users.json');

async function readUsers() {
  const raw = await fs.readFile(dataPath, 'utf8');
  return JSON.parse(raw || '[]');
}

router.get('/', async (_req, res) => {
  const users = await readUsers();
  res.json(users.map(({ password, ...user }) => user));
});

router.post('/login', async (req, res) => {
  const users = await readUsers();
  const { email, password } = req.body;
  const user = users.find((item) => item.email === email && item.password === password);

  if (!user) {
    return res.status(401).json({ message: 'Email atau password salah.' });
  }

  const { password: _password, ...safeUser } = user;
  res.json(safeUser);
});

module.exports = router;
