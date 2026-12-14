# AmanShop

AmanShop is a frontend shopping-cart project for browsing a sample product catalog, searching for items, and managing a cart. It uses the [Fake Store API](https://fakestoreapi.com/) for product data and keeps cart contents in the browser.

## Technology stack

- **React 19** builds the interface with reusable components and hooks.
- **Vite 6** runs the development server and creates the production build.
- **React Router 7** handles page navigation and search URLs.
- **CSS** provides the responsive layouts and styling; no UI framework is used.
- **React Context and browser localStorage** manage and persist the cart on the current device.
- **Fake Store API** supplies product names, images, prices, descriptions, and ratings.
- **Node.js test runner** checks cart calculations and search filtering; **ESLint** checks the source code.

There is no application backend or database in this project. Product browsing requires an internet connection to the API.

## Getting started

Install a recent version of Node.js and npm, then run:

```sh
npm install
npm run dev
```

Open the local URL shown by Vite in your browser. The other project commands are:

```sh
npm test             # Run the cart and search tests
npm run lint         # Check source code with ESLint
npm run build        # Create a production build in dist/
npm run preview      # Preview the production build locally
```

## Features

- Browse products and categories from the Fake Store API.
- Search product names and descriptions without regard to case. Search URLs use `/products?q=...` and can be shared or bookmarked.
- Add products to the cart from the catalog or details page, with temporary button feedback.
- Adjust quantities, remove items, and see line totals and a subtotal. The header badge counts individual units.
- Keep cart contents after navigating or refreshing using browser local storage.
- Use a shared header and footer across the main pages, with layouts that adapt to smaller screens.

## How the project is organized

- `src/main.jsx` defines the routes, shared page layout, and cart provider.
- `src/components/fetchData.jsx` fetches and maps product data from the API.
- `src/components/products.jsx`, `details.jsx`, and `homeContent.jsx` render the storefront pages.
- `src/components/search.js` filters the catalog for a search query.
- `src/components/CartContext.jsx` exposes cart state and actions to the application and stores the cart under `amanshop-cart` in localStorage.
- `src/components/cartUtils.js` contains cart operations and pricing calculations; `cart.jsx` renders the cart.
- `src/styles/` contains page and component styles, while `src/assets/` contains local images.
- `src/components/*.test.js` contains the cart and search tests.

API prices are expressed in dollars. Cart calculations convert each unit price to integer cents before calculating line totals and the subtotal. Quantities are positive integers; removing an item is a separate action. If browser storage is unavailable, the cart remains usable for the current session but cannot be restored after a reload. Clearing site data also clears the saved cart.

## Demo limitations

This is a frontend demo, not a live store. Sign-in and registration are not connected to an authentication service. There is no checkout, payment processing, shipping calculation, tax calculation, or order submission. The cart subtotal excludes shipping and taxes. Product information and availability depend on the external API. Product details currently rely on navigation state, so a direct details URL may not display a product.
