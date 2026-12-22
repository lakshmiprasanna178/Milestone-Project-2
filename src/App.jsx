import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./components/Cart";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem("cart");

        return savedCart ? JSON.parse(savedCart) : [];
    });

    function updateCart(newCart) {
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    }

    function addToCart(product) {
        const existingItem = cart.find(
            (item) => item.id === product.id
        );

        let updatedCart;

        if (existingItem) {
            updatedCart = cart.map((item) =>
                item.id === product.id
                    ? {
                        ...item,
                        quantity: item.quantity + 1
                    }
                    : item
            );
        } else {
            updatedCart = [
                ...cart,
                {
                    ...product,
                    quantity: 1
                }
            ];
        }

        updateCart(updatedCart);
    }

    function updateQuantity(id, amount) {
        const updatedCart = cart
            .map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: item.quantity + amount
                    }
                    : item
            )
            .filter((item) => item.quantity > 0);

        updateCart(updatedCart);
    }

    function removeFromCart(id) {
        const updatedCart = cart.filter(
            (item) => item.id !== id
        );

        updateCart(updatedCart);
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <>
            <Navbar cartCount={cartCount} />

            <Routes>
                <Route
                    path="/"
                    element={
                        <Home addToCart={addToCart} />
                    }
                />

                <Route
                    path="/product/:id"
                    element={
                        <ProductDetails addToCart={addToCart} />
                    }
                />

                <Route
                    path="/cart"
                    element={
                        <Cart
                            cart={cart}
                            updateQuantity={updateQuantity}
                            removeFromCart={removeFromCart}
                        />
                    }
                />

                <Route
                    path="*"
                    element={<NotFound />}
                />
            </Routes>
        </>
    );
}

export default App;