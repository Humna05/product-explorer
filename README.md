# Product Explorer

A mini e-commerce app built with React that shows products from the DummyJSON API.

## Features
- Product list with loading and error states
- Search with a 500ms debounce (custom `useDebounce` hook)
- Filter by category
- Product detail page (`/product/:id`)
- Cart built with Context API and useReducer
- Cart saved in localStorage

## Built with
React, React Router, Vite, CSS

## Setup
You need Node.js 22.22 or newer.

```bash
git clone https://github.com/YOUR_USERNAME/product-explorer.git
cd product-explorer
npm install
npm run dev
```

Then open http://localhost:5173

## Folder structure
- `src/components` – reusable UI parts
- `src/hooks` – custom hooks
- `src/context` – cart state
- `src/pages` – app pages

## Screenshots
![Product list](screenshots/list.png)
![Search](screenshots/search.png)
![Product detail](screenshots/detail.png)
![Cart](screenshots/cart.png)
![Category filter](screenshots/category.png)

## Author
Humna Azam Awan