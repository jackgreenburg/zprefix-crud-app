require('dotenv').config();
const express = require('express');
const cors = require('cors');
const itemsRouter = require('./routes/items');
const { router: usersRouter } = require('./routes/users');
const authRouter = require('./routes/auth');

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Inventory API is running');
});

app.use('/items', itemsRouter);
app.use('/users', usersRouter);
app.use('/login', authRouter);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
