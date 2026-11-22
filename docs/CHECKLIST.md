# Requirements Checklist

## Requirements
- [ ] Code available to instructors via the submission link (front end and back end visible)
- [ ] Works in Google Chrome
- [ ] Uses a front end, back end, and database
- [ ] DB has User and Item entities in a one-to-many relationship
- [ ] Styled with a sensible component layout
- [ ] No code-generating tools used

## Stories
- [ ] 1. Create an account
- [ ] 2. Log in → redirected to my inventory
- [ ] 3. Create an item (name, description, quantity) → redirected to my inventory
- [ ] 4. See my inventory: descriptions cut at 100 chars with "..."
- [ ] 5. See any of my items in full
- [ ] 6. Edit an item: edit mode toggles on the same page, fields become editable
- [ ] 7. Delete an item → redirected to my inventory
- [ ] 8. Visitor sees all items: descriptions cut at 100 chars with "..."
- [ ] 9. Visitor sees any single item in full
- [ ] 10. Logged-in manager sees all items from every manager

## Easy to miss
- [ ] Truncation on **both** list pages, not the detail page
- [ ] All 3 redirects (login, create, delete)
- [ ] Passwords hashed
- [ ] Server-side ownership check on edit/delete
- [ ] CORS configured
- [ ] Seed data includes long descriptions
- [ ] README run steps tested from a clean clone
- [ ] Repo public or shared with graders before submitting

## Stretch (noted, not scored)
- [ ] Deployed
- [ ] docker-compose to run everything with one command
