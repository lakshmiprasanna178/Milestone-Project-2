# ShopEase - E-Commerce Storefront

## Project Overview
ShopEase is a responsive E-Commerce Storefront developed using React. It allows users to browse products, view product details, search products, filter products by category, sort products by price, and manage their shopping cart.

The project fetches product information from the Fake Store API and provides a user-friendly shopping experience.

## Features

- Fetch products from Fake Store API
- Display products with images, titles, prices, and ratings
- Loading and error handling
- Product details page
- Add products to shopping cart
- Increase and decrease product quantities
- Remove products from cart
- Calculate individual product totals and grand total
- Shopping cart item count in navbar
- Search products by name
- Filter products by category
- Sort products by price
- Save cart data using Local Storage
- Empty cart message
- 404 Not Found page
- Responsive design for desktop, tablet, and mobile

## Technologies Used

- React
- JavaScript
- HTML5
- CSS3
- Vite
- Axios
- React Router DOM
- Fake Store API
- Local Storage

## API Used

Fake Store API:

https://fakestoreapi.com/products

## Project Structure

```text
ecommerce-store/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProductCard.jsx
│   │   └── Cart.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── ProductDetails.jsx
│   │   └── NotFound.jsx
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to Project Folder

```bash
cd ecommerce-store
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start Development Server

```bash
npm run dev
```

### 5. Open in Browser

Open the local URL displayed in your terminal.

Example:

http://localhost:5173/

## Application Pages

### Home Page
Displays products fetched from the Fake Store API with search, category filtering, and price sorting.

### Product Details Page
Displays detailed information about a selected product.

### Shopping Cart
Allows users to add, remove, and update product quantities while displaying the total price.

## Cart Persistence

The shopping cart uses browser Local Storage to preserve cart items after page refresh.

## Future Improvements

- User authentication
- Wishlist functionality
- Checkout page
- Payment integration
- Backend database integration
- Order history

## Author

Developed as part of the SheBuilds Milestone Project 2.

## License

This project is developed for educational purposes.
## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
