# Product Browser API

A backend service built using Node.js, Express, and PostgreSQL that supports browsing a large product catalog (~200,000 products) with fast pagination, category filtering, and deployment on a public URL.

## Live Demo

**API URL:**
https://pagination-assignment-1.onrender.com/api/products

## Repository

**GitHub:**
https://github.com/TriptiP-Code/Pagination-Assignment

---

## Features

* Browse 200,000+ products
* Sort products by newest first
* Filter products by category
* Cursor-based pagination (Keyset Pagination)
* PostgreSQL database
* Optimized database indexing
* Seed script for generating large datasets
* Public deployment using Render and Neon

---

## Tech Stack

### Backend

* Node.js
* Express.js

### Database

* PostgreSQL
* Neon

### Hosting

* Render

### Data Generation

* Faker.js

---

## Project Structure

```text
product-browser-api
│
├── package.json
├── sql
│   └── schema.sql
│
└── src
    ├── app.js
    ├── server.js
    │
    ├── config
    │   └── db.js
    │
    ├── controllers
    │   └── productController.js
    │
    ├── routes
    │   └── productRoutes.js
    │
    ├── services
    │   └── productService.js
    │
    ├── utils
    │   └── cursor.js
    │
    └── seed
        └── seedProducts.js
```

---

## Database Schema

Each product contains:

| Column     | Type      |
| ---------- | --------- |
| id         | BIGSERIAL |
| name       | VARCHAR   |
| category   | VARCHAR   |
| price      | NUMERIC   |
| created_at | TIMESTAMP |
| updated_at | TIMESTAMP |

---

## Indexes

To support fast queries on large datasets:

```sql
CREATE INDEX idx_products_updated_id
ON products(updated_at DESC, id DESC);

CREATE INDEX idx_products_category_updated_id
ON products(category, updated_at DESC, id DESC);
```

These indexes improve:

* Sorting by newest products
* Category filtering
* Cursor pagination performance

---

## API Endpoints

### Get Products

```http
GET /api/products
```

Example:

```http
GET /api/products?limit=20
```

Response:

```json
{
  "items": [...],
  "nextCursor": "cursor_value"
}
```

---

### Filter by Category

```http
GET /api/products?category=Beauty
```

---

### Cursor Pagination

```http
GET /api/products?cursor=<cursor_value>
```

---

### Combined Filter + Pagination

```http
GET /api/products?category=Beauty&cursor=<cursor_value>
```

---

## Cursor Pagination

The cursor stores:

```json
{
  "updatedAt": "...",
  "id": "..."
}
```

and queries products using:

```sql
WHERE (updated_at, id) < (cursor_updated_at, cursor_id)
ORDER BY updated_at DESC, id DESC
LIMIT 20
```

## Data Generation

Seed script generates 200,000 product records.

Run:

```bash
npm run seed
```

Script uses Faker.js and batch inserts for better performance.

---

## Local Setup

### Clone Repository

```bash
git clone <repository-url>
cd product-browser-api
```

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env` file:

```env
DATABASE_URL=your_postgresql_connection_string
PORT=5000
```

### Run Development Server

```bash
npm run dev
```

### Start Server

```bash
npm start
```

---

## Deployment

### Backend

* Render

### Database

* Neon PostgreSQL

---

## Testing Performed

* Seeded 200,000 products successfully
* Verified pagination across multiple pages
* Verified category filtering
* Tested insertion of new products while browsing
* Confirmed no duplicate records appeared during pagination
* Verified public deployment

---

## AI Usage

AI tools were used as development assistants for:

* Exploring pagination strategies
* Reviewing implementation approaches
* Accelerating development

All code was reviewed, tested, and understood before use. Pagination behavior and database queries were validated through manual testing.

---

## Future Improvements

* Snapshot-based browsing sessions
* Automated unit and integration tests
* Swagger/OpenAPI documentation
* Monitoring and logging
* Frontend UI for product browsing

---
