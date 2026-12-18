# Next.js Lab 02 - Product Inventory Dashboard

## Topic

API Integration with Axios

## Technologies

- Next.js
- React
- TypeScript
- Axios
- Tailwind CSS
- NestJS
- PostgreSQL
- pnpm

## Features

- Fetch products from the backend API
- Display inventory statistics on the home page
- View individual product details
- Search products by name
- Filter products by category
- Create new products
- Partially update price and stock
- Toggle product active status
- Edit product information
- Delete products with confirmation
- Display loading, empty and error states
- Display backend validation messages

## Backend

This project uses the Product Inventory API from Midterm Lab Task 04.

Repository: https://github.com/ihatephatcat/MidTermLabTask

Backend URL: http://localhost:4000

## API Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| GET | /products | Get all products |
| GET | /products/:id | Get product details |
| GET | /products/search?keyword=... | Search products |
| GET | /products/category/:cat | Filter by category |
| POST | /products | Create a product |
| PATCH | /products/:id | Update selected fields |
| PATCH | /products/:id/toggle | Toggle active status |
| PUT | /products/:id | Replace product information |
| DELETE | /products/:id | Delete a product |

## Running the Project

Start PostgreSQL and the NestJS backend on port 4000.

Install frontend dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Open http://localhost:3000 in the browser.

## Production Build

```bash
pnpm build
```

## Linting

```bash
pnpm lint
```

## Status

Lab 02 - Completed
