const express = require('express');
const bcrypt = require('bcrypt');
const db = require('../db');
const { makeToken, publicUserColumns } = require('./users');

const router = express.Router();

// POST /login
router.post('/', async (req, res) => {
  const username = req.body.username?.trim();
  const { password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  try {
    const user = await db('users').where({ username }).first();
    const valid = user && (await bcrypt.compare(password, user.password));

    if (!valid) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const publicUser = Object.fromEntries(publicUserColumns.map((col) => [col, user[col]]));
    res.json({ user: publicUser, token: makeToken(publicUser) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to log in' });
  }
});

module.exports = router;
