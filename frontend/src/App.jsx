import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Pages in src/
import Home from './Home';
import Login from './Login';
import Product from './Product';
import ProductDetail from './ProductDetail';

// Pages in src/pages/
import Cart from './pages/Cart';
import CheckOut from './pages/CheckOut';
import OrderSucess from './pages/OrderSucess';
import Register from './pages/Register';
import Electronics from './pages/Electronics';
import Phones from './pages/Phones';

// Food is inside pages/admin/
import Food from './pages/admin/Food';

function App() {
  return (
    <CartProvider>
      <Routes>
        {/* Core Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Product Catalog */}
        <Route path="/product" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetail />} />

        {/* Categories */}
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/phones" element={<Phones />} />
        <Route path="/food" element={<Food />} />

        {/* Checkout Flow */}
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/order-success" element={<OrderSucess />} />

        {/* 404 Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </CartProvider>
  );
}

export default App;