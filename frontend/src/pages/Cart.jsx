import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from "../context/CartContext";

function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100">
        <h2 className="text-2xl font-bold mb-4">Your Cart is Empty</h2>
        <Link to="/" className="text-indigo-600 underline">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow">
        
        <h1 className="text-2xl font-bold mb-6">Shopping Cart</h1>

        <div className="space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex justify-between items-center border-b pb-4">

              <div className="flex items-center gap-4">
                <img src={item.img} alt={item.title} className="w-16 h-16 object-contain" />
                <div>
                  <h3 className="font-semibold text-sm">{item.title}</h3>
                  <p className="text-gray-500 text-xs">Qty: {item.quantity}</p>
                  <p className="font-bold text-indigo-600 text-sm">₹{item.price}</p>
                </div>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 text-xs font-semibold"
              >
                Remove
              </button>

            </div>
          ))}
        </div>

        <div className="mt-6 flex justify-between items-center">
          <Link to="/" className="text-indigo-600 text-sm underline">← Back to Products</Link>
          <button className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-indigo-700">
            Proceed to Checkout
          </button>
        </div>


      </div>
    </div>
  );
}

export default CartPage;