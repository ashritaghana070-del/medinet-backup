
import React, { useState, useRef, useEffect } from 'react';
import {
  Search, MapPin, ShoppingCart, Clock, ChevronRight, CheckCircle, Stethoscope, ArrowLeft,
  Minus, ShoppingBag, X, Plus, CreditCard, Smartphone, Building2, Crosshair, ChevronDown, Navigation, Map
} from "lucide-react";
import { Button } from '../../../ui/button';
import { Input } from "../../../ui/input";
import { Badge } from "../../../ui/badge";
import { Card, CardContent } from "../../../ui/card";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../../../ui/sheet";
import { Separator } from "../../../ui/separator";
import { RadioGroup, RadioGroupItem } from "../../../ui/radio-group";
import { Label } from "../../../ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../../ui/dialog";
import { useToast } from '../../../hooks/use-toast';
import { useNavigate, NavigateFunction } from "react-router-dom";
import Navbar from '../../patient/Navbar';
import Footer from './Footer';

// Centralized equipment data
const equipmentData: Equipment[] = [
    {
    id: "eq-001",
    name: "Digital Blood Pressure Monitor",
    price: 25,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWs049bCPocvTgbDHhiDOfUKD6teCIeqkAug&s",
    category: "monitoring",
    emergency: false,
    available: true,
  },
  {
    id: "eq-002",
    name: "Oxygen Concentrator",
    price: 150,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTty-e_J4YUPkOVD4LvbrTD9x0FiXWmhL5ceg&s",
    category: "oxygen",
    emergency: true,
    available: true,
  },
  {
    id: "eq-003",
    name: "Manual Wheelchair",
    price: 35,
    image: "https://m.media-amazon.com/images/I/71h8d4y5IiL._UF1000,1000_QL80_.jpg",
    category: "mobility",
    emergency: false,
    available: true,
  },
  {
    id: "eq-004",
    name: "Hospital Bed",
    price: 120,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcStt91YCMtZ2ItwAQvPsO8dkwb9lkRloat34g&s",
    category: "beds",
    emergency: false,
    available: false,
  },
  {
    id: "eq-005",
    name: "Nebulizer Machine",
    price: 45,
    image: "https://static.wixstatic.com/media/70035e_8daebbd871a44436bd2b82eef497c9c0~mv2.jpg/v1/fill/w_568,h_340,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/70035e_8daebbd871a44436bd2b82eef497c9c0~mv2.jpg",
    category: "respiratory",
    emergency: true,
    available: true,
  },
  {
    id: "bed-1",
    name: "Electric Hospital Bed",
    price: 85,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1ghuZiFHGDFtiYjaAhlbFErHDST9_iTq_MQ&s",
    category: "beds",
    available: true,
  },
  {
    id: "bed-2",
    name: "Manual Hospital Bed",
    price: 60,
    image: "https://upload.wikimedia.org/wikipedia/commons/6/62/Hospital_bed_manual.jpg",
    category: "beds",
    available: true,
  },
  {
    id: "oxy-1",
    name: "Portable Oxygen Concentrator",
    price: 65,
    image: "https://upload.wikimedia.org/wikipedia/commons/8/88/Oxygen_concentrator.jpg",
    category: "oxygen",
    emergency: true,
    available: true,
  },
  {
    id: "mob-1",
    name: "Standard Wheelchair",
    price: 20,
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f0/Wheelchair_icon.png",
    category: "mobility",
    available: true,
  },
  {
    id: "mon-1",
    name: "Blood Pressure Monitor",
    price: 25,
    image: "https://upload.wikimedia.org/wikipedia/commons/9/9f/Blood_pressure_device.jpg",
    category: "monitoring",
    available: true,
  },
  {
    id: "resp-1",
    name: "Ventilator",
    price: 300,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVWKhjkaQCcH_g8hOmTKf9j_zbZscTQ3fxFg&shttps://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVWKhjkaQCcH_g8hOmTKf9j_zbZscTQ3fxFg&s",
    category: "respiratory",
    emergency: true,
    available: true,
  },
];

interface Equipment {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  emergency?: boolean;
  available: boolean;
}

interface EquipmentItem {
  name: string;
  purpose: string;
  steps: string[];
  category: 'monitoring' | 'mobility' | 'respiratory' | 'general';
  urgency: 'routine' | 'critical' | 'emergency';
}

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  emergency?: boolean;
}

// Service Banner Component
const ServiceBanner: React.FC = () => {
  const navigate = useNavigate();
  return (
     
    <section className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-12 px-6 rounded-lg shadow-lg mb-8">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-4">Hospital Equipment Rental</h2>
        <p className="text-lg mb-6 max-w-2xl mx-auto">
          Rent essential medical equipment like oxygen concentrators, hospital beds, wheelchairs, and nebulizers for home use. Enjoy fast delivery, professional setup, and cost-effective solutions for post-discharge care.
        </p>
        <Button
          onClick={() => navigate('/learn-more')}
          className="bg-white text-blue-600 hover:bg-blue-50 font-semibold py-2 px-6 rounded-lg transition-all"
          aria-label="Learn more about hospital equipment rental"
        >
          Learn More
        </Button>
      </div>
    </section>
  );
};

// Search Header Component
const SearchHeader: React.FC<{
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedLocation: string;
  onMapOpen: () => void;
  cartItemCount: number;
  onCartOpen: () => void;
}> = ({ searchQuery, onSearchChange, selectedLocation, onMapOpen, cartItemCount, onCartOpen }) => {
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-4 w-full">
          <div className="flex items-center flex-1 max-w-2xl">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search medical equipment..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4"
                aria-label="Search medical equipment"
              />
            </div>
          </div>
          <Button
            variant="outline"
            onClick={onMapOpen}
            className="flex items-center gap-2 px-4 py-2 border-2 border-blue-200 hover:border-blue-500 hover:bg-blue-50"
            aria-label="Select delivery location"
          >
            <MapPin className="h-4 w-4" />
            <span className="hidden sm:inline">{selectedLocation || 'Select Location'}</span>
            <span className="sm:hidden">Location</span>
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={onCartOpen}
            className="relative"
            aria-label={`View cart with ${cartItemCount} items`}
          >
            <ShoppingCart className="h-5 w-5" />
            {cartItemCount > 0 && (
              <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                {cartItemCount > 9 ? '9+' : cartItemCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
};

// Equipment Carousel Component
const EquipmentCarousel: React.FC<{ onAddToCart: (item: Omit<Equipment, 'available' | 'category'>) => void }> = ({ onAddToCart }) => {
  const featuredEquipment = equipmentData.filter(item => ['eq-001', 'eq-002', 'eq-003', 'eq-004', 'eq-005'].includes(item.id));

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Featured Equipment</h2>
        <Badge variant="secondary" className="bg-blue-100 text-blue-800">
          {featuredEquipment.length} Items Available
        </Badge>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {featuredEquipment.map((equipment) => (
          <div key={equipment.id} className="bg-white border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow">
            <div className="relative w-full aspect-[4/3] bg-gray-100 rounded overflow-hidden mb-3">
              <img src={equipment.image} alt={equipment.name} className="w-full h-full object-cover" />
              {equipment.emergency && (
                <Badge variant="destructive" className="absolute top-2 right-2 bg-red-600 text-white text-xs px-1 py-0.5">
                  !
                </Badge>
              )}
              {!equipment.available && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white text-xs font-medium">Out of Stock</span>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <h3 className="font-medium text-sm line-clamp-2 leading-tight min-h-[2.5rem]">{equipment.name}</h3>
              <div className="flex flex-col gap-2">
                <span className="text-blue-600 font-bold text-sm">${equipment.price}/day</span>
                <Button
                  size="sm"
                  onClick={() => onAddToCart({ id: equipment.id, name: equipment.name, price: equipment.price, image: equipment.image, emergency: equipment.emergency })}
                  disabled={!equipment.available}
                  className="w-full h-8 text-xs"
                  aria-label={`Add ${equipment.name} to cart`}
                >
                  {equipment.available ? 'Add' : 'N/A'}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Category Section Component
const CategorySection: React.FC<{
  title: string;
  category: string;
  onAddToCart: (item: Omit<Equipment, 'available' | 'category'>) => void;
}> = ({ title, category, onAddToCart }) => {
  const [showAll, setShowAll] = useState(false);
  const equipment = equipmentData.filter(item => item.category === category);
  const availableCount = equipment.filter(item => item.available).length;
  const displayedEquipment = showAll ? equipment : equipment.slice(0, 5);

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">{title}</h2>
        <Badge variant="secondary" className="bg-blue-100 text-blue-800">{availableCount} Available</Badge>
      </div>
      <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-thin">
        {displayedEquipment.map((item) => (
          <Card key={item.id} className="flex-shrink-0 w-64 overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative aspect-[4/3] bg-gray-100">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              {item.emergency && (
                <Badge variant="destructive" className="absolute top-2 left-2 bg-red-600 text-white">
                  <Clock className="w-3 h-3 mr-1" />
                  Emergency
                </Badge>
              )}
              {!item.available && (
                <Badge variant="secondary" className="absolute top-2 right-2 bg-gray-200 text-gray-600">
                  Out of Stock
                </Badge>
              )}
            </div>
            <CardContent className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-sm sm:text-base line-clamp-1">{item.name}</h3>
                <p className="text-gray-500 text-sm capitalize">{category}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lg font-bold text-blue-600">${item.price}/day</span>
                <Button
                  size="sm"
                  disabled={!item.available}
                  onClick={() => onAddToCart({ id: item.id, name: item.name, price: item.price, image: item.image, emergency: item.emergency })}
                  className="bg-blue-600 hover:bg-blue-700"
                  aria-label={`Add ${item.name} to cart`}
                >
                  <ShoppingCart className="w-4 h-4 mr-1" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {equipment.length > 5 && (
        <div className="flex justify-center">
          <Button variant="outline" onClick={() => setShowAll(!showAll)} className="flex items-center gap-2">
            {showAll ? 'Show Less' : 'More Equipment'}
            <ChevronRight className={`w-4 h-4 transition-transform ${showAll ? 'rotate-90' : ''}`} />
          </Button>
        </div>
      )}
    </section>
  );
};

// Cart Component
const Cart: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateItem: (id: string, quantity: number) => void;
  total: number;
}> = ({ isOpen, onClose, items, onUpdateItem, total }) => {
  const [paymentMethod, setPaymentMethod] = useState('');
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [paymentDetails, setPaymentDetails] = useState({
    upiId: '', cardNumber: '', expiryDate: '', cvv: '', cardName: '',
  });
  const { toast } = useToast();

  const emergencyItems = items.filter(item => item.emergency);
  const regularItems = items.filter(item => !item.emergency);
  const finalTotal = total + 15 + (emergencyItems.length > 0 ? 25 : 0);

  const handleCheckout = () => {
    if (!paymentMethod) {
      toast({ title: "Payment Method Required", description: "Please select a payment method.", variant: "destructive" });
      return;
    }
    setShowPaymentForm(true);
  };

  const handlePayment = () => {
    setShowPaymentForm(false);
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setPaymentMethod('');
      setPaymentDetails({ upiId: '', cardNumber: '', expiryDate: '', cvv: '', cardName: '' });
      onClose();
    }, 5000); // Increased delay for better UX
  };

  if (items.length === 0) {
    return (
      <Sheet open={isOpen} onOpenChange={onClose}>
        <SheetContent className="w-full sm:max-w-md">
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" />
              Your Cart
            </SheetTitle>
          </SheetHeader>
          <div className="flex-1 flex items-center justify-center h-64">
            <div className="text-center">
              <ShoppingCart className="h-12 w-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-500">Your cart is empty</p>
              <p className="text-sm text-gray-400 mt-2">Add medical equipment to get started</p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Your Cart ({items.length} {items.length === 1 ? 'item' : 'items'})
          </SheetTitle>
        </SheetHeader>
        <div className="flex-1 overflow-y-auto space-y-4 py-4">
          {emergencyItems.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Badge variant="destructive" className="bg-red-600 text-white">
                  <Clock className="w-3 h-3 mr-1" />
                  Emergency Items
                </Badge>
              </div>
              {emergencyItems.map((item) => (
                <div key={item.id} className="flex gap-3 p-3 border rounded-lg">
                  <div className="relative w-16 h-16 bg-gray-100 rounded overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    {item.emergency && (
                      <Badge variant="destructive" className="absolute -top-1 -right-1 h-4 w-4 rounded-full p-0 flex items-center justify-center text-[10px] bg-red-600">
                        !
                      </Badge>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-2">{item.name}</h4>
                    <p className="text-blue-600 font-semibold text-sm">${item.price}/day</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => onUpdateItem(item.id, item.quantity - 1)}
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => onUpdateItem(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 ml-auto text-red-600 hover:text-red-700"
                        onClick={() => onUpdateItem(item.id, 0)}
                        aria-label={`Remove ${item.name} from cart`}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
              {regularItems.length > 0 && <Separator />}
            </div>
          )}
          {regularItems.map((item) => (
            <div key={item.id} className="flex gap-3 p-3 border rounded-lg">
              <div className="relative w-16 h-16 bg-gray-100 rounded overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm line-clamp-2">{item.name}</h4>
                <p className="text-blue-600 font-semibold text-sm">${item.price}/day</p>
                <div className="flex items-center gap-2 mt-2">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => onUpdateItem(item.id, item.quantity - 1)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="text-sm font-medium w-8 text-center">{item.quantity}</span>
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => onUpdateItem(item.id, item.quantity + 1)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 ml-auto text-red-600 hover:text-red-700"
                    onClick={() => onUpdateItem(item.id, 0)}
                    aria-label={`Remove ${item.name} from cart`}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t pt-4 space-y-4">
          {showSuccess ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto" />
              <div>
                <h3 className="text-lg font-semibold text-green-600">Payment Successful!</h3>
                <p className="text-sm text-gray-500">Order total: ${finalTotal.toFixed(2)}</p>
                <p className="text-xs text-gray-400 mt-2">You will receive a confirmation email shortly.</p>
              </div>
            </div>
          ) : showPaymentForm ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Payment Details</h3>
                <Button variant="ghost" size="sm" onClick={() => setShowPaymentForm(false)} aria-label="Back to payment method selection">Back</Button>
              </div>
              {paymentMethod === 'upi' && (
                <div className="space-y-3">
                  <Label htmlFor="upi-id">UPI ID</Label>
                  <Input
                    id="upi-id"
                    placeholder="example@paytm"
                    value={paymentDetails.upiId}
                    onChange={(e) => setPaymentDetails(prev => ({ ...prev, upiId: e.target.value }))}
                    aria-label="UPI ID"
                  />
                </div>
              )}
              {paymentMethod === 'card' && (
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="card-name">Cardholder Name</Label>
                    <Input
                      id="card-name"
                      placeholder="John Doe"
                      value={paymentDetails.cardName}
                      onChange={(e) => setPaymentDetails(prev => ({ ...prev, cardName: e.target.value }))}
                      aria-label="Cardholder Name"
                    />
                  </div>
                  <div>
                    <Label htmlFor="card-number">Card Number</Label>
                    <Input
                      id="card-number"
                      placeholder="1234 5678 9012 3456"
                      value={paymentDetails.cardNumber}
                      onChange={(e) => setPaymentDetails(prev => ({ ...prev, cardNumber: e.target.value }))}
                      aria-label="Card Number"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        placeholder="MM/YY"
                        value={paymentDetails.expiryDate}
                        onChange={(e) => setPaymentDetails(prev => ({ ...prev, expiryDate: e.target.value }))}
                        aria-label="Expiry Date"
                      />
                    </div>
                    <div>
                      <Label htmlFor="cvv">CVV</Label>
                      <Input
                        id="cvv"
                        placeholder="123"
                        value={paymentDetails.cvv}
                        onChange={(e) => setPaymentDetails(prev => ({ ...prev, cvv: e.target.value }))}
                        aria-label="CVV"
                      />
                    </div>
                  </div>
                </div>
              )}
              {paymentMethod === 'netbanking' && (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500">You will be redirected to your bank's website</p>
                </div>
              )}
              {paymentMethod === 'cod' && (
                <div className="text-center py-4">
                  <p className="text-sm text-gray-500">Pay when your order is delivered</p>
                </div>
              )}
              <div className="bg-gray-100 p-3 rounded-lg">
                <div className="flex justify-between text-sm font-semibold">
                  <span>Total Amount</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
              <Button onClick={handlePayment} className="w-full" size="lg" aria-label="Complete Payment">
                Complete Payment
              </Button>
            </div>
          ) : (
            <>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Delivery Fee</span>
                  <span>$15.00</span>
                </div>
                {emergencyItems.length > 0 && (
                  <div className="flex justify-between text-sm text-yellow-600">
                    <span>Emergency Delivery</span>
                    <span>$25.00</span>
                  </div>
                )}
                <Separator />
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span>${finalTotal.toFixed(2)}</span>
                </div>
              </div>
              <div className="space-y-3">
                <Label className="text-sm font-semibold">Select Payment Method</Label>
                <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="upi" id="upi" />
                    <Label htmlFor="upi" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Smartphone className="w-4 h-4" />
                        <span>UPI (PhonePe, Google Pay, UPI ID)</span>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="netbanking" id="netbanking" />
                    <Label htmlFor="netbanking" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <Building2 className="w-4 h-4" />
                        <span>Net Banking</span>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="card" id="card" />
                    <Label htmlFor="card" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span>Credit/Debit Card</span>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-gray-50">
                    <RadioGroupItem value="cod" id="cod" />
                    <Label htmlFor="cod" className="flex-1 cursor-pointer">
                      <div className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4" />
                        <span>Cash on Delivery</span>
                      </div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>
              <Button
                onClick={handleCheckout}
                className="w-full bg-blue-600 hover:bg-blue-700"
                size="lg"
                aria-label="Proceed to Checkout"
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Proceed to Checkout
              </Button>
              {emergencyItems.length > 0 && (
                <p className="text-xs text-center text-yellow-600">Emergency items will be delivered within 2 hours</p>
              )}
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

// Map Modal Component
const MapModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onLocationSelect: (location: string) => void;
}> = ({ isOpen, onClose, onLocationSelect }) => {
  const [manualAddress, setManualAddress] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const { toast } = useToast();
  const dialogRef = useRef<HTMLDivElement>(null);

  // Focus management for accessibility
  useEffect(() => {
    if (isOpen && dialogRef.current) {
      dialogRef.current.focus();
    }
  }, [isOpen]);

  const handleCurrentLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          const locationString = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          setSelectedLocation(locationString);
          toast({ title: "Location Found", description: "Current location detected successfully" });
        },
        () => toast({ title: "Location Error", description: "Unable to get your current location", variant: "destructive" })
      );
    } else {
      toast({ title: "Geolocation Not Supported", description: "Your browser doesn't support geolocation", variant: "destructive" });
    }
  };

  const handleManualLocation = () => {
    if (manualAddress.trim()) {
      setSelectedLocation(manualAddress.trim());
      toast({ title: "Location Set", description: `Location set to: ${manualAddress.trim()}` });
    }
  };

  const handleConfirmLocation = () => {
    if (selectedLocation) {
      onLocationSelect(selectedLocation);
      onClose();
      toast({ title: "Location Confirmed", description: "Delivery location has been updated" });
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full h-[80vh] flex flex-col" ref={dialogRef} tabIndex={-1}>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Select Delivery Location
          </DialogTitle>
        </DialogHeader>
        <div className="flex-1 flex flex-col gap-4">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Crosshair className="h-4 w-4 text-blue-600" />
                  <h3 className="font-medium text-sm">Auto Location</h3>
                </div>
                <Button
                  onClick={handleCurrentLocation}
                  variant="outline"
                  className="w-full justify-start h-12"
                  aria-label="Use current location"
                >
                  <Navigation className="h-4 w-4 mr-2" />
                  Use Current Location
                </Button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <h3 className="font-medium text-sm">Manual Entry</h3>
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter address manually..."
                    value={manualAddress}
                    onChange={(e) => setManualAddress(e.target.value)}
                    className="flex-1"
                    onKeyPress={(e) => e.key === 'Enter' && handleManualLocation()}
                    aria-label="Enter address manually"
                  />
                  <Button onClick={handleManualLocation} variant="outline" size="icon" aria-label="Search address">
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h3 className="font-medium text-sm flex items-center gap-2">
                <Map className="h-4 w-4 text-blue-600" />
                Quick Locations
              </h3>
              <div className="flex flex-wrap gap-2">
                {['Home', 'Work', 'Hospital', 'Clinic'].map((preset) => (
                  <Badge
                    key={preset}
                    variant="secondary"
                    className="cursor-pointer hover:bg-blue-600 hover:text-white transition-colors"
                    onClick={() => {
                      setManualAddress(preset);
                      setSelectedLocation(preset);
                      toast({ title: "Location Set", description: `Location set to: ${preset}` });
                    }}
                    role="button"
                    aria-label={`Select ${preset} location`}
                  >
                    {preset}
                  </Badge>
                ))}
              </div>
            </div>
            {selectedLocation && (
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-blue-600">Selected Location:</p>
                    <p className="text-sm text-gray-500 mt-1">{selectedLocation}</p>
                  </div>
                  <Badge variant="secondary" className="bg-blue-100 text-blue-800">✓ Selected</Badge>
                </div>
              </div>
            )}
          </div>
          <div className="flex-1 bg-gray-100 rounded-lg overflow-hidden relative">
            {/* Placeholder for Mapbox integration */}
            <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <MapPin className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500">Interactive map will appear here</p>
                <p className="text-sm text-gray-400 mt-1">Connect your Mapbox token to enable map features</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-3 pt-4 border-t">
          <Button variant="outline" onClick={onClose} className="flex-1" aria-label="Cancel location selection">Cancel</Button>
          <Button
            onClick={handleConfirmLocation}
            disabled={!selectedLocation}
            className="flex-1 bg-blue-600 hover:bg-blue-700"
            aria-label="Confirm location"
          >
            Confirm Location
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// Search Results Component
const SearchResults: React.FC<{
  searchQuery: string;
  onAddToCart: (item: Omit<Equipment, 'available' | 'category'>) => void;
}> = ({ searchQuery, onAddToCart }) => {
  const filteredEquipment = equipmentData.filter(equipment =>
    equipment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    equipment.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!searchQuery.trim()) return null;

  if (filteredEquipment.length === 0) {
    return (
      <div className="container mx-auto px-4 py-6">
        <div className="text-center py-8">
          <p className="text-gray-500">No equipment found for "{searchQuery}"</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Search Results for "{searchQuery}"</h2>
        <p className="text-gray-500">Found {filteredEquipment.length} equipment{filteredEquipment.length !== 1 ? 's' : ''}</p>
      </div>
      <div className="space-y-4">
        {filteredEquipment.map((equipment) => (
          <div key={equipment.id} className="bg-white border border-gray-200 rounded-lg p-4 flex gap-4 hover:shadow-md transition-shadow">
            <div className="relative w-24 h-24 bg-gray-100 rounded overflow-hidden flex-shrink-0">
              <img src={equipment.image} alt={equipment.name} className="w-full h-full object-cover" />
              {equipment.emergency && (
                <Badge variant="destructive" className="absolute top-1 right-1 bg-red-600 text-white text-xs">Emergency</Badge>
              )}
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-semibold text-lg">{equipment.name}</h3>
                  <Badge variant="outline" className="text-xs">{equipment.category}</Badge>
                </div>
                <div className="text-right">
                  <span className="text-blue-600 font-bold text-lg">${equipment.price}/day</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-sm ${equipment.available ? 'text-green-600' : 'text-red-600'}`}>
                  {equipment.available ? 'Available' : 'Out of Stock'}
                </span>
                <Button
                  onClick={() => onAddToCart({ id: equipment.id, name: equipment.name, price: equipment.price, image: equipment.image, emergency: equipment.emergency })}
                  disabled={!equipment.available}
                  className="px-6 bg-blue-600 hover:bg-blue-700"
                  aria-label={`Add ${equipment.name} to cart`}
                >
                  {equipment.available ? 'Add to Cart' : 'Not Available'}
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Equipment Guide Component
const EquipmentGuide: React.FC = () => {
  const navigate = useNavigate();
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const equipmentList: EquipmentItem[] = [
    {
      name: 'Digital Blood Pressure Monitor',
      purpose: 'To accurately measure and monitor systolic/diastolic blood pressure and pulse rate for cardiovascular assessment.',
      category: 'monitoring',
      urgency: 'routine',
      steps: [
        'Position the cuff snugly around the bare upper arm (2-3 cm above elbow)',
        'Sit upright with back supported, feet flat, and remain still',
        'Press the start button and avoid movement during measurement',
        'Wait for automatic inflation/deflation cycle completion (typically 30-60 seconds)',
        'Record the displayed readings and note time of measurement'
      ]
    },
    {
      name: 'Oxygen Concentrator',
      purpose: 'To deliver purified medical-grade oxygen to patients with hypoxemia or respiratory conditions.',
      category: 'respiratory',
      urgency: 'critical',
      steps: [
        'Place the unit on a stable surface with 6-inch clearance on all sides',
        'Connect the oxygen tubing to outlet port and nasal cannula/mask',
        'Power on the device and set prescribed flow rate (1-5 L/min typically)',
        'Verify oxygen flow by feeling air movement at cannula prongs',
        'Use continuously as directed by physician, monitoring for skin irritation'
      ]
    },
    {
      name: 'Manual Wheelchair',
      purpose: 'To provide independent mobility for individuals with walking impairments or recovery needs.',
      category: 'mobility',
      urgency: 'routine',
      steps: [
        'Engage both wheel locks before transferring into the chair',
        'Position feet on footrests and sit back completely in the seat',
        'Release wheel locks and grasp push rims at 10-2 o\'clock positions',
        'Push forward simultaneously with both hands to propel chair',
        'For turns, push one wheel while holding the other stationary'
      ]
    },
  ];

  const toggleExpand = (itemName: string) => {
    setExpandedItem(expandedItem === itemName ? null : itemName);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'monitoring': return <Stethoscope className="h-4 w-4" />;
      case 'mobility': return <ArrowLeft className="h-4 w-4 rotate-90" />;
      case 'respiratory': return <Clock className="h-4 w-4" />;
      default: return <CheckCircle className="h-4 w-4" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'emergency': return 'bg-red-100 text-red-800 border-red-200';
      case 'critical': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-green-100 text-green-800 border-green-200';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'monitoring': return 'bg-blue-50 border-blue-200 hover:bg-blue-100';
      case 'mobility': return 'bg-purple-50 border-purple-200 hover:bg-purple-100';
      case 'respiratory': return 'bg-teal-50 border-teal-200 hover:bg-teal-100';
      default: return 'bg-gray-50 border-gray-200 hover:bg-gray-100';
    }
  };

  return (
    <section className="space-y-4">
      <div className="relative p-8 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-xl rounded-xl overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-300 ease-in-out group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 -translate-y-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full transform -translate-x-12 translate-y-12"></div>
        <h3 className="relative text-2xl font-bold mb-3 text-white group-hover:text-blue-100 transition-colors duration-300">
          Know about Equipment and Its Usage
        </h3>
        <p className="relative text-white/90 mb-6 leading-relaxed group-hover:text-white transition-colors duration-300">
          Reliable Medical Equipment, When You Need It Most, Why Buy Just Rent to Home
        </p>
        <Button
          className="relative w-full py-3 px-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/30 border border-white/30 hover:border-white/50 transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 ease-in-out shadow-lg hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-white/30"
          onClick={() => navigate('/equipment-about')}
          aria-label="View equipment details"
        >
          <span className="flex items-center justify-center gap-2">
            View Details
            <ChevronRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" />
          </span>
        </Button>
      </div>
      <div className="p-4 space-y-4 bg-white shadow-xl rounded-lg">
        <h2 className="text-lg font-bold text-gray-900">Medical Equipment Guide</h2>
        <p className="text-sm text-gray-600">Step-by-step instructions</p>
        {equipmentList.map((item) => (
          <div
            key={item.name}
            className={`rounded-lg shadow-sm overflow-hidden border transition-all duration-300 ${getCategoryColor(item.category)} ${
              expandedItem === item.name ? 'ring-2 ring-blue-400 ring-opacity-30' : ''
            }`}
          >
            <button
              className="w-full p-4 flex justify-between items-center text-left transition-colors duration-200"
              onClick={() => toggleExpand(item.name)}
              aria-expanded={expandedItem === item.name}
              aria-controls={`guide-${item.name}`}
              role="button"
            >
              <div className="flex-1 pr-3">
                <div className="flex items-center gap-2 mb-1">
                  {getCategoryIcon(item.category)}
                  <h2 className="text-base font-semibold text-gray-800">{item.name}</h2>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getUrgencyColor(item.urgency)}`}>{item.urgency}</span>
                  <span className="px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600">{item.category}</span>
                </div>
              </div>
              <div className={`transition-transform duration-300 ${expandedItem === item.name ? 'rotate-180' : ''}`}>
                <ChevronDown className="h-5 w-5 text-gray-500" />
              </div>
            </button>
            <div
              id={`guide-${item.name}`}
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                expandedItem === item.name ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="px-4 pb-4 border-t border-gray-100">
                <div className="bg-gray-50 rounded-lg p-3 mb-3 mt-3">
                  <p className="text-sm text-gray-700 leading-relaxed">
                    <span className="font-semibold text-gray-900">Purpose:</span> {item.purpose}
                  </p>
                </div>
                <h3 className="font-semibold mb-3 text-gray-900 text-sm flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  Usage Process:
                </h3>
                <div className="space-y-2">
                  {item.steps.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-start gap-3 p-3 rounded-lg bg-white border border-gray-100">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold text-xs">
                        {stepIndex + 1}
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed flex-1">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// Main Page Component
const MedicalEquipmentRentalPage: React.FC = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMapOpen, setIsMapOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState('');

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id);
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateCartItem = (id: string, quantity: number) => {
    if (quantity === 0) {
      setCartItems(prev => prev.filter(item => item.id !== id));
    } else {
      setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity } : item));
    }
  };

  const cartTotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const cartItemCount = cartItems.reduce((count, item) => count + item.quantity, 0);

return (
  <div className="min-h-screen bg-gray-50 flex flex-col">
    <Navbar />

    <SearchHeader
      searchQuery={searchQuery}
      onSearchChange={setSearchQuery}
      selectedLocation={selectedLocation}
      onMapOpen={() => setIsMapOpen(true)}
      cartItemCount={cartItemCount}
      onCartOpen={() => setIsCartOpen(true)}
    />

    <main className="container mx-auto px-4 py-6 space-y-8 flex-1">
      <ServiceBanner />
      {searchQuery.trim() ? (
        <SearchResults searchQuery={searchQuery} onAddToCart={addToCart} />
      ) : (
        <>
          <EquipmentCarousel onAddToCart={addToCart} />
          <CategorySection title="Hospital Beds" category="beds" onAddToCart={addToCart} />
          <CategorySection title="Oxygen Equipment" category="oxygen" onAddToCart={addToCart} />
          <CategorySection title="Mobility Equipment" category="mobility" onAddToCart={addToCart} />
          <CategorySection title="Monitoring Devices" category="monitoring" onAddToCart={addToCart} />
          <CategorySection title="Respiratory Equipment" category="respiratory" onAddToCart={addToCart} />
          <EquipmentGuide />
        </>
      )}
    </main>

    {/* Cart + Map Modals */}
    <Cart
      isOpen={isCartOpen}
      onClose={() => setIsCartOpen(false)}
      items={cartItems}
      onUpdateItem={updateCartItem}
      total={cartTotal}
    />
    <MapModal
      isOpen={isMapOpen}
      onClose={() => setIsMapOpen(false)}
      onLocationSelect={setSelectedLocation}
    />

    {/* Footer with spacing */}
    <Footer/>
  </div>
);
};

export default MedicalEquipmentRentalPage;