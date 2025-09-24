import React, { useState } from 'react';
import { Star, ShoppingCart, Plus, Minus, Heart, Filter, Grid, List, Search, ShieldCheck, Truck, Award, ArrowLeft } from 'lucide-react';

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
}

interface FilterOptions {
  category: string;
  minPrice: number;
  maxPrice: number;
  rating: number;
  inStock: boolean;
}

// Enhanced product data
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
    bestseller: true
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
    fastDelivery: false
  },
  {
    id: 3,
    name: "Antiseptic Wipes - 50ct",
    category: "Wound Care",
    price: 5.49,
    rating: 4.7,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Sterilize wounds and prevent infection, alcohol-free",
    featured: false,
    inStock: true,
    fastDelivery: true
  },
  {
    id: 4,
    name: "Emergency Blanket",
    category: "Emergency",
    price: 3.99,
    rating: 4.3,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Retains 90% body heat in emergency situations",
    featured: false,
    inStock: false,
    fastDelivery: false
  },
  {
    id: 5,
    name: "Burn Cream",
    category: "Ointments",
    price: 7.99,
    originalPrice: 9.99,
    rating: 4.6,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Soothes and protects minor burns, FDA approved",
    featured: false,
    inStock: true,
    fastDelivery: true
  },
  {
    id: 6,
    name: "CPR Face Shield",
    category: "Emergency",
    price: 2.99,
    rating: 4.9,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "One-way valve protective barrier for rescue breathing",
    featured: true,
    inStock: true,
    fastDelivery: false
  },
  {
    id: 7,
    name: "Elastic Bandage",
    category: "Bandages",
    price: 6.49,
    rating: 4.4,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Provides support for sprains and strains, reusable",
    featured: false,
    inStock: true,
    fastDelivery: true
  },
  {
    id: 8,
    name: "First Aid Manual",
    category: "Education",
    price: 12.99,
    rating: 4.7,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Updated 2024 edition with QR codes for video guides",
    featured: false,
    inStock: true,
    fastDelivery: false,
    bestseller: true
  }
];

const categories = ["All", "Kits", "Bandages", "Wound Care", "Emergency", "Ointments", "Education"];

const FirstAidStore = () => {
  const [filter, setFilter] = useState<FilterOptions>({
    category: "All",
    minPrice: 0,
    maxPrice: 50,
    rating: 0,
    inStock: true
  });

  const [cart, setCart] = useState<Product[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [wishlist, setWishlist] = useState<number[]>([]);

  // Cart count
  const cartCount = cart.length;

  // Filter and search products
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = (
      (filter.category === "All" || product.category === filter.category) &&
      product.price >= filter.minPrice &&
      product.price <= filter.maxPrice &&
      product.rating >= filter.rating &&
      (!filter.inStock || product.inStock)
    );
    return matchesSearch && matchesFilter;
  });

  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const toggleWishlist = (id: number) => {
    setWishlist(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);
  const handleGoBack = () => {
    // You can implement navigation logic here
    // For example: navigate(-1) if using React Router
    // Or window.history.back() for browser history
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Modern Header */}
      <header className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              {/* Back Button */}
              <button 
                onClick={handleGoBack}
                className="flex items-center text-gray-600 hover:text-red-600 transition-colors p-2 hover:bg-gray-50 rounded-xl"
                title="Go Back"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              
              <div className="bg-gradient-to-r from-red-500 to-rose-600 p-3 rounded-xl">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                  First Aid Store
                </h1>
                <p className="text-sm text-gray-500">Emergency Supplies & Safety</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent w-64"
                />
              </div>
              
              {/* Cart Button */}
              <div className="relative">
                <button 
                  className="flex items-center bg-gradient-to-r from-red-500 to-rose-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-red-600 hover:to-rose-700 transition-all transform hover:scale-105 shadow-lg"
                  onClick={() => setShowCart(!showCart)}
                >
                  <ShoppingCart className="h-5 w-5 mr-2" />
                  Cart
                  {cartCount > 0 && (
                    <span className="ml-2 bg-white text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                      {cartCount}
                    </span>
                  )}
                </button>
                
                {/* Enhanced Cart Dropdown */}
                {showCart && (
                  <div className="absolute right-0 mt-2 w-96 bg-white rounded-2xl shadow-2xl z-20 border border-gray-100">
                    <div className="p-6">
                      <h3 className="font-bold text-xl mb-4 text-gray-800">Shopping Cart</h3>
                      {cart.length === 0 ? (
                        <div className="text-center py-8">
                          <ShoppingCart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                          <p className="text-gray-500">Your cart is empty</p>
                        </div>
                      ) : (
                        <>
                          <div className="space-y-4 max-h-64 overflow-y-auto">
                            {cart.map(item => (
                              <div key={item.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                                <div className="flex-1">
                                  <h4 className="font-medium text-sm">{item.name}</h4>
                                  <p className="text-red-600 font-bold">${item.price.toFixed(2)}</p>
                                </div>
                                <button 
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-red-500 hover:text-red-700 p-1 rounded-lg hover:bg-red-50"
                                >
                                  <Minus className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                          <div className="border-t mt-6 pt-4">
                            <div className="flex justify-between items-center mb-4">
                              <span className="font-bold text-lg">Total:</span>
                              <span className="font-bold text-xl text-red-600">${cartTotal.toFixed(2)}</span>
                            </div>
                            <button className="w-full bg-gradient-to-r from-red-500 to-rose-600 text-white py-3 rounded-xl font-semibold hover:from-red-600 hover:to-rose-700 transition-all transform hover:scale-105 shadow-lg">
                              Proceed to Checkout
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section with Modern Design */}
      <section className="relative bg-gradient-to-r from-red-500 via-rose-500 to-pink-500 text-white py-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-10 rounded-full animate-pulse"></div>
          <div className="absolute bottom-10 right-10 w-24 h-24 bg-white opacity-10 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-white opacity-10 rounded-full animate-pulse delay-500"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-2 mb-6">
              <Award className="h-5 w-5 mr-2" />
              <span className="font-medium">Trusted by 50,000+ Families</span>
            </div>
            
            <h2 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Emergency Preparedness
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Starts Here
              </span>
            </h2>
            
            <p className="text-xl lg:text-2xl mb-8 opacity-90 leading-relaxed">
              Professional-grade medical supplies for every emergency situation
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button className="bg-white text-red-600 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-xl flex items-center">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Shop Emergency Kits
              </button>
              <div className="flex items-center space-x-6 text-white opacity-90">
                <div className="flex items-center">
                  <Truck className="h-5 w-5 mr-2" />
                  <span>Free Shipping $25+</span>
                </div>
                <div className="flex items-center">
                  <ShieldCheck className="h-5 w-5 mr-2" />
                  <span>FDA Approved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Enhanced Filters Sidebar */}
          <aside className="w-full lg:w-1/4">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-800 flex items-center">
                  <Filter className="h-5 w-5 mr-2 text-red-500" />
                  Filters
                </h3>
                <button 
                  className="text-red-500 text-sm hover:text-red-600 font-medium"
                  onClick={() => setFilter({
                    category: "All",
                    minPrice: 0,
                    maxPrice: 50,
                    rating: 0,
                    inStock: true
                  })}
                >
                  Reset
                </button>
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
              
              <div className="space-y-6">
                {/* Category Filter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <button
                        key={category}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-all ${
                          filter.category === category 
                            ? 'bg-red-500 text-white shadow-md' 
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                        onClick={() => setFilter({...filter, category})}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Price Range: ${filter.minPrice} - ${filter.maxPrice}
                  </label>
                  <div className="space-y-3">
                    <input 
                      type="range" 
                      min="0" 
                      max="50" 
                      value={filter.minPrice}
                      onChange={(e) => setFilter({...filter, minPrice: parseInt(e.target.value)})}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-red"
                    />
                    <input 
                      type="range" 
                      min="0" 
                      max="50" 
                      value={filter.maxPrice}
                      onChange={(e) => setFilter({...filter, maxPrice: parseInt(e.target.value)})}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-red"
                    />
                  </div>
                </div>
                
                {/* Rating Filter */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Minimum Rating</label>
                  <div className="space-y-2">
                    {[0, 4, 4.5].map(rating => (
                      <button
                        key={rating}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center ${
                          filter.rating === rating 
                            ? 'bg-red-500 text-white shadow-md' 
                            : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                        }`}
                        onClick={() => setFilter({...filter, rating})}
                      >
                        <div className="flex items-center">
                          {rating === 0 ? "Any Rating" : (
                            <>
                              {Array.from({length: Math.floor(rating)}).map((_, i) => (
                                <Star key={i} className="h-4 w-4 fill-current" />
                              ))}
                              {rating % 1 !== 0 && <Star className="h-4 w-4 fill-current opacity-50" />}
                              <span className="ml-2">{rating}+ Stars</span>
                            </>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Stock Filter */}
                <div>
                  <label className="flex items-center space-x-3 cursor-pointer">
                    <input 
                      type="checkbox"
                      checked={filter.inStock}
                      onChange={(e) => setFilter({...filter, inStock: e.target.checked})}
                      className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500"
                    />
                    <span className="text-sm font-medium text-gray-700">In Stock Only</span>
                  </label>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="w-full lg:w-3/4">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">First Aid Products</h2>
                <p className="text-gray-600">
                  <span className="font-semibold text-red-600">{filteredProducts.length}</span> products found
                  {searchQuery && <span className="ml-2">for "{searchQuery}"</span>}
                </p>
              </div>
              
              <div className="flex items-center space-x-3 mt-4 sm:mt-0">
                <div className="flex bg-gray-100 rounded-xl p-1">
                  <button
                    className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white shadow-md' : 'hover:bg-gray-200'}`}
                    onClick={() => setViewMode('grid')}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button
                    className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white shadow-md' : 'hover:bg-gray-200'}`}
                    onClick={() => setViewMode('list')}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Products Grid/List */}
            <div className={viewMode === 'grid' 
              ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" 
              : "space-y-4"
            }>
              {filteredProducts.map(product => (
                <div key={product.id} className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 group ${
                  viewMode === 'list' ? 'flex items-center p-4' : ''
                }`}>
                  <div className={`relative ${viewMode === 'list' ? 'w-24 h-24 flex-shrink-0' : ''}`}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className={`object-cover ${viewMode === 'list' ? 'w-full h-full rounded-xl' : 'w-full h-56'}`}
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col space-y-2">
                      {product.bestseller && (
                        <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg">
                          BESTSELLER
                        </span>
                      )}
                      {product.featured && (
                        <span className="bg-gradient-to-r from-red-500 to-rose-600 text-white text-xs px-3 py-1 rounded-full font-bold shadow-lg">
                          FEATURED
                        </span>
                      )}
                      {!product.inStock && (
                        <span className="bg-gray-500 text-white text-xs px-3 py-1 rounded-full font-bold">
                          OUT OF STOCK
                        </span>
                      )}
                    </div>
                    
                    {/* Wishlist Button */}
                    <button 
                      onClick={() => toggleWishlist(product.id)}
                      className="absolute top-3 right-3 bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
                    >
                      <Heart className={`h-4 w-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </button>
                    
                    {/* Fast Delivery Badge */}
                    {product.fastDelivery && (
                      <div className="absolute bottom-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded-lg flex items-center">
                        <Truck className="h-3 w-3 mr-1" />
                        Fast Delivery
                      </div>
                    )}
                  </div>
                  
                  <div className={`p-6 ${viewMode === 'list' ? 'flex-1 ml-4' : ''}`}>
                    <div className={`${viewMode === 'list' ? 'flex justify-between items-start' : ''}`}>
                      <div className={viewMode === 'list' ? 'flex-1' : ''}>
                        <h3 className="font-bold text-xl mb-2 text-gray-800 group-hover:text-red-600 transition-colors">
                          {product.name}
                        </h3>
                        
                        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                          {product.description}
                        </p>
                        
                        {/* Rating */}
                        <div className="flex items-center mb-4">
                          <div className="flex items-center">
                            {Array.from({length: 5}).map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                              />
                            ))}
                          </div>
                          <span className="ml-2 text-sm text-gray-600">
                            {product.rating} ({product.reviews} reviews)
                          </span>
                        </div>
                      </div>
                      
                      <div className={`${viewMode === 'list' ? 'ml-6 text-right' : ''}`}>
                        {/* Price */}
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            {product.originalPrice && (
                              <span className="text-gray-400 line-through text-sm mr-2">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                            <span className="font-bold text-2xl text-red-600">
                              ${product.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                        
                        {/* Add to Cart Button */}
                        <button 
                          className={`w-full bg-gradient-to-r from-red-500 to-rose-600 text-white py-3 rounded-xl font-semibold hover:from-red-600 hover:to-rose-700 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed ${
                            viewMode === 'list' ? 'px-6' : ''
                          }`}
                          onClick={() => addToCart(product)}
                          disabled={!product.inStock}
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* No Results */}
            {filteredProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="bg-white rounded-2xl p-12 shadow-lg border border-gray-100">
                  <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
                  <button 
                    className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600"
                    onClick={() => {
                      setFilter({
                        category: "All",
                        minPrice: 0,
                        maxPrice: 50,
                        rating: 0,
                        inStock: true
                      });
                      setSearchQuery('');
                    }}
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Trust Indicators */}
      <section className="bg-white py-12 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-green-100 p-4 rounded-full mb-4">
                <ShieldCheck className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">FDA Approved</h3>
              <p className="text-gray-600">All products meet FDA safety standards</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="bg-blue-100 p-4 rounded-full mb-4">
                <Truck className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Fast Shipping</h3>
              <p className="text-gray-600">Free shipping on orders over $25</p>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="bg-purple-100 p-4 rounded-full mb-4">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Expert Approved</h3>
              <p className="text-gray-600">Recommended by healthcare professionals</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FirstAidStore;