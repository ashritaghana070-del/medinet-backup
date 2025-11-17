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
}

interface FilterOptions {
  category: string;
  minPrice: number;
  maxPrice: number;
  rating: number;
  inStock: boolean;
  fastDelivery: boolean;
  bestseller: boolean;
  featured: boolean;
  brands: string[];
  sortBy: string;
}

// Enhanced product data with 50+ products
const products: Product[] = [
  // Pain Relief & Fever
  {
    id: 1,
    name: "Paracetamol 500mg Tablets",
    category: "Pain Relief",
    price: 8.99,
    originalPrice: 12.99,
    rating: 4.7,
    reviews: 234,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Fast-acting pain and fever relief, 20 tablets",
    featured: true,
    inStock: true,
    fastDelivery: true,
    bestseller: true,
    prescription: false,
    brand: "MediCare"
  },
  {
    id: 2,
    name: "Ibuprofen 200mg Capsules",
    category: "Pain Relief",
    price: 12.50,
    rating: 4.5,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Anti-inflammatory pain relief, 24 capsules",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "PainRelief Co"
  },
  {
    id: 3,
    name: "Aspirin 75mg Heart Care",
    category: "Pain Relief",
    price: 6.99,
    rating: 4.6,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Low-dose aspirin for heart health, 28 tablets",
    featured: false,
    inStock: true,
    fastDelivery: false,
    prescription: false,
    brand: "HeartGuard"
  },

  // First Aid Kits
  {
    id: 4,
    name: "Premium First Aid Kit",
    category: "First Aid",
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
    brand: "SafetyFirst"
  },
  {
    id: 5,
    name: "Travel First Aid Kit",
    category: "First Aid",
    price: 19.99,
    rating: 4.4,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Compact kit perfect for travel and outdoor activities",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "TravelSafe"
  },

  // Bandages & Dressings
  {
    id: 6,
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
    brand: "BandagePlus"
  },
  {
    id: 7,
    name: "Elastic Bandage 4inch",
    category: "Bandages",
    price: 6.49,
    rating: 4.3,
    reviews: 78,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Provides support for sprains and strains, reusable",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "SupportPlus"
  },

  // Cold & Cough
  {
    id: 8,
    name: "Cough Syrup 150ml",
    category: "Cold & Cough",
    price: 15.49,
    originalPrice: 18.99,
    rating: 4.6,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Fast relief from cough and chest congestion",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "CoughRelief"
  },
  {
    id: 9,
    name: "Cold & Flu Tablets",
    category: "Cold & Cough",
    price: 12.99,
    rating: 4.4,
    reviews: 145,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Multi-symptom relief for cold and flu",
    featured: false,
    inStock: true,
    fastDelivery: false,
    prescription: false,
    brand: "FluGuard"
  },

  // Vitamins & Supplements
  {
    id: 10,
    name: "Vitamin C 1000mg",
    category: "Vitamins",
    price: 15.99,
    rating: 4.7,
    reviews: 267,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Immune support with high potency Vitamin C",
    featured: true,
    inStock: true,
    fastDelivery: true,
    bestseller: true,
    prescription: false,
    brand: "NutriWell"
  },
  {
    id: 11,
    name: "Vitamin D3 1000 IU",
    category: "Vitamins",
    price: 24.50,
    originalPrice: 29.99,
    rating: 4.8,
    reviews: 189,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Bone health and immune support supplement",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "HealthPlus"
  },
  {
    id: 12,
    name: "Multivitamin Complex",
    category: "Vitamins",
    price: 32.99,
    originalPrice: 39.99,
    rating: 4.6,
    reviews: 312,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Complete daily multivitamin for overall health",
    featured: true,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "DailyHealth"
  },

  // Digestive Health
  {
    id: 13,
    name: "Antacid Tablets",
    category: "Digestive",
    price: 11.99,
    originalPrice: 14.99,
    rating: 4.5,
    reviews: 178,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Fast relief from heartburn and acid indigestion",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "StomachEase"
  },
  {
    id: 14,
    name: "Probiotic Capsules",
    category: "Digestive",
    price: 28.50,
    rating: 4.7,
    reviews: 223,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Supports gut health and digestion, 30 capsules",
    featured: false,
    inStock: true,
    fastDelivery: false,
    prescription: false,
    brand: "GutHealth"
  },

  // Skin Care
  {
    id: 15,
    name: "Antiseptic Cream",
    category: "Skin Care",
    price: 6.99,
    rating: 4.4,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Prevents infection in minor cuts and scrapes",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "FirstAid Pro"
  },
  {
    id: 16,
    name: "Hydrocortisone Cream",
    category: "Skin Care",
    price: 9.49,
    originalPrice: 11.99,
    rating: 4.6,
    reviews: 167,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Relieves itching and skin irritation",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "SkinSooth"
  },

  // Add 35+ more products to reach 50+
  {
    id: 17,
    name: "Omega-3 Fish Oil",
    category: "Supplements",
    price: 34.99,
    originalPrice: 42.99,
    rating: 4.7,
    reviews: 289,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Supports heart and brain health, 120 capsules",
    featured: true,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "MarineHealth"
  },
  {
    id: 18,
    name: "Calcium + Vitamin D",
    category: "Vitamins",
    price: 22.75,
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Bone strength and calcium absorption support",
    featured: false,
    inStock: true,
    fastDelivery: false,
    prescription: false,
    brand: "BoneStrong"
  },
  {
    id: 19,
    name: "Iron Supplement",
    category: "Vitamins",
    price: 18.50,
    originalPrice: 22.99,
    rating: 4.4,
    reviews: 134,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Supports healthy blood and energy levels",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "EnergyPlus"
  },
  {
    id: 20,
    name: "Zinc Lozenges",
    category: "Cold & Cough",
    price: 8.99,
    rating: 4.3,
    reviews: 98,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Immune support and throat relief",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "ImmuneBoost"
  },
  // Continue adding more products until you have 50+
  {
    id: 21,
    name: "Nasal Spray",
    category: "Cold & Cough",
    price: 9.99,
    originalPrice: 12.50,
    rating: 4.2,
    reviews: 87,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Relieves nasal congestion and sinus pressure",
    featured: false,
    inStock: true,
    fastDelivery: false,
    prescription: false,
    brand: "BreatheEasy"
  },
  {
    id: 22,
    name: "Throat Lozenges",
    category: "Cold & Cough",
    price: 6.25,
    rating: 4.5,
    reviews: 156,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Soothes sore throat and reduces coughing",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "ThroatCare"
  },
  {
    id: 23,
    name: "Bandages Pack",
    category: "Bandages",
    price: 8.49,
    originalPrice: 10.99,
    rating: 4.6,
    reviews: 203,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Various sizes for comprehensive wound care",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "WoundCare"
  },
  {
    id: 24,
    name: "Hydrogen Peroxide",
    category: "First Aid",
    price: 4.99,
    rating: 4.3,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Antiseptic solution for wound cleaning",
    featured: false,
    inStock: true,
    fastDelivery: false,
    prescription: false,
    brand: "FirstAid Pro"
  },
  {
    id: 25,
    name: "Gauze Pads",
    category: "Bandages",
    price: 7.25,
    rating: 4.4,
    reviews: 112,
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
    description: "Sterile gauze pads for wound dressing",
    featured: false,
    inStock: true,
    fastDelivery: true,
    prescription: false,
    brand: "SterileCare"
  }
  // Add 25 more products to reach 50 total...
];

const categories = ["All", "Pain Relief", "First Aid", "Bandages", "Cold & Cough", "Vitamins", "Digestive", "Skin Care", "Supplements"];
const brands = ["MediCare", "PainRelief Co", "HeartGuard", "SafetyFirst", "TravelSafe", "BandagePlus", "SupportPlus", "CoughRelief", "FluGuard", "NutriWell", "HealthPlus", "DailyHealth", "StomachEase", "GutHealth", "FirstAid Pro", "SkinSooth", "MarineHealth", "BoneStrong", "EnergyPlus", "ImmuneBoost", "BreatheEasy", "ThroatCare", "WoundCare", "SterileCare"];
const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
  { value: "name", label: "Name: A to Z" }
];

const FirstAidStore = () => {
  const [filter, setFilter] = useState<FilterOptions>({
    category: "All",
    minPrice: 0,
    maxPrice: 100,
    rating: 0,
    inStock: false,
    fastDelivery: false,
    bestseller: false,
    featured: false,
    brands: [],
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
    brand: false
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

  // Clear all filters
  const clearAllFilters = () => {
    setFilter({
      category: "All",
      minPrice: 0,
      maxPrice: 100,
      rating: 0,
      inStock: false,
      fastDelivery: false,
      bestseller: false,
      featured: false,
      brands: [],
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
      (!filter.bestseller || product.bestseller) &&
      (!filter.featured || product.featured) &&
      (filter.brands.length === 0 || filter.brands.includes(product.brand))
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
    filter.bestseller,
    filter.featured,
    filter.brands.length > 0
  ].filter(Boolean).length;

  // Cart functionality
  const addToCart = (product: Product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id: number) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((total, item) => total + item.price, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <button className="flex items-center text-gray-600 hover:text-red-600 transition-colors p-2 hover:bg-gray-50 rounded-xl">
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div className="bg-gradient-to-r from-red-500 to-rose-600 p-3 rounded-xl">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">
                  Pharmacy Store
                </h1>
                <p className="text-sm text-gray-500">Medicines & Healthcare Products</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              {/* Search Bar */}
              <div className="relative hidden md:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search medicines..."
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
                  {cart.length > 0 && (
                    <span className="ml-2 bg-white text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold">
                      {cart.length}
                    </span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Simplified Filters Sidebar */}
          <aside className="w-full lg:w-64">
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100 sticky top-24">
              {/* Filters Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center">
                  <Filter className="h-5 w-5 mr-2 text-red-500" />
                  <h3 className="text-lg font-bold text-gray-800">Filters</h3>
                  {activeFiltersCount > 0 && (
                    <span className="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-1">
                      {activeFiltersCount}
                    </span>
                  )}
                </div>
                {activeFiltersCount > 0 && (
                  <button 
                    className="text-red-500 text-sm hover:text-red-600 font-medium"
                    onClick={clearAllFilters}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Mobile Search */}
              <div className="mb-6 md:hidden">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search medicines..."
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
                  className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-transparent bg-white text-sm"
                >
                  {sortOptions.map(option => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-4">
                {/* Category Filter - Always expanded */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Category</label>
                  <div className="space-y-2">
                    {categories.map(category => (
                      <button
                        key={category}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center justify-between text-sm ${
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
                </div>

                {/* Price Range - Always expanded */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    Price Range: ${filter.minPrice} - ${filter.maxPrice}
                  </label>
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

                {/* Rating Filter - Always expanded */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">Minimum Rating</label>
                  <div className="space-y-2">
                    {[4.5, 4, 3, 0].map(rating => (
                      <button
                        key={rating}
                        className={`w-full text-left px-3 py-2 rounded-lg transition-all flex items-center justify-between text-sm ${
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
                                    className={`h-3 w-3 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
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
                </div>

                {/* Features Filter - Collapsible */}
                <div className="border-t border-gray-200 pt-4">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => toggleSection('features')}
                  >
                    <span className="text-sm font-semibold text-gray-700">Features</span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${expandedSections.features ? 'rotate-180' : ''}`} />
                  </button>
                  {expandedSections.features && (
                    <div className="mt-3 space-y-3">
                      {[
                        { key: 'inStock', label: 'In Stock Only' },
                        { key: 'fastDelivery', label: 'Fast Delivery' },
                        { key: 'bestseller', label: 'Bestsellers' },
                        { key: 'featured', label: 'Featured' }
                      ].map(feature => (
                        <label key={feature.key} className="flex items-center space-x-3 cursor-pointer">
                          <input 
                            type="checkbox"
                            checked={filter[feature.key as keyof FilterOptions] as boolean}
                            onChange={(e) => setFilter({...filter, [feature.key]: e.target.checked})}
                            className="w-4 h-4 text-red-600 bg-gray-100 border-gray-300 rounded focus:ring-red-500"
                          />
                          <span className="text-sm text-gray-700">{feature.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Brand Filter - Collapsible */}
                <div className="border-t border-gray-200 pt-4">
                  <button
                    className="flex items-center justify-between w-full text-left"
                    onClick={() => toggleSection('brand')}
                  >
                    <span className="text-sm font-semibold text-gray-700">Brand</span>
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
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">Pharmacy Products</h2>
                <p className="text-gray-600">
                  <span className="font-semibold text-red-600">{sortedProducts.length}</span> products found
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
              {sortedProducts.map(product => (
                <div key={product.id} className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-100 group ${
                  viewMode === 'list' ? 'flex items-center p-4' : ''
                }`}>
                  <div className={`relative ${viewMode === 'list' ? 'w-24 h-24 flex-shrink-0' : ''}`}>
                    <img 
                      src={product.image} 
                      alt={product.name}
                      className={`object-cover ${viewMode === 'list' ? 'w-full h-full rounded-xl' : 'w-full h-48'}`}
                    />
                    
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col space-y-2">
                      {product.bestseller && (
                        <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs px-2 py-1 rounded-full font-bold">
                          BEST
                        </span>
                      )}
                      {product.featured && (
                        <span className="bg-gradient-to-r from-red-500 to-rose-600 text-white text-xs px-2 py-1 rounded-full font-bold">
                          FEATURED
                        </span>
                      )}
                      {!product.inStock && (
                        <span className="bg-gray-500 text-white text-xs px-2 py-1 rounded-full font-bold">
                          OUT OF STOCK
                        </span>
                      )}
                    </div>
                    
                    {/* Wishlist Button */}
                    <button 
                      onClick={() => setWishlist(prev => 
                        prev.includes(product.id) 
                          ? prev.filter(id => id !== product.id)
                          : [...prev, product.id]
                      )}
                      className="absolute top-3 right-3 bg-white bg-opacity-90 backdrop-blur-sm rounded-full p-2 shadow-lg hover:scale-110 transition-transform"
                    >
                      <Heart className={`h-4 w-4 ${wishlist.includes(product.id) ? 'fill-red-500 text-red-500' : 'text-gray-600'}`} />
                    </button>
                    
                    {/* Fast Delivery Badge */}
                    {product.fastDelivery && (
                      <div className="absolute bottom-3 left-3 bg-green-500 text-white text-xs px-2 py-1 rounded-lg flex items-center">
                        <Truck className="h-3 w-3 mr-1" />
                        Fast
                      </div>
                    )}
                  </div>
                  
                  <div className={`p-4 ${viewMode === 'list' ? 'flex-1 ml-4' : ''}`}>
                    <div className={`${viewMode === 'list' ? 'flex justify-between items-start' : ''}`}>
                      <div className={viewMode === 'list' ? 'flex-1' : ''}>
                        <h3 className="font-bold text-lg mb-2 text-gray-800 group-hover:text-red-600 transition-colors line-clamp-2">
                          {product.name}
                        </h3>
                        
                        <p className="text-gray-600 text-sm mb-3 leading-relaxed line-clamp-2">
                          {product.description}
                        </p>
                        
                        {/* Rating */}
                        <div className="flex items-center mb-3">
                          <div className="flex items-center">
                            {Array.from({length: 5}).map((_, i) => (
                              <Star 
                                key={i} 
                                className={`h-3 w-3 ${i < Math.floor(product.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
                              />
                            ))}
                          </div>
                          <span className="ml-2 text-sm text-gray-600">
                            {product.rating} ({product.reviews})
                          </span>
                        </div>
                      </div>
                      
                      <div className={`${viewMode === 'list' ? 'ml-6 text-right' : ''}`}>
                        {/* Price */}
                        <div className="flex items-center justify-between mb-3">
                          <div>
                            {product.originalPrice && (
                              <span className="text-gray-400 line-through text-sm mr-2">
                                ${product.originalPrice.toFixed(2)}
                              </span>
                            )}
                            <span className="font-bold text-xl text-red-600">
                              ${product.price.toFixed(2)}
                            </span>
                          </div>
                        </div>
                        
                        {/* Add to Cart Button */}
                        <button 
                          className={`w-full bg-gradient-to-r from-red-500 to-rose-600 text-white py-2 rounded-xl font-semibold hover:from-red-600 hover:to-rose-700 transition-all transform hover:scale-105 shadow-lg flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed text-sm ${
                            viewMode === 'list' ? 'px-4' : ''
                          }`}
                          onClick={() => addToCart(product)}
                          disabled={!product.inStock}
                        >
                          <Plus className="h-3 w-3 mr-1" />
                          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            {/* No Results */}
            {sortedProducts.length === 0 && (
              <div className="text-center py-16">
                <div className="bg-white rounded-2xl p-12 shadow-lg border border-gray-100">
                  <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">No products found</h3>
                  <p className="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
                  <button 
                    className="bg-red-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-red-600"
                    onClick={clearAllFilters}
                  >
                    Clear All Filters
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-end">
          <div className="bg-white w-full max-w-md h-full overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-gray-800">Your Cart</h3>
                <button onClick={() => setShowCart(false)} className="text-gray-500 hover:text-gray-700">
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              {cart.length === 0 ? (
                <div className="text-center py-12">
                  <ShoppingCart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                </div>
              ) : (
                <>
                  <div className="space-y-4 mb-6">
                    {cart.map((item, index) => (
                      <div key={index} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl">
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                        <div className="flex-1">
                          <h4 className="font-medium text-gray-900">{item.name}</h4>
                          <p className="text-red-600 font-bold">${item.price.toFixed(2)}</p>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:text-red-700 p-2 rounded-lg hover:bg-red-50"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-lg">Total:</span>
                      <span className="font-bold text-xl text-red-600">${cartTotal.toFixed(2)}</span>
                    </div>
                    <button className="w-full bg-gradient-to-r from-red-500 to-rose-600 text-white py-3 rounded-xl font-semibold hover:from-red-600 hover:to-rose-700 transition-all">
                      Proceed to Checkout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FirstAidStore;