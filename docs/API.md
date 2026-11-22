# API Spec

| Method | Route | Purpose | Auth? | Story |
|---|---|---|---|---|
| POST | `/users` | Create account | No | 1 |
| POST | `/login` | Log in, return token/session | No | 2 |
| GET | `/items` | All items | No | 8, 10 |
| GET | `/items/:id` | One item | No | 5, 9 |
| GET | `/users/:id/items` | A user's inventory | Yes | 4 |
| POST | `/items` | Create item | Yes | 3 |
| PATCH | `/items/:id` | Edit item | Yes, owner only | 6 |
| DELETE | `/items/:id` | Delete item | Yes, owner only | 7 |

## Notes
- Check ownership **on the server** for PATCH and DELETE, not just by hiding buttons.
- Never return password hashes in responses.
- Enable CORS (or use a dev proxy) between the client and server ports.
- Use consistent status codes (e.g. 201 create, 200 ok, 401 unauthenticated, 403 not owner, 404 not found).
