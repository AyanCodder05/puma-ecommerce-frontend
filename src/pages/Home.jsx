import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home = () => {
  const newProducts = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-beige-light via-beige to-beige-dark overflow-hidden">
        {/* Abstract Background Shape */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-200 rounded-full blur-3xl opacity-50 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-300 rounded-full blur-3xl opacity-30" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div className="relative z-10 animate-fadeIn">
              <p className="text-purple-600 font-semibold text-lg mb-4 tracking-wider">
                NEW COLLECTION FOR SNEAKERS AND BAGS
              </p>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
                Sneakers <span className="text-purple-500">And</span> Bags
              </h1>
              <p className="text-gray-600 text-lg mb-8 max-w-lg">
                Discover the latest trends in footwear and accessories. 
                Premium quality meets modern design in every step you take.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/shop">
                  <Button size="lg" className="text-lg px-8 py-4">
                    Shop Now
                  </Button>
                </Link>
                <Link to="/products">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                    View All Products
                  </Button>
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12">
                <div>
                  <h3 className="text-3xl font-bold text-purple-500">500+</h3>
                  <p className="text-gray-600">Products</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-purple-500">10k+</h3>
                  <p className="text-gray-600">Customers</p>
                </div>
                <div>
                  <h3 className="text-3xl font-bold text-purple-500">4.9</h3>
                  <p className="text-gray-600">Rating</p>
                </div>
              </div>
            </div>

            {/* Hero Images */}
            <div className="relative hidden lg:block">
              {/* Floating Sneaker */}
              <div className="absolute top-0 right-12 animate-pulse">
                <img
                  src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop"
                  alt="PUMA Sneaker"
                  className="w-80 h-80 object-contain transform -rotate-12 drop-shadow-2xl"
                />
              </div>
              
              {/* Floating Bag */}
              <div className="absolute bottom-12 left-0 animate-pulse" style={{ animationDelay: '1s' }}>
                <img
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop"
                  alt="PUMA Bag"
                  className="w-56 h-56 object-contain transform rotate-12 drop-shadow-2xl"
                />
              </div>

              {/* Decorative elements */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-2 border-purple-200 rounded-full" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-72 h-72 border border-purple-300 rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-start gap-4 p-6 rounded-xl hover:bg-purple-50 transition-colors">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Free Shipping</h3>
                <p className="text-gray-600 text-sm">On orders over $100</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-6 rounded-xl hover:bg-purple-50 transition-colors">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Secure Payment</h3>
                <p className="text-gray-600 text-sm">100% secure checkout</p>
              </div>
            </div>

            <div className="flex items-start gap-4 p-6 rounded-xl hover:bg-purple-50 transition-colors">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">Easy Returns</h3>
                <p className="text-gray-600 text-sm">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 bg-beige-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">New Arrivals</h2>
              <p className="text-gray-600 mt-2">Check out our latest collection</p>
            </div>
            <Link to="/shop?filter=new" className="text-purple-500 hover:text-purple-600 font-medium flex items-center gap-2">
              View All
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Category Banner */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Sneakers Banner */}
            <div className="relative rounded-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1556906781-9a412961c28c?w=600&h=400&fit=crop"
                alt="Sneakers"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl font-bold text-white mb-2">Sneakers</h3>
                <p className="text-white/80 mb-4">Premium comfort meets style</p>
                <Link to="/shop?type=Sneakers">
                  <Button variant="secondary" size="sm">
                    Shop Now
                  </Button>
                </Link>
              </div>
            </div>

            {/* Bags Banner */}
            <div className="relative rounded-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&h=400&fit=crop"
                alt="Bags"
                className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="absolute bottom-8 left-8">
                <h3 className="text-2xl font-bold text-white mb-2">Bags</h3>
                <p className="text-white/80 mb-4">Carry your style with pride</p>
                <Link to="/shop?type=Bags">
                  <Button variant="secondary" size="sm">
                    Shop Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-purple-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Subscribe to Our Newsletter</h2>
          <p className="text-white/80 mb-8 max-w-xl mx-auto">
            Get the latest updates on new products and upcoming sales
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-3 rounded-xl border-2 border-white/20 bg-white/10 text-white placeholder-white/60 focus:outline-none focus:border-white"
            />
            <Button variant="secondary" className="bg-white text-purple-500 hover:bg-gray-100">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default Home;
