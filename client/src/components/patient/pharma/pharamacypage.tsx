import React, { useState } from 'react';
import Header from '../pharma/header';
import HeroSection from '../pharma/heroSection';
import FeaturesBar from '../pharma/featuresBar';
import ShopByCategory from '../pharma/shopbyCategory';
import FilterSort from '../pharma/filterSort';
import ProductGrid from '../pharma/productGrid';
import SpecialOffers from '../pharma/specialOffer';
import PrescriptionUpload from '../pharma/prescriptionUpload';
import WhyChooseUs from '../pharma/whychooseus';
import CartDrawer from './cartDrawer';
import DeliveryForm from './delivery';
import { useCartStore } from './cartStore';
import Footer from './Footer';
import ChatbotComponent from '../../patient/chatbot/ChatbotComponent';
import VoiceAssistant from '../chatbot/VoiceAssistant';


const Pharmacy = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showDelivery, setShowDelivery] = useState(false);
  const { items, getTotalPrice, clearCart } = useCartStore();

  // Handler for checkout
  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowDelivery(true);
  };

  // Handler for delivery success
  const handleDeliverySuccess = () => {
    setShowDelivery(false);
    clearCart();
    // Optionally show a success message or redirect
  };

  // Handler for canceling delivery
  const handleDeliveryCancel = () => {
    setShowDelivery(false);
    setIsCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <ChatbotComponent />
      <VoiceAssistant />
      <Header onCartCheckout={() => setIsCartOpen(true)} />
      <HeroSection />
      <FeaturesBar />
      <ShopByCategory />
      <FilterSort />
      <ProductGrid />
      <SpecialOffers />
      <PrescriptionUpload />
      <WhyChooseUs />
      <Footer />
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onCheckout={handleCheckout}
      />
      {showDelivery && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
         <DeliveryForm
  onSuccess={handleDeliverySuccess}
  onCancel={handleDeliveryCancel}
/>
        </div>
      )}
    
    </div>
  );
};

export default Pharmacy;