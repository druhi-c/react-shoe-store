# Shoe Store - React Shopping Cart

A simple online shoe store built with React. Users can browse shoes, add them to a shopping cart, decrease quantities or remove items, and see the cart total update live. The cart state is managed with the `useState` hook.

## Live Demo

Deployed link: <add-your-deployed-link-here>

## Features

- Browse a collection of shoes, each showing an image, name and price
- Add shoes to the cart with the **Add to Cart** button
- Adding the same shoe again increases its quantity
- Increase or decrease quantity with the `+` and `-` buttons in the cart
- An item is removed automatically when its quantity reaches 0
- Cart shows name, price and quantity of each item
- Total cost is calculated and displayed automatically

## Tech Stack

- React (Vite)
- JavaScript (ES6)
- CSS

## Project Structure

```
shoe-store/
├── public/
│   └── images/          # Shoe images
├── src/
│   ├── App.jsx          # Components, cart logic and useState
│   ├── App.css          # Styling
│   └── main.jsx         # Entry point
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm (comes with Node.js)

### Installation

```bash
# Clone or download the project, then go into the folder
cd shoe-store

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`) in your browser.

### Build for Production

```bash
npm run build
```

## How It Works

- The cart is stored in a single state variable: `const [cart, setCart] = useState([])`
- Each cart item has the shape `{ id, name, price, image, quantity }`
- **Add to cart:** if the shoe is already in the cart, its quantity increases by 1; otherwise it is added with quantity 1
- **Decrease quantity:** the quantity goes down by 1, and items with quantity 0 are filtered out
- **Total:** calculated on every render using `reduce`, so it needs no extra state

## Notes

- Shoe images are stored in `public/images/` and referenced as `/images/<file-name>`
- Shoe data is defined as a plain array at the top of `App.jsx`, so adding a new shoe only needs a new object in that array

## Author

Druhi Chakaborty