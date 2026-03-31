# Admin Dashboard

A modern admin dashboard built with Next.js 14 featuring analytics, user management, and order tracking.

## Features

- **Dashboard** — Stats cards, recent orders table, top products with bar indicators
- **Users** — Searchable/filterable user table with role and status badges
- **Analytics** — Monthly revenue bar chart and key metrics (conversion rate, LTV, etc.)
- Persistent sidebar navigation
- Sticky top header with search bar
- Fully responsive layout

## Tech Stack

- Next.js 14 (App Router)
- React 18
- CSS-in-JS (inline styles)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
└── app/
    ├── layout.js          # Root layout with sidebar + header
    ├── page.js            # Dashboard overview
    ├── users/page.js      # Users management
    └── analytics/page.js  # Analytics page
```
