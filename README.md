# Z-Prefix CRUD App — Inventory Manager

Full-stack inventory app for Stage 3 of the Z-Prefix Rigorous Award Pipeline.

- **Inventory managers** can create an account, log in, and create, view, edit, and delete their own items.
- **Visitors** (not logged in) can browse every item and view any single item.

## Live Demo

**https://greenburg.page**, with the API at https://api.greenburg.page.

> **The first load may be slow.** The API runs on a free plan that sleeps after periods without traffic.

## Tech Stack

| Layer     | Choice                                                         |
| --------- | -------------------------------------------------------------- |
| Front end | React + React Router                                           |
| Server    | Express (Node.js)                                              |
| Database  | PostgreSQL + Knex (migrations/seeds)                           |
| Auth      | bcrypt password hashing + JWT (`Authorization: Bearer` header) |

## Repo Layout

```
client/   React front end
server/   Express API + Knex migrations/seeds
```

## Getting Started

### Prerequisites

- Node.js 22 or newer
- Docker (for the PostgreSQL database)
- Google Chrome

### 1. Start the database

```
docker run --name inventory-db \
  -e POSTGRES_PASSWORD=pswd \
  -e POSTGRES_DB=inventory \
  -p 5432:5432 \
  -v inventory-data:/var/lib/postgresql \
  -d postgres:19
```

If the container already exists, start it with `docker start inventory-db`.

### 2. Set up and start the server

```
cd server
npm install
cp .env.example .env
```

Set `JWT_SECRET` in `.env` a random string of your choice.

Then create the tables, load the sample data, and start the server:

```
npm run migrate
npm run seed
npm run dev
```

The API runs at http://localhost:8080.

### 3. Start the client

In a second terminal:

```
cd client
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173 in Chrome.

### Test logins

The seed creates three users, all with the password `password123`:

| Username   | Items   |
| ---------- | ------- |
| `briggs55` | 4 frogs |
| `brian54`  | 3 frogs |
| `peanut33` | 3 frogs |

Run `npm run seed` in `server/` at any time to reset the data.

## API

| Method | Route              | Purpose               | Auth       |
| ------ | ------------------ | --------------------- | ---------- |
| POST   | `/users`           | Create an account     | No         |
| POST   | `/login`           | Log in, returns a JWT | No         |
| GET    | `/items`           | All items             | No         |
| GET    | `/items/:id`       | One item              | No         |
| GET    | `/users/:id/items` | Your own items        | Yes        |
| POST   | `/items`           | Create an item        | Yes        |
| PATCH  | `/items/:id`       | Edit your item        | Yes, owner |
