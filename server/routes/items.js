const express = require('express');
const db = require('../db');
const requireAuth = require('../middleware/requireAuth');

const router = express.Router();

const itemColumns = ['id', 'user_id', 'item_name', 'description', 'quantity'];

// Checks the request body
function parseItemInput(body, { partial = false } = {}) {
  const errors = [];
  const data = {};

  if (!partial || body.item_name !== undefined) {
    const name = typeof body.item_name === 'string' ? body.item_name.trim() : '';
    if (!name) errors.push('Item name is required');
    else data.item_name = name;
  }

  if (body.description !== undefined) {
    if (body.description !== null && typeof body.description !== 'string') {
      errors.push('Description must be text');
    } else {
      data.description = body.description;
    }
  }

  if (!partial || body.quantity !== undefined) {
    const quantity = Number(body.quantity);
    if (body.quantity === '' || body.quantity === null || !Number.isInteger(quantity) || quantity < 0) {
      errors.push('Quantity must be a whole number, 0 or more');
    } else {
      data.quantity = quantity;
    }
  }

  return { data, errors };
}

// Finds an item and checks the logged-in user owns it
// Sends the error response itself and returns null if anything is wrong
async function findOwnedItem(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    res.status(400).json({ error: 'Item id must be a number' });
    return null;
  }

  const item = await db('items').where({ id }).first();
  if (!item) {
    res.status(404).json({ error: 'Item not found' });
    return null;
  }
  if (item.user_id !== req.user.id) {
    res.status(403).json({ error: 'You can only change your own items' });
    return null;
  }
  return item;
}

// GET /items: all items from every user
router.get('/', async (req, res) => {
  try {
    const items = await db('items').select(itemColumns).orderBy('id');
    res.json(items);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

// GET /items/:id: one item
router.get('/:id', async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'Item id must be a number' });
  }

  try {
    const item = await db('items').select(itemColumns).where({ id }).first();
    if (!item) {
      return res.status(404).json({ error: 'Item not found' });
    }
    res.json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch item' });
  }
});

// POST /items: create an item for the logged-in user
router.post('/', requireAuth, async (req, res) => {
  const { data, errors } = parseItemInput(req.body);
  if (errors.length) {
    return res.status(400).json({ error: errors.join('. ') });
  }

  try {
    const [item] = await db('items')
      .insert({ ...data, user_id: req.user.id })
      .returning(itemColumns);
    res.status(201).json(item);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// PATCH /items/:id: edit your own item
router.patch('/:id', requireAuth, async (req, res) => {
  const { data, errors } = parseItemInput(req.body, { partial: true });
  if (errors.length) {
    return res.status(400).json({ error: errors.join('. ') });
  }
  if (Object.keys(data).length === 0) {
    return res.status(400).json({ error: 'Nothing to update' });
  }

  try {
    const item = await findOwnedItem(req, res);
    if (!item) return;

    const [updated] = await db('items')
      .where({ id: item.id })
      .update({ ...data, updated_at: db.fn.now() })
      .returning(itemColumns);
    res.json(updated);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// DELETE /items/:id: delete your own item
router.delete('/:id', requireAuth, async (req, res) => {
  try {
    const item = await findOwnedItem(req, res);
    if (!item) return;

    await db('items').where({ id: item.id }).del();
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to delete item' });
  }
});
module.exports = router;
