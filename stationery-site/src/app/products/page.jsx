'use client';

import { useState } from 'react';
import { products, categories } from '@/lib/data';
import ProductCard from '@/components/ProductCard';
import { Filter, X } from 'lucide-react';

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = products.filter(product => {
    if (selectedCategory !== 'all' && product.category !== selectedCategory) {
      return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    return 0;
  });

  return (
    <div className="bg-white">
      {/* Page Header */}
      <section className="bg-warmcream py-12 border-b border-neutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="text-sm text-richslate mb-4" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2">
              <li><a href="/" className="hover:text-burntorange hover:underline">Home</a></li>
              <li><span className="text-charcoalsgray">/</span></li>
              <li><span className="text-deepcharcoal font-medium">Products</span></li>
            </ol>
          </nav>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="mb-2">All Products</h1>
              <p className="text-richslate">{sortedProducts.length} products</p>
            </div>

            <div className="flex items-center gap-4">
              {/* Sort Dropdown */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field w-auto py-2 text-sm"
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
              </select>

              {/* Mobile Filter Button */}
              <button
                className="md:hidden btn-outline py-2 flex items-center gap-2"
                onClick={() => setMobileFiltersOpen(true)}
              >
                <Filter className="w-4 h-4" />
                Filters
              </button>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <h3 className="font-semibold mb-4">Categories</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left py-2 px-3 rounded transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-burntorange/10 text-burntorange font-medium'
                        : 'text-richslate hover:bg-neutral/50'
                    }`}
                  >
                    All Products
                  </button>
                </li>
                {categories.map((category) => (
                  <li key={category.id}>
                    <button
                      onClick={() => setSelectedCategory(category.slug)}
                      className={`w-full text-left py-2 px-3 rounded transition-colors ${
                        selectedCategory === category.slug
                          ? 'bg-burntorange/10 text-burntorange font-medium'
                          : 'text-richslate hover:bg-neutral/50'
                      }`}
                    >
                      {category.name}
                      <span className="text-xs text-charcoalsgray ml-2">
                        ({category.count})
                      </span>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Price Range (Static for demo) */}
              <div className="mt-8">
                <h3 className="font-semibold mb-4">Price Range</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm text-richslate cursor-pointer">
                    <input type="checkbox" className="rounded border-neutral text-burntorange focus:ring-burntorange" />
                    Under $20
                  </label>
                  <label className="flex items-center gap-2 text-sm text-richslate cursor-pointer">
                    <input type="checkbox" className="rounded border-neutral text-burntorange focus:ring-burntorange" />
                    $20 - $50
                  </label>
                  <label className="flex items-center gap-2 text-sm text-richslate cursor-pointer">
                    <input type="checkbox" className="rounded border-neutral text-burntorange focus:ring-burntorange" />
                    $50 - $100
                  </label>
                  <label className="flex items-center gap-2 text-sm text-richslate cursor-pointer">
                    <input type="checkbox" className="rounded border-neutral text-burntorange focus:ring-burntorange" />
                    Over $100
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {/* Selected Filters (Mobile) */}
            {selectedCategory !== 'all' && (
              <div className="md:hidden mb-4 flex items-center justify-between">
                <span className="text-sm text-richslate">
                  Category: <span className="font-medium text-deepcharcoal">{categories.find(c => c.slug === selectedCategory)?.name}</span>
                </span>
                <button
                  onClick={() => setSelectedCategory('all')}
                  className="text-sm text-burntorange flex items-center gap-1"
                >
                  <X className="w-4 h-4" />
                  Clear
                </button>
              </div>
            )}

            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16">
                <h3 className="text-xl font-semibold mb-2">No products found</h3>
                <p className="text-richslate mb-4">Try adjusting your filters or search criteria.</p>
                <button
                  onClick={() => {
                    setSelectedCategory('all');
                    setSortBy('featured');
                  }}
                  className="btn-secondary"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Panel */}
      {mobileFiltersOpen && (
        <div 
          className="fixed inset-0 z-50 md:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div 
            className="absolute inset-0 bg-deepcharcoal/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-lg p-6 max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold">Filters</h2>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 text-richslate hover:text-deepcharcoal"
                aria-label="Close filters"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left py-2 px-3 rounded transition-colors ${
                      selectedCategory === 'all'
                        ? 'bg-burntorange/10 text-burntorange font-medium'
                        : 'text-richslate hover:bg-neutral/50'
                    }`}
                  >
                    All Products
                  </button>
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.slug)}
                      className={`w-full text-left py-2 px-3 rounded transition-colors ${
                        selectedCategory === category.slug
                          ? 'bg-burntorange/10 text-burntorange font-medium'
                          : 'text-richslate hover:bg-neutral/50'
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              onClick={() => setMobileFiltersOpen(false)}
              className="w-full btn-primary mt-6"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
