import React, { useState } from "react";
import { ShoppingCart, User, Menu, Phone, MapPin, Heart,Home  } from "lucide-react";
import { Button } from "../../../ui/button";
import SearchBar from "../pharma/searchbar";
import CartDrawer from "../pharma/cartDrawer";
import WatchlistDrawer from "../pharma/watchlistDrawer";
import { useCartStore } from "../pharma/cartStore";
import { Link } from "react-router-dom";

function MedinetIcon() {
  return (
    <svg
      className="h-20 w-20 transition-all duration-500 hover:scale-110 hover:rotate-3 hover:drop-shadow-2xl cursor-pointer"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="modernHeartGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#E93D58" />
          <stop offset="50%" stopColor="#E93D58" />
          <stop offset="100%" stopColor="#4ECDC4" />
        </linearGradient>
        <filter id="modernGlow">
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="4"
            floodColor="#4ECDC4"
            floodOpacity="0.6"
          />
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="8"
            floodColor="#FF6B6B"
            floodOpacity="0.3"
          />
        </filter>
        <filter id="innerShadow">
          <feOffset dx="0" dy="2" />
          <feGaussianBlur stdDeviation="2" result="offset-blur" />
          <feFlood floodColor="#000000" floodOpacity="0.1" />
          <feComposite in2="offset-blur" operator="in" />
        </filter>
      </defs>

      {/* Heart Shape with 3D effect */}
      <path
        d="M50 88C22 65 8 47 22 28C32 13 48 18 50 32C52 18 68 13 78 28C92 47 78 65 50 88Z"
        fill="url(#modernHeartGradient)"
        filter="url(#modernGlow)"
        className="heart-pulse transition-all duration-700 hover:brightness-125"
      />

      {/* Modern Circuit Pattern */}
      <path
        d="M18 50 H32 Q35 50 35 47 L38 42 Q40 40 42 42 L48 58 Q50 60 52 58 L58 38 Q60 36 62 38 L65 43 Q68 46 71 46 H82"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="modern-pulse-line"
        opacity="0.9"
      />

      {/* Secondary thin circuit lines */}
      <path
        d="M25 45 H30 M70 52 H75 M45 35 V40 M55 65 V70"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.6"
        className="secondary-lines"
      />

      {/* Enhanced Circuit Nodes */}
      <circle cx="32" cy="50" r="2.5" fill="white" className="node-pulse" />
      <circle cx="65" cy="43" r="2.5" fill="white" className="node-pulse" />
      <circle cx="82" cy="46" r="3.5" fill="white" className="node-pulse" />

      {/* Floating particles */}
      <circle
        cx="25"
        cy="48"
        r="1"
        fill="white"
        opacity="0.8"
        className="floating-particle-1"
      />
      <circle
        cx="75"
        cy="52"
        r="1"
        fill="white"
        opacity="0.6"
        className="floating-particle-2"
      />
      <circle
        cx="50"
        cy="25"
        r="0.8"
        fill="white"
        opacity="0.7"
        className="floating-particle-3"
      />

      <style>{`
        .heart-pulse {
          animation: heartPulse 1.5s infinite ease-in-out;
          transform-origin: center;
        }
        
        @keyframes heartPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .modern-pulse-line {
          stroke-dasharray: 180;
          stroke-dashoffset: 180;
          animation: modernPulseDraw 2.5s infinite ease-in-out;
          filter: drop-shadow(0 0 4px rgba(255, 255, 255, 0.5));
        }
        
        @keyframes modernPulseDraw {
          0% {
            stroke-dashoffset: 180;
            opacity: 0.3;
          }
          30% {
            opacity: 1;
          }
          70% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
          100% {
            stroke-dashoffset: -180;
            opacity: 0.3;
          }
        }
        
        .secondary-lines {
          animation: fadeInOut 3s infinite ease-in-out;
        }
        
        @keyframes fadeInOut {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.8; }
        }
        
        .node-pulse {
          animation: nodePulse 2s infinite ease-in-out;
        }
        
        @keyframes nodePulse {
          0%, 100% { 
            opacity: 0.8;
            transform: scale(1);
          }
          50% { 
            opacity: 1;
            transform: scale(1.2);
          }
        }
        
        .floating-particle-1 {
          animation: float1 4s infinite ease-in-out;
        }
        
        .floating-particle-2 {
          animation: float2 3.5s infinite ease-in-out;
        }
        
        .floating-particle-3 {
          animation: float3 4.5s infinite ease-in-out;
        }
        
        @keyframes float1 {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.4; }
          50% { transform: translateY(-3px) translateX(2px); opacity: 0.9; }
        }
        
        @keyframes float2 {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.3; }
          50% { transform: translateY(2px) translateX(-2px); opacity: 0.8; }
        }
        
        @keyframes float3 {
          0%, 100% { transform: translateY(0px) translateX(0px); opacity: 0.5; }
          50% { transform: translateY(-2px) translateX(1px); opacity: 0.9; }
        }
      `}</style>
    </svg>
  );
}

interface HeaderProps {
  onCartCheckout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartCheckout }) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const { getTotalItems, watchlist } = useCartStore();

  const totalItems = getTotalItems();

  const handleCartOpen = () => {
    console.log("Opening cart with", totalItems, "items");
    setIsCartOpen(true);
  };

  const handleWatchlistOpen = () => {
    console.log("Opening watchlist with", watchlist.length, "items");
    setIsWatchlistOpen(true);
  };

  const handleCartCheckout = () => {
    console.log("Starting checkout process");
    setIsCartOpen(false);
    onCartCheckout();
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        {/* Top Bar */}
        <div className="bg-gradient-to-r from-blue-900 to-blue-800 text-white py-2">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center text-sm">
              <div className="flex items-center space-x-6"></div>
            </div>
          </div>
        </div>

        {/* Main Header */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Link
                  to="/home"
                  className="flex items-center"
                  aria-label="MediNet+ Home"
                >
                  <MedinetIcon />
                  <span className="ml-2 flex items-center">
                    <span className="text-2xl font-bold bg-gradient-to-r from-[#1A7FDA] to-[#22C55E] bg-clip-text text-transparent">
                      Pharmacy
                    </span>
                    <span className="text-5xl font-extrabold leading-none -ml-1 bg-gradient-to-r from-green-500 via-teal-400 to-blue-500 text-transparent bg-clip-text drop-shadow-md">
                      +
                    </span>
                  </span>
                </Link>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl mx-8">
              <SearchBar />
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">

               <Link to="/pharmacy-new">
                <Button
                  variant="ghost"
                  className="hidden lg:flex items-center space-x-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-all duration-200"
                >
                  <Home className="h-5 w-5" />
                  <span>Home</span>
                </Button>
              </Link>

              <Link to="/pharmaProfile-page">
                <Button
                  variant="ghost"
                  className="hidden lg:flex items-center space-x-2 text-gray-700 hover:text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-lg transition-all duration-200"
                >
                  <User className="h-5 w-5" />
                  <span>Account</span>
                </Button>
              </Link>

              <Button
                variant="ghost"
                className="relative text-gray-700 hover:text-red-600 hover:bg-red-50 p-3 rounded-lg transition-all duration-200"
                onClick={handleWatchlistOpen}
              >
                <Heart className="h-6 w-6" />
                {watchlist.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {watchlist.length}
                  </span>
                )}
              </Button>

              <Button
                variant="ghost"
                className="relative text-gray-700 hover:text-blue-600 hover:bg-blue-50 p-3 rounded-lg transition-all duration-200"
                onClick={handleCartOpen}
              >
                <ShoppingCart className="h-6 w-6" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-medium">
                    {totalItems}
                  </span>
                )}
              </Button>

              <Button variant="ghost" className="md:hidden p-2">
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden mt-4">
            <SearchBar />
          </div>
        </div>

        {/* Category Navigation */}
        <div className="border-t border-gray-100 bg-gray-50/50">
          <div className="container mx-auto px-4 py-3"></div>
        </div>
      </header>

      {/* Cart and Watchlist Drawers */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCartCheckout}
      />

      <WatchlistDrawer
        isOpen={isWatchlistOpen}
        onClose={() => setIsWatchlistOpen(false)}
      />
    </>
  );
};

export default Header;
