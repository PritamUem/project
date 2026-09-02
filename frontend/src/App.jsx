import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';

// Pages Import
import Home from './Home';
import Login from './Login';
import Product from './Product';
import ProductDetail from './ProductDetail';
import Cart from './pages/Cart';
import CheckOut from './pages/CheckOut';
import OrderSucess from './pages/OrderSucess';
import Register from './pages/Register';
import Electronics from './pages/Electronics';

function App() {
  return (
    <CartProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product" element={<Product />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<CheckOut />} />
        <Route path="/order-success" element={<OrderSucess />} />
        <Route path="/electronics" element={<Electronics />} />
      </Routes>
    </CartProvider>
  );
}

export default App;