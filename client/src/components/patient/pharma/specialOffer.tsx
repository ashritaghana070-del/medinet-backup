
import React from 'react';
import { Card, CardContent } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { Badge } from '../../../ui/badge';
import { 
  Gift, 
  Clock, 
  Percent, 
  Star, 
  ArrowRight, 
  Zap,
  ShoppingBag,
  Timer
} from 'lucide-react';

const SpecialOffers = () => {
  const offers = [
    {
      id: 1,
      title: 'Buy 2 Get 1 Free',
      subtitle: 'On all vitamins & supplements',
      description: 'Stock up on your daily nutrition essentials with our best BOGO offer',
      discount: 'Up to 33% OFF',
      validUntil: '2 days left',
      bgGradient: 'from-green-500 to-emerald-600',
      icon: Gift,
      buttonText: 'Shop Vitamins',
      featured: true
    },
    {
      id: 2,
      title: 'Flash Sale',
      subtitle: 'Pain relief medications',
      description: 'Limited time offer on top-rated pain management solutions',
      discount: '40% OFF',
      validUntil: '6 hours left',
      bgGradient: 'from-red-500 to-pink-600',
      icon: Zap,
      buttonText: 'Shop Now',
      featured: false
    },
    {
      id: 3,
      title: 'First Order Bonus',
      subtitle: 'New customer special',
      description: 'Get extra savings on your first purchase plus free shipping',
      discount: '25% OFF',
      validUntil: 'Limited time',
      bgGradient: 'from-blue-500 to-purple-600',
      icon: Star,
      buttonText: 'Claim Offer',
      featured: false
    },
    {
      id: 4,
      title: 'Bundle & Save',
      subtitle: 'Diabetes care package',
      description: 'Complete diabetes management kit with monitoring supplies',
      discount: 'Save $50',
      validUntil: '1 week left',
      bgGradient: 'from-orange-500 to-amber-600',
      icon: ShoppingBag,
      buttonText: 'View Bundle',
      featured: false
    }
  ];

  const weeklyDeals = [
    { category: 'Skin Care', discount: '30%', products: '50+ items' },
    { category: 'Baby Products', discount: '25%', products: '30+ items' },
    { category: 'First Aid', discount: '20%', products: '40+ items' },
    { category: 'Personal Hygiene', discount: '35%', products: '60+ items' }
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50/30 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-purple-200/20 to-transparent rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200/20 to-transparent rounded-full filter blur-3xl"></div>

      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center bg-gradient-to-r from-red-50 to-orange-50 rounded-full px-6 py-3 mb-6">
            <Percent className="h-5 w-5 text-red-600 mr-2" />
            <span className="text-red-600 font-semibold">Limited Time Offers</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Special <span className="bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">Offers</span>
          </h2>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don't miss out on these incredible deals and save big on your healthcare essentials
          </p>
        </div>

        {/* Main Offers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {offers.map((offer, index) => (
            <Card
              key={offer.id}
              className={`group overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 ${
                offer.featured ? 'lg:col-span-2' : ''
              }`}
            >
              <div className={`bg-gradient-to-br ${offer.bgGradient} p-8 text-white relative overflow-hidden`}>
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 right-4 w-32 h-32 border border-white/20 rounded-full"></div>
                  <div className="absolute bottom-4 left-4 w-24 h-24 border border-white/20 rounded-full"></div>
                </div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="space-y-4">
                      {/* Badge */}
                      <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2">
                        <offer.icon className="h-5 w-5 mr-2" />
                        <span className="font-semibold text-sm">{offer.subtitle}</span>
                      </div>

                      {/* Title and Description */}
                      <div>
                        <h3 className="text-3xl font-bold mb-3">{offer.title}</h3>
                        <p className="text-lg opacity-90 leading-relaxed max-w-md">
                          {offer.description}
                        </p>
                      </div>

                      {/* Discount */}
                      <div className="flex items-center space-x-4">
                        <Badge className="bg-white text-gray-900 font-bold text-lg px-4 py-2">
                          {offer.discount}
                        </Badge>
                        <div className="flex items-center space-x-2 text-sm opacity-90">
                          <Timer className="h-4 w-4" />
                          <span>{offer.validUntil}</span>
                        </div>
                      </div>
                    </div>

                    {/* Icon */}
                    <div className="bg-white/20 rounded-2xl p-4 backdrop-blur-sm">
                      <offer.icon className="h-12 w-12" />
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Button
                    className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-8 py-3 rounded-xl transition-all duration-300 group-hover:scale-105 shadow-lg"
                  >
                    {offer.buttonText}
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Weekly Deals Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-4">
              Weekly <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">Category Deals</span>
            </h3>
            <p className="text-gray-600">Rotating discounts on different product categories</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {weeklyDeals.map((deal, index) => (
              <Card
                key={index}
                className="group bg-white hover:bg-gradient-to-br hover:from-gray-50 hover:to-blue-50 border border-gray-200 hover:border-blue-300 transition-all duration-300 cursor-pointer"
              >
                <CardContent className="p-6 text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
                    <Percent className="h-8 w-8 text-white" />
                  </div>
                  
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{deal.category}</h4>
                    <p className="text-sm text-gray-600 mb-2">{deal.products}</p>
                    <Badge className="bg-green-100 text-green-700 font-semibold">
                      {deal.discount} OFF
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Flash Sale Countdown */}
        <Card className="bg-gradient-to-r from-red-600 to-orange-600 text-white border-0 shadow-2xl">
          <CardContent className="p-8 text-center">
            <div className="flex items-center justify-center mb-6">
              <Zap className="h-8 w-8 mr-3 animate-pulse" />
              <h3 className="text-3xl font-bold">Flash Sale Ending Soon!</h3>
            </div>
            
            <p className="text-xl mb-8 opacity-90">
              Last chance to save up to 50% on selected medicines
            </p>

            <div className="flex justify-center space-x-8 mb-8">
              {[
                { label: 'Hours', value: '08' },
                { label: 'Minutes', value: '42' },
                { label: 'Seconds', value: '15' }
              ].map((time, index) => (
                <div key={index} className="text-center">
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 min-w-[80px]">
                    <div className="text-3xl font-bold">{time.value}</div>
                  </div>
                  <div className="text-sm mt-2 opacity-80">{time.label}</div>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="bg-white text-red-600 hover:bg-gray-100 font-bold px-12 py-4 text-lg rounded-xl shadow-xl"
            >
              Shop Flash Sale
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default SpecialOffers;
