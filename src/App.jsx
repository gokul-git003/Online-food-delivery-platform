
import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {

    const [cartItems, setCartItems] = useState([]);

    function addToCart(food) {

        const existing = cartItems.find(
            (item) => item.id === food.id
        );

        if (existing) {
            setCartItems(
                cartItems.map((item) =>
                    item.id === food.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
            );
        } else {
            setCartItems([
                ...cartItems,
                { ...food, quantity: 1 }
            ]);
        }
    }

    function changeQuantity(id, amount) {

        setCartItems(
            cartItems
                .map((item) =>
                    item.id === id
                        ? { ...item, quantity: item.quantity + amount }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    }

    function clearCart() {
        setCartItems([]);
    }

    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );

    return (
        <>
            <Navbar cartCount={cartCount} />

            <Routes>

                <Route
                    path="/"
                    element={<Home addToCart={addToCart} />}
                />

                <Route
                    path="/menu"
                    element={<Menu addToCart={addToCart} />}
                />

                <Route
                    path="/cart"
                    element={
                        <Cart
                            cartItems={cartItems}
                            changeQuantity={changeQuantity}
                            clearCart={clearCart}
                        />
                    }
                />

                <Route path="/about" element={<About />} />

                <Route path="/contact" element={<Contact />} />

            </Routes>
        </>
    );
}

export default App;
