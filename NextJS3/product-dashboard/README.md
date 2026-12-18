# Next.js Lab 03 - Product Inventory Dashboard

## Topic

Tailwind CSS, Responsive Design and Dark Mode

## Technologies

- Next.js
- React
- TypeScript
- Tailwind CSS
- PostCSS
- Axios
- NestJS
- PostgreSQL
- pnpm

## Features

- Minimalistic neutral color theme
- Reusable Button component with three variants
- Tailwind-styled navigation, cards and forms
- Active and Inactive status badges
- Low stock indicator
- Responsive product grid
- Collapsible mobile navigation
- Responsive form layouts
- Invalid input styling and focus rings
- Reusable error alerts
- Animated loading skeletons
- Light and dark mode toggle
- Theme persistence using localStorage

## API Integration

All CRUD operations, product search, category filtering and inventory statistics from Lab 02 are retained.

## Backend

This project uses the Product Inventory API from Midterm Lab Task 04.

Repository: https://github.com/ihatephatcat/MidTermLabTask

Backend URL: http://localhost:4000

## Screenshots

### Desktop

| Light Mode | Dark Mode |
| --- | --- |
| ![Desktop Light Mode](screenshots/desktop-light.png) | ![Desktop Dark Mode](screenshots/desktop-dark.png) |

### Mobile

| Light Mode | Dark Mode |
| --- | --- |
| ![Mobile Light Mode](screenshots/mobile-light.png) | ![Mobile Dark Mode](screenshots/mobile-dark.png) |

## Running the Project

Start PostgreSQL and the NestJS backend on port 4000.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000 in the browser.

## Production Build

```bash
pnpm build
pnpm start
```

## Linting

```bash
pnpm lint
```

## Status

Lab 03 - Completed
