const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();

const publicUserColumns = ['id', 'first_name', 'last_name', 'username'];

function makeToken(user) {
  return jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET, {
    expiresIn: '1d',
  });
}

// POST /users: create an account
router.post('/', async (req, res) => {
  const first_name = req.body.first_name?.trim();
  const last_name = req.body.last_name?.trim();
  const username = req.body.username?.trim();
  const { password } = req.body;

  if (!first_name || !last_name || !username || !password) {
    return res
      .status(400)
      .json({ error: 'First name, last name, username, and password are required' });
  }

  try {
    const existing = await db('users').where({ username }).first();
    if (existing) {
      return res.status(409).json({ error: 'That username is already taken' });
    }

    const hashed = await bcrypt.hash(password, 10);
    const [user] = await db('users')
      .insert({ first_name, last_name, username, password: hashed })
      .returning(publicUserColumns);

    res.status(201).json({ user, token: makeToken(user) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create account' });
  }
});

// GET /users/:id/items: the logged-in user's own items
router.get('/:id/items', requireAuth, async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'User id must be a number' });
  }
  if (id !== req.user.id) {
    return res.status(403).json({ error: 'You can only view your own inventory' });
  }

  try {
    const items = await db('items')
      .select('id', 'user_id', 'item_name', 'description', 'quantity')
      .where({ user_id: id })
      .orderBy('id');
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch inventory' });
  }
});

module.exports = { router, makeToken, publicUserColumns };
