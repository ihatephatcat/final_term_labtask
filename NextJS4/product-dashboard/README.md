# Next.js Lab 04 - Product Inventory Dashboard

## Topic

Client-Side Rendering, Server-Side Rendering and Static Site Generation

## Overview

This lab continues from Next.js Lab 03 and demonstrates three rendering methods using the same NestJS Product Inventory API.

The existing responsive dashboard, CRUD operations, form validation and dark mode are preserved.

## Rendering Routes

| Route | Rendering Method |
| --- | --- |
| /rendering | Rendering methods overview |
| /rendering/csr | Client-Side Rendering |
| /rendering/ssr | Server-Side Rendering |
| /rendering/ssg | Static Site Generation |

## Rendering Comparison

| Property | CSR | SSR | SSG |
| --- | --- | --- | --- |
| Data fetching | Browser | Next.js server | Next.js server |
| Fetching time | After page loads | Per request | During build and cache regeneration |
| Product data in initial server response | No | Yes, streamed | Yes |
| Rendering timestamp | Changes | Changes | Cached |
| Expected build symbol | Static | Partial Prerender | Static |

## Implementation

- CSR uses useEffect, useState and Axios.
- SSR uses an async Server Component, connection and Suspense.
- SSG uses the use cache directive and cacheLife("max").
- RenderInfo displays the server rendering timestamp.
- Axios errors are displayed using the reusable ErrorAlert component.

## Backend

Repository: https://github.com/ihatephatcat/MidTermLabTask

Backend URL: http://localhost:4000

## Running the Project

Start PostgreSQL and the NestJS backend before building the frontend.

```bash
pnpm install
pnpm build
pnpm start
```

Open http://localhost:3000/rendering in the browser.

Production mode is used to compare rendering behavior.

## Linting

```bash
pnpm lint
```

## Status

Lab 04 - Completed
