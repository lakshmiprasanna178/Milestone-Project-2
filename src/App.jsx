?variant="standard" id="58321" title="App.jsx"}
```jsx
import { useState } from "react";
import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import ProductDetails from "./pages/ProductDetails.jsx";
import Cart from "./components/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";

import "./App.css";

function App() {
    const [cart, setCart] = useState([]);

    function addToCart(product) {
        setCart((previousCart) => {
            const existingProduct = previousCart.find(
                (item) => item.id === product.id
            );

            if (existingProduct) {
                return previousCart.map((item) =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }

            return [
                ...previousCart,
                { ...product, quantity: 1 }
            ];
        });
    }

    function updateQuantity(id, change) {
        setCart((previousCart) =>
            previousCart
                .map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            quantity: item.quantity + change
                        }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    }

    function removeFromCart(id) {
        setCart((previousCart) =>
            previousCart.filter((item) => item.id !== id)
        );
    }

    const cartCount = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <BrowserRouter>
            <Navbar cartCount={cartCount} />

            <Routes>
                <Route
                    path="/"
                    element={<Home addToCart={addToCart} />}
                />

                <Route
                    path="/product/:id"
                    element={<ProductDetails addToCart={addToCart} />}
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
        </BrowserRouter>
    );
}

export default App;
```