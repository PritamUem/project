import { Link } from "react-router-dom";

// Home.jsx ফাইলের একদম ওপরে import করো
import protinImg from "./assets/protin.jpg";

function Home() {
  return (
    <>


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
          <div className="flex items-center space-x-6 h-10 text-sm font-medium">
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
            <Link to="/product?category=charger" className="hover:text-blue-400 transition">
              food
            </Link>
            <Link to="/product?category=charger" className="hover:text-blue-400 transition">
              boooks
            </Link>
            <Link to="/product?category=charger" className="hover:text-blue-400 transition">
              fashion
            </Link>
            <Link to="/product?category=charger" className="hover:text-blue-400 transition">
              furniture
            </Link>
            <Link to="/product?category=charger" className="hover:text-blue-400 transition">
              sports
            </Link>
          </div>
        </div>
      </nav>

      {/* --------------------------------------------------------------------------- */}
      {/* ----------------------------------------------------------------------------------- */}

    <div className="flex flex-wrap gap-6 p-6 justify-center">

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>
    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
         src= {protinImg}
          alt="protinproduct"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>
    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>
    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>
    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>
    <div className="max-w-sm bg-white rounded-xl shadow-md">
      <div className="w-full h-48 rounded-lg overflow-hidden">

    <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />

      </div>
    </div>

    

    

    
    </div>

















      {/* Hero Section */}
      <main className="flex items-center flex-col justify-center min-h-[80vh] text-center px-4">

        <Link 
          to="/product" 
          className="mt-8 px-6 py-3 bg-orange-600 text-white font-semibold rounded-full hover:bg-orange-700 transition"
        >
          Explore Products &rarr;
        </Link>
      </main>
    </>
  );
}

export default Home;