import React from 'react';
import { Link } from 'react-router-dom';

function OrderSucess() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-md text-center max-w-md w-full">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
          ✓
        </div>
        <h1 className="text-2xl font-bold text-gray-800 mb-2">Order Successful!</h1>
        <p className="text-gray-600 mb-6 text-sm">Thank you for your purchase.</p>
        <Link 
          to="/product" 
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-xl text-sm inline-block"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}

export default OrderSucess;