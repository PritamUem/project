import { Link } from "react-router-dom";
import protinImg from "./assets/protin.jpg";

function Home() {
  return (
    <div className="bg-gray-100 min-h-screen">
      {/* Primary Top Navigation */}
      <nav className="bg-gray-900 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="text-xl font-bold text-blue-500">
              MyBrand
            </Link>

            <div className="flex space-x-6">
              <Link to="/" className="hover:text-blue-400 transition">
                Home
              </Link>
              <Link to="/product" className="hover:text-blue-400 transition">
                Product
              </Link>
              <Link to="/cart" className="hover:text-blue-400 transition">
                Cart
              </Link>
              <Link to="/login" className="hover:text-blue-400 transition">
                Login
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Category Sub-Navigation Bar */}
      <nav className="bg-gray-800 text-gray-200 border-t border-gray-700 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-6 h-10 text-sm font-medium overflow-x-auto whitespace-nowrap">
            <Link to="/electronics" className="hover:text-blue-400 transition">
              Electronics
            </Link>
            <Link to="/product?category=phone" className="hover:text-blue-400 transition">
              Phones
            </Link>
            <Link to="/product?category=clothes" className="hover:text-blue-400 transition">
              Clothes
            </Link>
            <Link to="/product?category=charger" className="hover:text-blue-400 transition">
              Chargers
            </Link>
            <Link to="/food" className="hover:text-blue-400 transition">
              Food
            </Link>
            <Link to="/books" className="hover:text-blue-400 transition">
              Books
            </Link>
            <Link to="/product?category=fashion" className="hover:text-blue-400 transition">
              Fashion
            </Link>
            <Link to="/product?category=furniture" className="hover:text-blue-400 transition">
              Furniture
            </Link>
            <Link to="/product?category=sports" className="hover:text-blue-400 transition">
              Sports
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Banner Section */}
      <div className="relative">
        <div className="w-full h-72 md:h-96 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1600&auto=format&fit=crop&q=80"
            alt="Hero Banner"
            className="w-full h-full object-cover"
          />
        </div>
        {/* Amazon style gradient fade into cards */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-100 via-transparent to-transparent pointer-events-none"></div>
      </div>

      {/* Main Content / Product Cards Grid (Amazon Style Overlapping Cards) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-24 sm:-mt-36 relative z-10 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {/* Card 1: 4-Item Grid (Popular Deals / Accessories) */}
          <div className="bg-white p-5 rounded-md shadow flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Shop popular deals</h3>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/product" className="group">
                  <div className="h-28 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img
                      src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&auto=format&fit=crop&q=60"
                      alt="Headphones"
                      className="object-cover h-full w-full group-hover:scale-105 transition duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-700 mt-1 font-semibold">₹1,489</p>
                </Link>

                <Link to="/product" className="group">
                  <div className="h-28 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img
                      src="https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&auto=format&fit=crop&q=60"
                      alt="Smartwatch"
                      className="object-cover h-full w-full group-hover:scale-105 transition duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-700 mt-1 font-semibold">₹949</p>
                </Link>

                <Link to="/product" className="group">
                  <div className="h-28 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img
                      src="https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&auto=format&fit=crop&q=60"
                      alt="Earphones"
                      className="object-cover h-full w-full group-hover:scale-105 transition duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-700 mt-1 font-semibold">₹1,999</p>
                </Link>

                <Link to="/product" className="group">
                  <div className="h-28 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img
                      src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&auto=format&fit=crop&q=60"
                      alt="Shoes"
                      className="object-cover h-full w-full group-hover:scale-105 transition duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-700 mt-1 font-semibold">₹715</p>
                </Link>
              </div>
            </div>
            <Link to="/product" className="text-sm font-medium text-blue-600 hover:underline hover:text-blue-800 mt-4 inline-block">
              See all deals &rarr;
            </Link>
          </div>

          {/* Card 2: Single Large Image (Fashion / Jeans) */}
          <div className="bg-white p-5 rounded-md shadow flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Under ₹499</h3>
              <p className="text-xs text-gray-500 mb-3">Jeans, T-shirts & trends</p>
              <div className="w-full h-64 bg-gray-50 overflow-hidden rounded">
                <img
                  src="https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop&q=60"
                  alt="Jeans"
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>
            </div>
            <Link to="/product?category=clothes" className="text-sm font-medium text-blue-600 hover:underline hover:text-blue-800 mt-4 inline-block">
              Explore more styles &rarr;
            </Link>
          </div>

          {/* Card 3: Local Image (Fitness & Protein) */}
          <div className="bg-white p-5 rounded-md shadow flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Health & Fitness</h3>
              <p className="text-xs text-gray-500 mb-3">Up to 50% off on supplements</p>
              <div className="w-full h-64 bg-gray-50 overflow-hidden rounded flex items-center justify-center">
                <img
                  src={protinImg}
                  alt="Protein Product"
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>
            </div>
            <Link to="/product?category=sports" className="text-sm font-medium text-blue-600 hover:underline hover:text-blue-800 mt-4 inline-block">
              Shop fitness essentials &rarr;
            </Link>
          </div>

          {/* Card 4: 4-Item Grid (Home & Kitchen / Electronics) */}
          <div className="bg-white p-5 rounded-md shadow flex flex-col justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Starting ₹199 | Home</h3>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/product" className="group">
                  <div className="h-28 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img
                      src="https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=300&auto=format&fit=crop&q=60"
                      alt="Home Decor"
                      className="object-cover h-full w-full group-hover:scale-105 transition duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-600 mt-1 truncate">Lamps & Lighting</p>
                </Link>

                <Link to="/product" className="group">
                  <div className="h-28 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img
                      src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=60"
                      alt="Kitchen"
                      className="object-cover h-full w-full group-hover:scale-105 transition duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-600 mt-1 truncate">Kitchen Tools</p>
                </Link>

                <Link to="/product" className="group">
                  <div className="h-28 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img
                      src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&auto=format&fit=crop&q=60"
                      alt="Furniture"
                      className="object-cover h-full w-full group-hover:scale-105 transition duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-600 mt-1 truncate">Chairs & Desks</p>
                </Link>

                <Link to="/product" className="group">
                  <div className="h-28 bg-gray-50 flex items-center justify-center overflow-hidden rounded">
                    <img
                      src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=300&auto=format&fit=crop&q=60"
                      alt="Organizers"
                      className="object-cover h-full w-full group-hover:scale-105 transition duration-200"
                    />
                  </div>
                  <p className="text-xs text-gray-600 mt-1 truncate">Storage Boxes</p>
                </Link>
              </div>
            </div>
            <Link to="/product?category=furniture" className="text-sm font-medium text-blue-600 hover:underline hover:text-blue-800 mt-4 inline-block">
              See all categories &rarr;
            </Link>
          </div>

        </div>

        {/* Horizontal Carousel / Slider Section (Amazon Style) */}
        <div className="mt-8 bg-white p-5 rounded-md shadow">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900">Today's Deals | Up to 60% off</h3>
            <Link to="/product" className="text-sm font-medium text-blue-600 hover:underline">
              See all deals
            </Link>
          </div>
          <div className="flex space-x-5 overflow-x-auto pb-4 scrollbar-thin">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="flex-shrink-0 w-44">
                <div className="w-full h-44 bg-gray-50 rounded overflow-hidden flex items-center justify-center">
                  <img
                    src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
                    alt="Product"
                    className="h-full w-full object-cover hover:scale-105 transition duration-200"
                  />
                </div>
                <div className="mt-2">
                  <span className="bg-red-700 text-white text-xs font-bold px-2 py-0.5 rounded">
                    Up to 45% off
                  </span>
                  <p className="text-sm font-bold text-gray-800 mt-1">₹1,299</p>
                  <p className="text-xs text-gray-500 truncate">Wireless Over-Ear Headphones</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;