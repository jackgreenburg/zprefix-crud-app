# Z-Prefix CRUD App — Inventory Manager

Full-stack inventory app for Stage 3 of the Z-Prefix Rigorous Award Pipeline.

- **Inventory managers** can create an account, log in, and create, view, edit, and delete their own items.
- **Visitors** (not logged in) can browse every item and view any single item.

## Tech Stack

| Layer | Choice |
|---|---|
| Front end | React + React Router |
| Server | Express (Node.js) |
| Database | PostgreSQL + Knex (migrations/seeds) |
| Auth | bcrypt password hashing + session cookie or JWT |

## Repo Layout

```
client/   React front end
server/   Express API + Knex migrations/seeds
docs/     Stories, plan, data model, API spec, checklist
```

## Docs
- [User stories & acceptance criteria](docs/STORIES.md): also tracked as [issues](../../issues)
- [Project plan & build order](docs/PLAN.md)
- [Data model (ERD)](docs/DATA_MODEL.md)
- [API spec](docs/API.md)
- [Requirements checklist](docs/CHECKLIST.md)

## Getting Started

> Fill this in as you build. Graders will follow it from a clean clone.

### Prerequisites
- Node.js (version: ___)
- PostgreSQL (or Docker)
- Google Chrome

### Database
1. Create the database: `___`
2. Run migrations: `___`
3. Run seeds: `___`

### Server
1. `cd server`
2. Install: `___`
3. Environment variables (`.env`): `___`
4. Start: `___` → runs on port `___`

### Client
1. `cd client`
2. Install: `___`
3. Start: `___` → runs on port `___`

### Seeded test login
- Username: `___`
- Password: `___`
