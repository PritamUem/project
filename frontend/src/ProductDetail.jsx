import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import phoneimg from "./assets/phone.jpg";

function ProductDetail() {
  const { id } = useParams(); // URL dynamic parameter (যেমন: flat-40-offer, oneplus-n6x)
  const navigate = useNavigate();

  // ID-কে নাম আকারে সুন্দর করার জন্য (Slug to Title Formatting)
  const formattedTitle = id
    ? id.replace(/-/g, ' ').toUpperCase()
    : 'PRODUCT DETAILS';

  const handleAddToCart = () => {
    alert(`${formattedTitle} added to cart from Detail Page!`);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 flex items-center justify-center">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl p-6 md:p-10 flex flex-col md:flex-row gap-8 items-center">
        
        {/* Left: Product Image */}
        <div className="w-full md:w-1/2 flex justify-center bg-gray-50 p-6 rounded-2xl">
          <img 
            src={phoneimg} 
            alt={formattedTitle} 
            className="max-h-80 object-contain hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Right: Product Info */}
        <div className="w-full md:w-1/2 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              Category: Mobile & Accessories
            </span>
            
            <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900 mt-3">
              {formattedTitle}
            </h1>
            
            <p className="text-sm text-gray-500 mt-1">
              Product ID / Slug: <span className="font-mono text-indigo-500">{id}</span>
            </p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-3xl font-bold text-gray-900">₹14,999</span>
              <span className="text-sm text-gray-400 line-through">₹24,999</span>
              <span className="text-sm font-bold text-green-600">40% OFF</span>
            </div>

            <p className="text-gray-600 mt-4 text-sm leading-relaxed">
              Experience ultra-fast performance, long-lasting battery life, and a stunning crisp display. Perfect choice for gaming and photography.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <button
              onClick={handleAddToCart}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl transition-colors shadow-md text-sm"
            >
              Add to Cart
            </button>
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 border border-gray-300 hover:bg-gray-100 text-gray-700 font-bold rounded-xl transition-colors text-sm"
            >
              Go Back
            </button>
          </div>

          <div className="pt-2 text-xs text-gray-400">
            <Link to="/product" className="hover:underline text-indigo-600">
              ← Back to All Products
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetail;