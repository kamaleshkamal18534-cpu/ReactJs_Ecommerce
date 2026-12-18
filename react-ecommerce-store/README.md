# Forma — React E-commerce Store

A responsive front-end e-commerce demo built with React and Vite.

## Features
- Responsive modern shopping layout
- Product grid with category filters and search
- Add to bag, update quantity, and remove products
- Cart subtotal and item count
- Cart saved in browser `localStorage`
- Mobile navigation and shopping bag drawer

## Requirements
- Node.js 18 or newer
- npm

## Run locally
1. Extract the ZIP file.
2. Open the extracted `react-ecommerce-store` folder in VS Code.
3. Open a terminal in that folder.
4. Install dependencies:
   ```bash
   npm install
   ```
5. Start the development server:
   ```bash
   npm run dev
   ```
6. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Create a production build
```bash
npm run build
```
The production files will be created in the `dist` folder.

## GitHub
Create a new GitHub repository, then upload the extracted project files (including `src`, `index.html`, `package.json`, and `README.md`). Do not upload `node_modules` or `dist`.

## Notes
- Product images are loaded from Unsplash, so an internet connection is needed to display them.
- Checkout is a demo interaction only. To accept real orders, connect a backend and a payment provider.
- This project is a front-end learning/demo project; it does not include authentication, inventory, or order management.
