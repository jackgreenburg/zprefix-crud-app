require('dotenv').config();

const shared = {
  client: 'pg',
  migrations: { directory: './db/migrations' },
  seeds: { directory: './db/seeds' },
};

module.exports = {
  development: {
    ...shared,
    connection: process.env.DATABASE_URL,
  },
  production: {
    ...shared,
    connection: {
      connectionString: process.env.DATABASE_URL,
      ssl: { rejectUnauthorized: false },
    },
  },
};