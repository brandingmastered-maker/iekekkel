# FASHMAX Online Store

A responsive React + Vite e-commerce storefront starter. It includes:
- Home page and collection/category navigation
- Product listing, search and price sorting
- Product detail page with size/colour selection
- Cart drawer and quantity management
- Checkout form and order-request confirmation
- Demo admin panel to add/edit/delete products and view order requests
- Local browser storage for demo persistence

## Run locally
1. Install Node.js LTS from https://nodejs.org/
2. Extract this ZIP.
3. Open the extracted folder in VS Code.
4. Open Terminal > New Terminal.
5. Run:
   ```bash
   npm install
   npm run dev
   ```
6. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build for Vercel
1. Push this project folder to a GitHub repository.
2. In Vercel, import that repository.
3. Framework preset: Vite.
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy.

No environment variables are required for this demo.

## Demo admin
At the bottom of the website, select STAFF ACCESS.
Demo password: `fashmax123`

## Important limitations — before taking real orders
This is a complete front-end shopping experience, but it is NOT yet a production e-commerce backend:
- Product, cart, wishlist and order-request data are stored in the visitor's browser localStorage.
- Admin changes are visible only in the same browser, not to other devices.
- Checkout records an order request but does not collect payment.
- No inventory reservation, server-side validation, customer accounts, email/SMS notifications, shipping integration or payment gateway is connected.
- The demo admin password is visible in frontend source and is not secure.

Do not use this demo version to process real customer payments or rely on it as a shared order-management system. Before launch, connect a backend/database, secure admin authentication, payment gateway, inventory management and order notifications.

## Change products
For a quick demo, use the admin panel. For the default catalogue, edit `initialProducts` in `src/main.jsx`.
Product images currently use externally hosted Unsplash sample images. Replace them with FASHMAX's own product photos before public launch.
