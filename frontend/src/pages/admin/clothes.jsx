import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext'; 

// Using your exact image import syntax
import cloth from '/src/assets/cloth.jpg';
import cloth1 from '/src/assets/cloth2.png';

const CLOTH_PRODUCTS = [
  {
    id: 1,
    name: 'Classic Summer T-Shirt',
    price: 999,
    image: cloth,
    description: 'Best quality cotton t-shirt for daily wear.'
  },
  {
    id: 2,
    name: 'Casual Denim Jacket',
    price: 1499,
    image: cloth1,
    description: 'Stylish blue denim jacket for winters.'
  },
  {
    id: 3,
    name: 'Winter Hoodie',
    price: 1999,
    image: cloth1,
    description: 'Warm and cozy hoodie for cold days.'
  },
  {
    id: 4,
    name: 'Cotton Pants',
    price: 1299,
    image: cloth,
    description: 'Comfortable cotton pants for everyday use.'
  },
];

function Cloth() {
  const { cartItems = [], addToCart } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Clothes Collection</h2>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {CLOTH_PRODUCTS.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition"
          >
            {/* Image Link */}
            <Link to={`/product/${item.id}`} className="aspect-square bg-gray-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.name}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </Link>

            {/* Content Container (ONLY ONE WRAPPER NEEDED HERE) */}
            <div className="p-4 flex flex-col flex-1">
              <Link
                to={`/product/${item.id}`}
                className="text-base font-semibold text-gray-900 hover:text-blue-600 transition"
              >
                {item.name}
              </Link>
              
              <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>

              <div className="mt-auto pt-4 flex items-center justify-between">
                <span className="text-lg font-bold text-gray-900">₹{item.price}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3.5 py-1.5 rounded-md font-medium transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}

export default Cloth;