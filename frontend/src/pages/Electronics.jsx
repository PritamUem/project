import {Link} from 'react-router-dom'

function Electronics(){
    return(

             <>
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
                          <Link to="/login" className="hover:text-blue-400 transition">
                            Login
                          </Link>
                        </div>
                      </div>
                    </div>
                  </nav>
            
                  
                
  
    <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white p-4 transition-transform duration-300 hover:scale-105">
      {/* Box containing the image */}
      <div className="w-full h-48 overflow-hidden rounded-xl bg-gray-100 flex items-center justify-center">
        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60"
          alt="Wireless Headphones"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card Details */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold text-gray-900">Wireless Headphones</h3>
        <p className="text-sm text-gray-500 mt-1">High-quality sound with active noise cancellation.</p>
        
        <div className="mt-4 flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">₹2,499</span>
          <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition">
            Add to Cart
          </button>
        </div>
    


      </div>
    </div>
        </>
    );
    
}

export default Electronics;