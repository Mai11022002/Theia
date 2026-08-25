# Theia

A product browser built with React + Tailwind CSS + TanStack Query, fetching live data from (https://fakestoreapi.com).

Demo link: https://theia-nine.vercel.app/

## Features

- Browse products with category filter and live search
- Click a product for a detail page (description, price, rating)
- Add to cart with quantity controls, persisted in 'localStorage'
- Favorite/wishlist toggle, also persisted in 'localStorage'

## Stack

- Vite + React 19
- Tailwind CSS v4
- TanStack Query v5 (@tanstack/react-query) - product data fetching and caching
- React Router (react-router-dom) - client-side routing
- lucide-react - icons
- Plain fetch for API calls, no backend

## Run locally

```bash
git clone https://github.com/Mai11022002/Theia.git
cd Theia/store
npm install
npm run dev
```

## Deployment

Deployed on Vercel, auto-redeploying on every push to 'main'. 
vercel.json rewrites all paths to 'index.html' so client-side routes
like '/product/2' work correctly on a direct visit or page refresh, not just through in-app navigation.
