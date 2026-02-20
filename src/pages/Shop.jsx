import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, filterOptions } from '../data/products';
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    types: [],
    categories: [],
    colors: [],
    sizes: [],
    priceRange: { min: 0, max: 20000 },
    sort: 'popularity'
  });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Read URL params for initial filter state
  useEffect(() => {
    const type = searchParams.get('type');
    const search = searchParams.get('search');
    
    if (type) {
      setFilters(prev => ({
        ...prev,
        types: [type]
      }));
    }
  }, [searchParams]);

  // Filter and sort products using useMemo for optimized filtering
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    const search = searchParams.get('search');
    if (search) {
      result = result.filter(p => 
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.brand.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Type filter - Sneakers or Bags
    if (filters.types.length > 0) {
      result = result.filter(p => filters.types.includes(p.type));
    }

    // Category filter - Men, Women, Unisex
    if (filters.categories.length > 0) {
      result = result.filter(p => filters.categories.includes(p.category));
    }

    // Color filter
    if (filters.colors.length > 0) {
      result = result.filter(p => 
        p.colors && p.colors.some(color => filters.colors.includes(color))
      );
    }

    // Size filter (for sneakers)
    if (filters.sizes.length > 0) {
      result = result.filter(p => 
        p.sizes && p.sizes.some(size => filters.sizes.includes(size))
      );
    }

    // Price range filter
    result = result.filter(p => 
      p.price >= filters.priceRange.min && 
      p.price <= filters.priceRange.max
    );

    // Sorting - create a copy to avoid mutating original
    const sortedResult = [...result];
    
    switch (filters.sort) {
      case 'price-low':
        sortedResult.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        sortedResult.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        sortedResult.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'popularity':
      default:
        sortedResult.sort((a, b) => b.reviews - a.reviews);
        break;
    }

    return sortedResult;
  }, [filters, searchParams]);

  const sortOptions = [
    { value: 'popularity', label: 'Popularity' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'newest', label: 'Newest' }
  ];

  return (
    <div className="min-h-screen bg-beige-light py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Shop</h1>
          <p className="text-gray-600 mt-2">
            Showing {filteredProducts.length} products
          </p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar */}
          <Sidebar 
            filters={filters} 
            setFilters={setFilters}
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
          />

          {/* Main Content */}
          <div className="flex-1">
            {/* Top Bar */}
            <div className="bg-white rounded-xl shadow-lg p-4 mb-6 flex flex-wrap items-center justify-between gap-4">
              {/* Mobile Filter Button */}
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-purple-50 text-purple-600 rounded-lg"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                Filters
              </button>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <span className="text-gray-600 text-sm">Sort by:</span>
                <select
                  value={filters.sort}
                  onChange={(e) => setFilters(prev => ({ ...prev, sort: e.target.value }))}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-lg p-12 text-center">
                <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">No products found</h3>
                <p className="text-gray-600">Try adjusting your filters or search terms</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
