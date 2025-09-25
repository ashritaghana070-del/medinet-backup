import React, { useState } from "react";
import {
  ShoppingCart,
  User,
  Menu,
  Heart,
  Home,
  ArrowLeftIcon,
} from "lucide-react";
import { Button } from "../../../ui/button";
import SearchBar from "../pharma/searchbar";
import CartDrawer from "../pharma/cartDrawer";
import WatchlistDrawer from "../pharma/watchlistDrawer";
import { useCartStore } from "../pharma/cartStore";
import { Link, useNavigate } from "react-router-dom";

interface HeaderProps {
  onCartCheckout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onCartCheckout }) => {
  const navigate = useNavigate();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const { getTotalItems, watchlist } = useCartStore();

  const totalItems = getTotalItems();

  const handleCartOpen = () => setIsCartOpen(true);
  const handleWatchlistOpen = () => setIsWatchlistOpen(true);
  const handleCartCheckout = () => {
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

        {/* Main Header in One Line */}
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <Link to="/" className="flex items-center space-x-1">
                <span className="text-2xl font-bold bg-gradient-to-r from-[#1A7FDA] to-[#22C55E] bg-clip-text text-transparent">
                  MediPharm
                </span>
                <span className="text-5xl font-extrabold leading-none -ml-1 bg-gradient-to-r from-green-500 via-teal-400 to-blue-500 text-transparent bg-clip-text drop-shadow-md">
                  +
                </span>
              </Link>
            </div>

            {/* Center Search Bar */}
            <div className="hidden md:flex flex-1 max-w-2xl">
              <SearchBar />
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-4">
              {/* Back Button */}
              <button
                onClick={() => navigate("/home")}
                className="flex items-center space-x-1 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 hover:text-gray-900 transition-colors"
              >
                <ArrowLeftIcon className="h-5 w-5" />
                <span className="text-sm font-medium">Back</span>
              </button>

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

              {/* Watchlist */}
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

              {/* Cart */}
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

              {/* Mobile Menu */}
              <Button variant="ghost" className="md:hidden p-2">
                <Menu className="h-6 w-6" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden mt-2 px-4">
          <SearchBar />
        </div>
      </header>

      {/* Drawers */}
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
