# User Stories

Each story maps to a GitHub issue in this repo (#1–#10). Check off criteria as you build; close the issue when every box is checked.

| # | Story | Label | Page(s) | API |
|---|---|---|---|---|
| 1 | Create an account | auth | `/register` | `POST /users` |
| 2 | Log in | auth | `/login` | `POST /login` |
| 3 | Create an item | manager | `/items/new` | `POST /items` |
| 4 | See my inventory | manager | `/inventory` | `GET /users/:id/items` |
| 5 | See one of my items | manager | `/items/:id` | `GET /items/:id` |
| 6 | Edit an item | manager | `/items/:id` | `PATCH /items/:id` |
| 7 | Delete an item | manager | `/items/:id` | `DELETE /items/:id` |
| 8 | Visitor: view all items | visitor | `/items` | `GET /items` |
| 9 | Visitor: view one item | visitor | `/items/:id` | `GET /items/:id` |
| 10 | Manager: view all items | manager | `/items` | `GET /items` |

---

## 1. Create an account
> As an inventory manager I want to be able to create an account so that I can track my inventory.

- [ ] Registration form (first name, last name, username, password)
- [ ] Password stored hashed
- [ ] Duplicate username handled with a clear error

## 2. Log in
> As an inventory manager I want to be able to log into my account so that I can see my inventory of items.

- [ ] Login form (username, password)
- [ ] Invalid credentials show an error
- [ ] After logging in, the user is **redirected to their inventory of items**
- [ ] Logged-in state persists across page navigation; logout available

## 3. Create an item
> As an inventory manager I want to be able to create a new item so that I can share my item details with the world.

- [ ] Form with name, description, and quantity
- [ ] Item is saved to the logged-in user
- [ ] After the item is created, the user is **redirected to their inventory of items**
- [ ] An item displays name, description, and quantity

## 4. See my inventory
> As an inventory manager I want to be able to see my entire inventory of items.

- [ ] Shows only the logged-in user's items
- [ ] Each item displays the **first 100 characters** of its description, with **"..."** if longer than 100 characters
- [ ] Each item links to its detail page

## 5. See one of my items
> As an inventory manager I want to be able to see any individual item I have added.

- [ ] Full item information displayed (full description, not truncated)

## 6. Edit an item
> As an inventory manager I want to be able to edit an item so that I can fix any mistakes I made creating it.

- [ ] Edit control visible only to the item's owner
- [ ] When edit mode is toggled, **the page remains the same and the fields become editable**
- [ ] Save persists changes; Cancel reverts
- [ ] Server rejects edits from non-owners

## 7. Delete an item
> As an inventory manager I want to be able to delete an item so that I can remove any unwanted content.

- [ ] Delete control visible only to the item's owner
- [ ] After deleting, the user is **redirected to their inventory of items**
- [ ] Server rejects deletes from non-owners

## 8. Visitor: view all items
> As a visitor, who is not logged in, I want to be able to view all items created by every inventory manager so that I can browse every item.

- [ ] Works without logging in
- [ ] Shows items from every user
- [ ] Each item displays the **first 100 characters** of its description, with **"..."** if longer than 100 characters

## 9. Visitor: view one item
> As a visitor, who is not logged in, I want to be able to view a specific item created by any user so that I can see all of its details.

- [ ] Works without logging in
- [ ] Full item details displayed
- [ ] No edit/delete controls shown

## 10. Manager: view all items
> As an inventory manager I want to be able to view all items created by every inventory manager so that I can browse every item.

- [ ] Logged-in users can reach the all-items page
- [ ] Shows items from every user, with the same 100-character truncation
- [ ] Edit/delete appear only on the user's own items
