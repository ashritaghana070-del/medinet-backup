import React, { useState } from 'react';
import { Star, ShoppingCart, Plus, Minus, Heart, Filter, Grid, List, Search, ShieldCheck, Truck, Award, ArrowLeft, ChevronDown, X } from 'lucide-react';

// Define TypeScript interfaces
interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  description: string;
  featured: boolean;
  inStock: boolean;
  fastDelivery: boolean;
  bestseller?: boolean;
  prescription?: boolean;
  brand: string;
  size: string;
  expiry: string;
}

interface FilterOptions {
  category: string;
  minPrice: number;
  maxPrice: number;
  rating: number;
  inStock: boolean;
  fastDelivery: boolean;
  prescription: boolean;
  bestseller: boolean;
  featured: boolean;
  brands: string[];
  sizes: string[];
  sortBy: string;
}

// Enhanced product data with more properties
const products: Product[] = [
  {
    id: 1,
    name: "Premium First Aid Kit",
    category: "Kits",
    price: 29.99,
    originalPrice: 39.99,
    rating: 4.8,
    reviews: 324,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Comprehensive first aid kit for home and travel with 150+ pieces",
    featured: true,
    inStock: true,
    fastDelivery: true,
    bestseller: true,
    prescription: false,
    brand: "MediCare Pro",
    size: "Large",
    expiry: "2026-12-31"
  },
  {
    id: 2,
    name: "Adhesive Bandages - 100pk",
    category: "Bandages",
    price: 4.99,
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Assorted sizes for various wound types, latex-free",
    featured: false,
    inStock: true,
    fastDelivery: false,
    prescription: false,
    brand: "Bandage Plus",
    size: "Medium",
    expiry: "2025-06-30"
  },
  // ... (other products with similar enhanced structure)
];

const categories = ["All", "Kits", "Bandages", "Wound Care", "Emergency", "Ointments", "Education"];
const brands = ["MediCare Pro", "Bandage Plus", "First Aid Co", "Health Guard", "Safety First"];
const sizes = ["Small", "Medium", "Large", "Family Size"];
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "name", label: "Name: A to Z" },
  { value: "bestseller", label: "Bestsellers" }
];

const FirstAidStore = () => {
  const [filter, setFilter] = useState<FilterOptions>({
    category: "All",
    minPrice: 0,
    maxPrice: 100,
    rating: 0,
    inStock: false,
    fastDelivery: false,
    prescription: false,
    bestseller: false,
    featured: false,
    brands: [],
    sizes: [],
    sortBy: "featured"
  });

  const [cart, setCart] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [expandedSections, setExpandedSections] = useState({
    category: true,
    price: true,
    rating: true,
    features: true,
    brand: true,
    size: true
  });

  // Toggle filter section
  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section as keyof typeof prev]
    }));
  };

  // Handle brand selection
  const handleBrandToggle = (brand: string) => {
    setFilter(prev => ({
      ...prev,
      brands: prev.brands.includes(brand)
        ? prev.brands.filter(b => b !== brand)
        : [...prev.brands, brand]
    }));
  };

  // Handle size selection
  const handleSizeToggle = (size: string) => {
    setFilter(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  // Clear all filters
  const clearAllFilters = () => {
    setFilter({
      category: "All",
      minPrice: 0,
      maxPrice: 100,
      rating: 0,
      inStock: false,
      fastDelivery: false,
      prescription: false,
      bestseller: false,
      featured: false,
      brands: [],
      sizes: [],
      sortBy: "featured"
    });
  };

  // Filter and search products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = (
      (filter.category === "All" || product.category === filter.category) &&
      product.price >= filter.minPrice &&
      product.price <= filter.maxPrice &&
      product.rating >= filter.rating &&
      (!filter.inStock || product.inStock) &&
      (!filter.fastDelivery || product.fastDelivery) &&
      (!filter.prescription || product.prescription) &&
      (!filter.bestseller || product.bestseller) &&
      (!filter.featured || product.featured) &&
      (filter.brands.length === 0 || filter.brands.includes(product.brand)) &&
      (filter.sizes.length === 0 || filter.sizes.includes(product.size))
    );
    return matchesSearch && matchesFilter;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (filter.sortBy) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "rating":
        return b.rating - a.rating;
      case "name":
        return a.name.localeCompare(b.name);
      case "bestseller":
        return (b.bestseller ? 1 : 0) - (a.bestseller ? 1 : 0);
      default: // featured
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    }
  });

  // Active filters count
  const activeFiltersCount = [
    filter.category !== "All",
    filter.minPrice > 0,
    filter.maxPrice < 100,
    filter.rating > 0,
    filter.inStock,
    filter.fastDelivery,
    filter.prescription,
    filter.bestseller,
    filter.featured,
    filter.brands.length > 0,
    filter.sizes.length > 0
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header and Hero sections remain the same */}

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Enhanced Advanced Filters Sidebar */}
          <aside className="w-full lg:w-80">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
              {/* Filters Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <Filter className="h-5 w-5 mr-2 text-red-500" />
                  <h3 className="text-xl font-bold text-gray-800">Filters</h3>
                  {activeFiltersCount > 0 && (
                    <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-1">
                      {activeFiltersCount}
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2">
                  {activeFiltersCount > 0 && (
                    <button 
                      className="text-red-500 text-sm hover:text-red-600 font-medium"
                      onClick={clearAllFilters}
                    >
                      Clear All
                    </button>
                  )}
                  <ChevronDown className="h-4 w-4 text-gray-400" />
                </div>
              </div>

              {/* Mobile Search */}
              <div className="mb-6 md:hidden">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>
              </div>

              {/* Sort By */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Sort By</label>
                <select
                  value={filter.sortBy}
                  onChange={(e) => setFilter({...filter, sortBy: e.target.value})}
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                {/* Category Filter */}
                <div className="border-b border-gray-200 pb-4">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => toggleSection('category')}
                  >
                    <span className="font-semibold text-gray-700">Category</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.category ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.category && (
                    <div className="mt-3 space-y-2">
                      {categories.map(category => (
                        <button
                          key={category}
                          className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center justify-between ${
                            filter.category === category 
                              ? 'bg-red-50 text-red-600 border border-red-200' 
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                          onClick={() => setFilter({...filter, category})}
                        >
                          <span>{category}</span>
                          {filter.category === category && (
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Price Range */}
                <div className="border-b border-gray-200 pb-4">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => toggleSection('price')}
                  >
                    <span className="font-semibold text-gray-700">Price Range</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.price ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.price && (
                    <div className="mt-3 space-y-4">
                      <div className="flex justify-between text-sm text-gray-600">
                        <span>${filter.minPrice}</span>
                        <span>${filter.maxPrice}</span>
                      </div>
                      <div className="space-y-3">
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={filter.minPrice}
                          onChange={(e) => setFilter({...filter, minPrice: parseInt(e.target.value)})}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
                        />
                        <input 
                          type="range" 
                          min="0" 
                          max="100" 
                          value={filter.maxPrice}
                          onChange={(e) => setFilter({...filter, maxPrice: parseInt(e.target.value)})}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-500"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Rating Filter */}
                <div className="border-b border-gray-200 pb-4">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => toggleSection('rating')}
                  >
                    <span className="font-semibold text-gray-700">Customer Rating</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.rating ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.rating && (
                    <div className="mt-3 space-y-2">
                      {[4.5, 4, 3, 0].map(rating => (
                        <button
                          key={rating}
                          className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center justify-between ${
                            filter.rating === rating 
                              ? 'bg-red-50 text-red-600 border border-red-200' 
                              : 'text-gray-700 hover:bg-gray-50'
                          }`}
                          onClick={() => setFilter({...filter, rating})}
                        >
                          <div className="flex items-center">
                            {rating === 0 ? (
                              <span>Any Rating</span>
                            ) : (
                              <>
                                <div className="flex items-center mr-2">
                                  {Array.from({length: 5}).map((_, i) => (
                                    <Star 
                                      key={i} 
                                      className={`h-4 w-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                                    />
                                  ))}
                                </div>
                                <span>& Up</span>
                              </>
                            )}
                          </div>
                          {filter.rating === rating && (
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Features Filter */}
                <div className="border-b border-gray-200 pb-4">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => toggleSection('features')}
                  >
                    <span className="font-semibold text-gray-700">Features</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.features ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.features && (
                    <div className="mt-3 space-y-3">
                      {[
                        { key: 'inStock', label: 'In Stock Only' },
                        { key: 'fastDelivery', label: 'Fast Delivery' },
                        { key: 'prescription', label: 'Prescription Required' },
                        { key: 'bestseller', label: 'Bestsellers' },
                        { key: 'featured', label: 'Featured Products' }
                      ].map(feature => (
                        <label key={feature.key} className="flex items-center space-x-3 cursor-pointer">
                          <input 
                            type="checkbox"
                            checked={filter[feature.key as keyof FilterOptions] as boolean}
                            onChange={(e) => setFilter({...filter, [feature.key]: e.target.checked})}
                            className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500"
                          />
                          <span className="text-sm font-medium text-gray-700">{feature.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Brand Filter */}
                <div className="border-b border-gray-200 pb-4">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => toggleSection('brand')}
                  >
                    <span className="font-semibold text-gray-700">Brand</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.brand ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.brand && (
                    <div className="mt-3 space-y-2 max-h-48 overflow-y-auto">
                      {brands.map(brand => (
                        <label key={brand} className="flex items-center space-x-3 cursor-pointer">
                          <input 
                            type="checkbox"
                            checked={filter.brands.includes(brand)}
                            onChange={() => handleBrandToggle(brand)}
                            className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500"
                          />
                          <span className="text-sm text-gray-700">{brand}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Size Filter */}
                <div className="border-b border-gray-200 pb-4">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => toggleSection('size')}
                  >
                    <span className="font-semibold text-gray-700">Size</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.size ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.size && (
                    <div className="mt-3 space-y-2">
                      {sizes.map(size => (
                        <label key={size} className="flex items-center space-x-3 cursor-pointer">
                          <input 
                            type="checkbox"
                            checked={filter.sizes.includes(size)}
                            onChange={() => handleSizeToggle(size)}
                            className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500"
                          />
                          <span className="text-sm text-gray-700">{size}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Active Filters */}
              {activeFiltersCount > 0 && (
                <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                  <h4 className="font-semibold text-gray-700 mb-2">Active Filters</h4>
                  <div className="flex flex-wrap gap-2">
                    {filter.category !== "All" && (
                      <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs flex items-center">
                        Category: {filter.category}
                        <X className="h-3 w-3 ml-1 cursor-pointer" 
                           onClick={() => setFilter({...filter, category: "All"})} />
                      </span>
                    )}
                    {filter.brands.map(brand => (
                      <span key={brand} className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs flex items-center">
                        {brand}
                        <X className="h-3 w-3 ml-1 cursor-pointer" 
                           onClick={() => handleBrandToggle(brand)} />
                      </span>
                    ))}
                    {/* Add more active filter chips as needed */}
                  </div>
                </div>
              )}
            </div>
          </aside>

          {/* Main Content remains the same */}
          <main className="w-full lg:flex-1">
            {/* Results Header and Products Grid remain the same */}
          </main>
        </div>
      </div>
    </div>
  );
};

export default FirstAidStore;