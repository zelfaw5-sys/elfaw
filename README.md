# COMP229 Assignment 3 �� Marketplace

An Express REST API backed by MongoDB through Mongoose, with one server-rendered EJS product list.

## Run locally

1. Start MongoDB on port 27017. The app defaults to `mongodb://127.0.0.1:27017/Marketplace`. Set the `MONGODB_URI` environment variable to use a different connection. Keep credentials outside the repository.
2. Open this folder in Visual Studio Code. From the integrated terminal, run:

    npm install
    npm run seed
    npm start

3. Open <http://127.0.0.1:3000/> for the welcome response or <http://127.0.0.1:3000/products> for the EJS catalog.
4. Run `npm test` in a second terminal to verify the live API. It creates, updates, and deletes a temporary product. Use the seeded development database for this check.

The seed adds the `Men`, `Women`, and `teens` records to `categories` and three sample products to `product`. The Mongoose version is pinned for compatibility with the course's MongoDB 3.6 installation. Use Node.js 18 or newer for the verification script.

## Product API

| Method | Path | Success |
| --- | --- | --- |
| GET | `/api/products` | 200, all products |
| GET | `/api/products/:id` | 200, one product |
| POST | `/api/products` | 201, created product |
| PUT | `/api/products/:id` | 200, updated product |
| DELETE | `/api/products/:id` | 204, no response body |

POST and PUT accept a JSON object with all five product properties.

    {
    "name": "Cotton Jacket",
    "description": "A light cotton jacket.",
    "price": 49.9,
    "quantity": 7,
    "category": "Men"
    }

A malformed ID or invalid body returns 400. A valid ID with no matching product returns 404.
