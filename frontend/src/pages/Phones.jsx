import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const PHONE_PRODUCTS = [
  {
    id: 1,
    name: 'iPhone 15 Pro',
    price: 999,
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&auto=format&fit=crop&q=80',
    description: 'A17 Pro chip, titanium design, and 48MP camera.'
  },
  {
    id: 2,
    name: 'Samsung Galaxy S24 Ultra',
    price: 1199,
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=600&auto=format&fit=crop&q=80',
    description: 'Galaxy AI, 200MP camera, and built-in S Pen.'
  },
  {
    id: 3,
    name: 'Google Pixel 8 Pro',
    price: 899,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=600&auto=format&fit=crop&q=80',
    description: 'Tensor G3 chip with advanced computational photography.'
  },
  {
    id: 4,
    name: 'OnePlus 12',
    price: 799,
    image: 'https://images.unsplash.com/photo-1565849904461-04a58ad377e0?w=600&auto=format&fit=crop&q=80',
    description: 'Snapdragon 8 Gen 3 with 100W fast charging.'
  }
];

function Phones() {
  const { cartItems = [], addToCart } = useCart();

  const totalCartCount = cartItems.reduce(
    (total, item) => total + (item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-xl font-bold text-blue-500 hover:text-blue-400">
              ElectroShop
            </Link>

            <div className="flex items-center space-x-6 text-sm font-medium">
              <Link to="/" className="text-gray-300 hover:text-white transition">
                Home
              </Link>
              <Link to="/electronics" className="text-gray-300 hover:text-white transition">
                Electronics
              </Link>
              <Link to="/phones" className="text-blue-400 font-semibold transition">
                Phones
              </Link>
              <Link
                to="/cart"
                className="relative bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 rounded-lg transition flex items-center"
              >
                Cart
                {totalCartCount > 0 && (
                  <span className="ml-2 bg-white text-blue-600 text-xs font-bold px-2 py-0.5 rounded-full">
                    {totalCartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">

        
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Mobile Phones</h1>
          <p className="text-sm text-gray-500 mt-1">Browse all available flagship and budget smartphones.</p>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {PHONE_PRODUCTS.map((phone) => (
            <div
              key={phone.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition"
            >
              <Link to={`/product/${phone.id}`} className="aspect-square bg-gray-100 overflow-hidden">
                <img
                  src={phone.image}
                  alt={phone.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </Link>

              <div className="p-4 flex flex-col flex-1">
                <Link
                  to={`/product/${phone.id}`}
                  className="text-base font-semibold text-gray-900 hover:text-blue-600 transition"
                >
                  {phone.name}
                </Link>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{phone.description}</p>

                <div className="mt-auto pt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">${phone.price}</span>
                  <button
                    onClick={() => addToCart(phone)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3.5 py-1.5 rounded-md font-medium transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

export default Phones;