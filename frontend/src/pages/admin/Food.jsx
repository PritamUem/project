import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

// Root-relative path supported by Vite
import foodImg from '/src/assets/food.jpg';

const FOOD_ITEMS = [
  {
    id: 'f1',
    name: 'Gulab Jamun',
    price: 4.99,
    image: foodImg,
    description: 'Soft, melt-in-mouth milk dumplings soaked in cardamom-scented sugar syrup.'
  },
  {
    id: 'f2',
    name: 'Special Gulab Jamun Bowl',
    price: 12.50,
    image: foodImg,
    description: 'Crispy stone-baked pizza topped with mozzarella and basil.'
  },
  {
    id: 'f3',
    name: 'Royal Gulab Jamun Platter',
    price: 10.99,
    image: foodImg,
    description: 'Pan-fried noodles with sliced chicken and veggies in chili sauce.'
  },
  {
    id: 'f4',
    name: 'Warm Gulab Jamun Delight',
    price: 4.50,
    image: foodImg,
    description: 'Golden, crispy salted potatoes served with garlic dip.'
  }
];

function Food() {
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
            <Link to="/" className="text-xl font-bold text-orange-500 hover:text-orange-400">
              FoodExpress
            </Link>

            <div className="flex items-center space-x-6 text-sm font-medium">
              <Link to="/" className="text-gray-300 hover:text-white transition">
                Home
              </Link>
              <Link to="/electronics" className="text-gray-300 hover:text-white transition">
                Electronics
              </Link>
              <Link to="/phones" className="text-gray-300 hover:text-white transition">
                Phones
              </Link>
              <Link to="/food" className="text-orange-400 font-semibold transition">
                Food
              </Link>
              <Link
                to="/cart"
                className="relative bg-orange-600 hover:bg-orange-700 text-white px-3.5 py-1.5 rounded-lg transition flex items-center"
              >
                Cart
                {totalCartCount > 0 && (
                  <span className="ml-2 bg-white text-orange-600 text-xs font-bold px-2 py-0.5 rounded-full">
                    {totalCartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Food Menu</h1>
          <p className="text-sm text-gray-500 mt-1">Order your favorite snacks and dishes.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {FOOD_ITEMS.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col hover:shadow-md transition"
            >
              <div className="aspect-square bg-gray-100 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              <div className="p-4 flex flex-col flex-1">
                <h2 className="text-base font-semibold text-gray-900">{item.name}</h2>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{item.description}</p>

                <div className="mt-auto pt-4 flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">${item.price.toFixed(2)}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-orange-600 hover:bg-orange-700 text-white text-sm px-3.5 py-1.5 rounded-md font-medium transition"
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

export default Food;