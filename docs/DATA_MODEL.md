# Data Model

> Confirm field names against the ERD provided in the assessment.

## users
| Column | Type | Notes |
|---|---|---|
| id | integer | Primary key |
| first_name | string | |
| last_name | string | |
| username | string | Unique |
| password | string | Hashed, never plain text |

## items
| Column | Type | Notes |
|---|---|---|
| id | integer | Primary key |
| user_id | integer | Foreign key → users.id |
| item_name | string | |
| description | text | |
| quantity | integer | |

## Relationship
One **user** has many **items** (one-to-many via `items.user_id`).

```
users 1 ────< items
```

## Seed data
- 2–3 users with known test passwords (document one in the README)
- About 10 items spread across those users
- Several descriptions **longer than 100 characters**, to test the "..." truncation
