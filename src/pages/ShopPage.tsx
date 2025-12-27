import { useState, useMemo } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';

export default function ShopPage() {
  const { products, categories, addToCart, setSelectedProduct, setCurrentPage } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('popular');
  const [showFilters, setShowFilters] = useState(false);

  const ageGroups = ['0-2 years', '3-6 years', '5-10 years', '6-12 years'];
  const priceRanges = [
    { label: 'Under ₹500', value: '0-500' },
    { label: '₹500 - ₹1000', value: '500-1000' },
    { label: '₹1000 - ₹2000', value: '1000-2000' },
    { label: 'Above ₹2000', value: '2000-99999' }
  ];

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (selectedCategory !== 'all') {
      filtered = filtered.filter(p => p.category_id === selectedCategory);
    }

    if (selectedAgeGroup !== 'all') {
      filtered = filtered.filter(p => p.age_group === selectedAgeGroup);
    }

    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      filtered = filtered.filter(p => p.price >= min && p.price <= max);
    }

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'new':
        filtered.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        break;
      case 'popular':
      default:
        filtered.sort((a, b) => (b.is_bestseller ? 1 : 0) - (a.is_bestseller ? 1 : 0));
    }

    return filtered;
  }, [products, selectedCategory, selectedAgeGroup, priceRange, sortBy]);

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-gradient-to-r from-[#4DA8DA] to-[#5BC0DE] py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            Shop All Toys
          </h1>
          <p className="text-white opacity-90" style={{ fontFamily: 'Inter, sans-serif' }}>
            Discover our complete collection of fun and educational toys
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className={`lg:w-64 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-2xl shadow-md p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-bold text-lg text-[#1F2937]" style={{ fontFamily: 'Poppins, sans-serif' }}>
                  Filters
                </h2>
                <Filter className="w-5 h-5 text-[#4DA8DA]" />
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-sm text-[#1F2937] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Category
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value="all"
                        checked={selectedCategory === 'all'}
                        onChange={() => setSelectedCategory('all')}
                        className="text-[#4DA8DA] focus:ring-[#4DA8DA]"
                      />
                      <span className="text-sm">All Categories</span>
                    </label>
                    {categories.map(cat => (
                      <label key={cat.id} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="category"
                          value={cat.id}
                          checked={selectedCategory === cat.id}
                          onChange={() => setSelectedCategory(cat.id)}
                          className="text-[#4DA8DA] focus:ring-[#4DA8DA]"
                        />
                        <span className="text-sm">{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold text-sm text-[#1F2937] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Age Group
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="age"
                        value="all"
                        checked={selectedAgeGroup === 'all'}
                        onChange={() => setSelectedAgeGroup('all')}
                        className="text-[#4DA8DA] focus:ring-[#4DA8DA]"
                      />
                      <span className="text-sm">All Ages</span>
                    </label>
                    {ageGroups.map(age => (
                      <label key={age} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="age"
                          value={age}
                          checked={selectedAgeGroup === age}
                          onChange={() => setSelectedAgeGroup(age)}
                          className="text-[#4DA8DA] focus:ring-[#4DA8DA]"
                        />
                        <span className="text-sm">{age}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="font-semibold text-sm text-[#1F2937] mb-3" style={{ fontFamily: 'Inter, sans-serif' }}>
                    Price Range
                  </h3>
                  <div className="space-y-2">
                    <label className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        value="all"
                        checked={priceRange === 'all'}
                        onChange={() => setPriceRange('all')}
                        className="text-[#4DA8DA] focus:ring-[#4DA8DA]"
                      />
                      <span className="text-sm">All Prices</span>
                    </label>
                    {priceRanges.map(range => (
                      <label key={range.value} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="price"
                          value={range.value}
                          checked={priceRange === range.value}
                          onChange={() => setPriceRange(range.value)}
                          className="text-[#4DA8DA] focus:ring-[#4DA8DA]"
                        />
                        <span className="text-sm">{range.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedAgeGroup('all');
                    setPriceRange('all');
                  }}
                  className="w-full bg-gray-200 hover:bg-gray-300 text-[#1F2937] py-2 rounded-lg font-medium transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </aside>

          <main className="flex-1">
            <div className="bg-white rounded-2xl shadow-md p-4 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center space-x-2 bg-[#4DA8DA] text-white px-4 py-2 rounded-lg"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>Filters</span>
                </button>
                <p className="text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                  <span className="font-semibold text-[#1F2937]">{filteredProducts.length}</span> products found
                </p>
              </div>

              <div className="flex items-center space-x-2">
                <label className="text-sm text-gray-600" style={{ fontFamily: 'Inter, sans-serif' }}>
                  Sort by:
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-[#4DA8DA] focus:border-transparent"
                  style={{ fontFamily: 'Inter, sans-serif' }}
                >
                  <option value="popular">Popular</option>
                  <option value="new">New Arrivals</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={() => addToCart(product)}
                    onClick={() => handleProductClick(product)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl shadow-md p-12 text-center">
                <p className="text-gray-500 text-lg" style={{ fontFamily: 'Inter, sans-serif' }}>
                  No products found matching your filters.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSelectedAgeGroup('all');
                    setPriceRange('all');
                  }}
                  className="mt-4 text-[#4DA8DA] font-semibold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
