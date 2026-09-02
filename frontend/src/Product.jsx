import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from './context/CartContext';
import phoneimg from './assets/phone.jpg';

function Product() {
  const { addToCart, cartItems } = useCart();
  

  // Horizontal Card List
  const horizontalProducts = [
    {
      id: "flat-40-offer",
      title: "Flat 40% cashback",
      subtitle: "Lowest prices on Amazon",
      price: "14,999",
      bgClass: "bg-red-500 text-white",
      buttonClass: "bg-white text-red-600 hover:bg-red-50",
      img: phoneimg,
    },
    {
      id: "oneplus-n6x",
      title: "OnePlus N6x",
      subtitle: "Power that lasts up to 2.5 days",
      price: "19,999",
      bgClass: "bg-slate-100 text-gray-800",
      buttonClass: "bg-black text-white hover:bg-gray-800",
      img: phoneimg,
    },
    {
      id: "mobile-accessories",
      title: "Up to 65% off",
      subtitle: "Mobile accessories",
      price: "999",
      bgClass: "bg-amber-100 text-gray-800",
      buttonClass: "bg-amber-600 text-white hover:bg-amber-700",
      img: phoneimg,
    },
    {
      id: "spin-offer",
      title: "Win up to ₹300 back",
      subtitle: "Play and win daily",
      price: "299",
      bgClass: "bg-blue-900 text-white",
      buttonClass: "bg-yellow-400 text-blue-950 hover:bg-yellow-300",
      img: phoneimg,
    },
  ];

  // Vertical Amazon-Style List
  const amazonProducts = [
    {
      id: "iqoo-neo-10",
      badge: "Amazon's Choice",
      badgeText: 'for "iqoo+smartphones"',
      brand: "iQOO",
      title: "Neo 10 (Alpine White, 8GB RAM, 256GB Storage) | Segment's Fastest Processor* with Snapdragon 8s Gen 4 & Supercomputing chip Q1 | 120W FlashCharge",
      rating: "4.3",
      reviews: "259",
      boughtPastMonth: "2K+ bought in past month",
      price: "43,999",
      mrp: "45,999",
      discount: "4% off",
      bankOffer: "Up to 5% back with Amazon Pay ICICI Card",
      deliveryDate: "Wed, 2 Sept",
      fastestDelivery: "Tomorrow 8 am - 12 pm",
      img: phoneimg,
    },
    {
      id: "iqoo-z11-5g",
      badge: null,
      brand: "iQOO",
      title: "Z11 5G (Celestial Blue, 8GB RAM, 256GB Storage) | India's 1st MediaTek Dimensity 7500 Turbo Processor* | Brightest Display in the Segment* | AI Captions",
      rating: "4.5",
      reviews: "1,120",
      boughtPastMonth: "5K+ bought in past month",
      price: "44,999",
      mrp: "55,999",
      discount: "20% off",
      bankOffer: "Flat INR 500 Off on Select Bank Cards",
      deliveryDate: "Wed, 2 Sept",
      fastestDelivery: "Tomorrow 8 am - 12 pm",
      img: phoneimg,
    },
  ];

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (


    <div className="bg-gray-100 min-h-screen flex flex-col font-sans">

      
      {/* ================= ১. সার্চ এবং ট্যাগ নেভিগেশন সেকশন ================= */}
      
      <section className="bg-indigo-900 p-4 md:p-8">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="w-full md:w-2/3">
            <input
              className="w-full h-14 md:h-16 px-6 md:px-8 rounded-xl mb-4 md:mb-6 focus:outline-none focus:ring-4 focus:ring-indigo-400 text-lg md:text-xl text-gray-800 bg-white shadow-lg placeholder-gray-400"
              type="search"
              placeholder="Search..."
            />
            <nav className="flex flex-wrap gap-2 md:gap-3">
              <a className="no-underline text-white py-2 px-3.5 rounded-lg font-medium bg-indigo-600 hover:bg-indigo-700 text-sm" href="#">Pant</a>
              <a className="no-underline text-white py-2 px-3.5 rounded-lg font-medium bg-indigo-800 hover:bg-indigo-600 text-sm" href="#">Cinnamon</a>
              <a className="no-underline text-white py-2 px-3.5 rounded-lg font-medium bg-indigo-600 hover:bg-indigo-700 text-sm" href="#">Chamomille</a>
              <a className="no-underline text-white py-2 px-3.5 rounded-lg font-medium bg-indigo-800 hover:bg-indigo-600 text-sm" href="#">Apple</a>
            </nav>
          </div>

          {/* Floating Link to Cart */}
          <Link 
            to="/cart" 
            className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-6 py-3 rounded-xl shadow-lg transition-colors text-sm shrink-0"
          >
            View Cart ({totalCartCount})
          </Link>
        </div>
      </section>

      {/* ================= ২. মূল কন্টেন্ট (Sidebar + Right Content) ================= */}
      <div className="max-w-[1400px] w-full mx-auto p-4 md:p-6 flex flex-col md:flex-row gap-6 items-stretch flex-1">
        
        {/* Sidebar Filter */}
        <aside className="w-full md:w-64 bg-transparent p-2 text-gray-900 shrink-0">
          <div className="mb-5">
            <h3 className="font-bold text-sm mb-2">Delivery Day</h3>
            <label className="flex items-center gap-2 text-sm cursor-pointer mb-1.5">
              <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
              <span>Get It by Tomorrow</span>
            </label>
          </div>
          <div className="mb-5">
            <h3 className="font-bold text-sm mb-2">Brands</h3>
            <div className="space-y-1.5">
              {["iQOO", "OnePlus", "realme", "Redmi", "Samsung"].map((brand) => (
                <label key={brand} className="flex items-center gap-2 text-sm cursor-pointer">
                  <input type="checkbox" className="w-4 h-4 rounded border-gray-300" />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Column */}
        <main className="flex-1 w-full flex flex-col gap-6 overflow-hidden">
          
          {/* ================= HORIZONTAL SECTION START ================= */}
          <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x">
            {horizontalProducts.map((card) => (
              <div 
                key={card.id} 
                className={`min-w-[260px] sm:min-w-[280px] h-[420px] ${card.bgClass} rounded-2xl p-5 flex flex-col justify-between shrink-0 shadow-md snap-start`}
              >
                <div>
                  <h2 className="text-xl font-bold">{card.title}</h2>
                  <p className="text-xs opacity-90">{card.subtitle}</p>
                </div>
                <Link to={`/product/${card.id}`} className="h-44 w-full flex items-center justify-center cursor-pointer hover:scale-105 transition-transform py-2">
                  <img src={card.img} alt={card.title} className="max-h-full object-contain rounded-lg" />
                </Link>
                <button
                  onClick={() => addToCart(card)}
                  className={`w-full ${card.buttonClass} font-bold py-2.5 rounded-xl transition-colors text-sm shadow-sm cursor-pointer`}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
          {/* ================= HORIZONTAL SECTION END ================= */}

          {/* ================= VERTICAL SECTION START ================= */}
          <div className="flex flex-col gap-4 mt-2">
            {amazonProducts.map((item) => (
              <div 
                key={item.id} 
                className="bg-white p-4 md:p-6 rounded-2xl border border-gray-200 shadow-sm flex flex-col sm:flex-row gap-6 items-start"
              >
                {/* Vertical Left Component: Image */}
                <div className="w-full sm:w-56 h-52 bg-gray-50 rounded-xl flex items-center justify-center p-2 shrink-0">
                  <Link to={`/product/${item.id}`} className="w-full h-full flex items-center justify-center">
                    <img 
                      src={item.img} 
                      alt={item.brand} 
                      className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-200"
                    />
                  </Link>
                </div>

                {/* Vertical Right Component: Details */}
                <div className="flex-1 text-gray-900 space-y-1.5">
                  {/* Badge */}
                  {item.badge && (
                    <div className="flex items-center gap-2 mb-1">
                      <span className="bg-slate-900 text-white text-[11px] font-semibold px-2 py-0.5 rounded-sm">
                        {item.badge}
                      </span>
                      <span className="text-xs text-gray-500">{item.badgeText}</span>
                    </div>
                  )}

                  {/* Title */}
                  <Link 
                    to={`/product/${item.id}`} 
                    className="text-base md:text-lg font-semibold hover:text-amber-600 line-clamp-2 leading-snug"
                  >
                    <span className="font-bold">{item.brand} </span>
                    {item.title}
                  </Link>

                  {/* Rating */}
                  <div className="flex items-center gap-1 text-xs">
                    <span className="font-bold text-amber-600">{item.rating}</span>
                    <span className="text-amber-500">★★★★☆</span>
                    <span className="text-indigo-600 hover:underline cursor-pointer">({item.reviews})</span>
                  </div>

                  {/* Bought Count */}
                  <p className="text-xs text-gray-500 font-medium">{item.boughtPastMonth}</p>

                  {/* Price */}
                  <div className="pt-1 flex items-baseline gap-2">
                    <span className="text-xs align-top font-semibold">₹</span>
                    <span className="text-2xl font-bold text-gray-900">{item.price}</span>
                    <span className="text-xs text-gray-500">M.R.P: <span className="line-through">₹{item.mrp}</span></span>
                    <span className="text-xs text-gray-600 font-normal">({item.discount})</span>
                  </div>

                  {/* Bank Offer */}
                  <p className="text-xs text-gray-600 font-medium">{item.bankOffer}</p>

                  {/* Delivery Info */}
                  <div className="text-xs text-gray-700 pt-1 space-y-0.5">
                    <p>FREE delivery <span className="font-bold text-gray-900">{item.deliveryDate}</span></p>
                    <p>Or fastest delivery <span className="font-bold text-gray-900">{item.fastestDelivery}</span></p>
                  </div>

                  {/* Add to Cart Button */}
                  <div className="pt-3">
                    <button
                      onClick={() => addToCart(item)}
                      className="bg-amber-400 hover:bg-amber-500 text-gray-900 font-bold px-8 py-2 rounded-full text-xs transition-colors shadow-sm cursor-pointer"
                    >
                      Add to cart
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
          {/* ================= VERTICAL SECTION END ================= */}

        </main>

      </div>
    </div>
  );
}

export default Product;