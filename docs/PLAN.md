# Project Plan

## Assessment focus
- My own React front-end code
- My own server (Express), not an existing service
- My own database
- Basic CSS (styling and layout)
- Front end and back end communicating
- Deployment (noted, not scored)

No code-generating tools (e.g. AWS Amplify).

## Front-end pages

| Route | Page | Notes |
|---|---|---|
| `/register` | Create account | Story 1 |
| `/login` | Log in | Story 2: redirect to `/inventory` on success |
| `/items` | All items (public) | Stories 8, 10: name, 100-char description + "...", quantity; each links to detail |
| `/items/:id` | Item detail (public) | Stories 5, 9: full info. Owner sees Edit/Delete |
| `/inventory` | My inventory | Story 4: same card layout, truncated descriptions, "New Item" button |
| `/items/new` | Create item | Story 3: redirect to `/inventory` on submit |

**Navbar:** All Items · My Inventory · Login/Logout

**Edit (story 6):** toggling edit mode keeps you on the same page; fields become editable, with Save/Cancel.
**Delete (story 7):** redirect to `/inventory` afterward.

## Build order (rubric-driven)

Get every rubric row working at a basic level before polishing anything.

1. **Skeleton:** client and server running, DB connected
2. **DB:** migrations and seeds; `GET /items` returns seed data
3. **Read UI:** All Items and Item Detail fetching from the API (stories 8, 9)
4. **Auth:** register, login, logged-in state in the client (stories 1, 2, 10)
5. **Create:** `POST /items` and the New Item form with redirect (story 3)
6. **My Inventory:** user-filtered route and page (story 4)
7. **Edit and Delete:** `PATCH`, `DELETE`, in-place edit toggle, delete redirect (stories 6, 7)
8. **CSS pass:** layout, card grid, forms; check in Chrome
9. **Wrap-up:** README run steps; test from a clean clone

## Rubric targets (Exceptional)

| Row | What "Exceptional" needs |
|---|---|
| User interface | Fully matches the specified functionality (all 10 stories) |
| App-Server Communication | All CRUD calls communicate with the API correctly |
| Server | GET, POST, PUT/PATCH, DELETE routes |
| DB Interaction | DB performs all CRUD operations |
| Authentication | Fully matches the specified functionality |
