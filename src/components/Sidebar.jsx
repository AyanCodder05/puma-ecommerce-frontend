import { filterOptions } from '../data/products';
import { formatPrice } from '../utils/helpers';

const Sidebar = ({ filters, setFilters, isOpen, onClose }) => {
  const handleTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      types: prev.types.includes(type)
        ? prev.types.filter(t => t !== type)
        : [...prev.types, type]
    }));
  };

  const handleCategoryChange = (category) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }));
  };

  const handleColorChange = (color) => {
    setFilters(prev => ({
      ...prev,
      colors: prev.colors.includes(color)
        ? prev.colors.filter(c => c !== color)
        : [...prev.colors, color]
    }));
  };

  const handleSizeChange = (size) => {
    setFilters(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handlePriceChange = (e, type) => {
    const value = parseInt(e.target.value);
    setFilters(prev => ({
      ...prev,
      priceRange: {
        ...prev.priceRange,
        [type]: value
      }
    }));
  };

  const clearFilters = () => {
    setFilters({
      types: [],
      categories: [],
      colors: [],
      sizes: [],
      priceRange: { min: 0, max: 20000 },
      sort: 'popularity'
    });
  };

  const sidebarContent = (
    <div className="space-y-6">
      {/* Clear Filters */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-800">Filters</h3>
        <button
          onClick={clearFilters}
          className="text-sm text-purple-500 hover:text-purple-600"
        >
          Clear All
        </button>
      </div>

      {/* Product Type */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Product Type</h4>
        <div className="space-y-2">
          {filterOptions.types.map(type => (
            <label key={type} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.types.includes(type)}
                onChange={() => handleTypeChange(type)}
                className="w-4 h-4 text-purple-500 rounded focus:ring-purple-500"
              />
              <span className="text-gray-600">{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Price Range</h4>
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={20000}
            step={500}
            value={filters.priceRange.min}
            onChange={(e) => handlePriceChange(e, 'min')}
            className="w-full accent-purple-500"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>{formatPrice(filters.priceRange.min)}</span>
            <span>{formatPrice(filters.priceRange.max)}</span>
          </div>
          <input
            type="range"
            min={0}
            max={20000}
            step={500}
            value={filters.priceRange.max}
            onChange={(e) => handlePriceChange(e, 'max')}
            className="w-full accent-purple-500"
          />
        </div>
      </div>

      {/* Color Selector */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Color</h4>
        <div className="flex flex-wrap gap-2">
          {filterOptions.colors.map(color => (
            <button
              key={color.hex}
              onClick={() => handleColorChange(color.hex)}
              className={`w-8 h-8 rounded-full border-2 transition-transform hover:scale-110 ${
                filters.colors.includes(color.hex) 
                  ? 'border-purple-500 ring-2 ring-purple-200' 
                  : 'border-gray-300'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* Size Selector */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Size</h4>
        <div className="flex flex-wrap gap-2">
          {filterOptions.sizes.sneakers.map(size => (
            <button
              key={size}
              onClick={() => handleSizeChange(size)}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                filters.sizes.includes(size)
                  ? 'bg-purple-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-purple-100'
              }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <h4 className="font-semibold text-gray-700 mb-3">Category</h4>
        <div className="space-y-2">
          {filterOptions.categories.map(category => (
            <label key={category} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.categories.includes(category)}
                onChange={() => handleCategoryChange(category)}
                className="w-4 h-4 text-purple-500 rounded focus:ring-purple-500"
              />
              <span className="text-gray-600">{category}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={onClose}
          />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl p-6 overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Filters</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;
