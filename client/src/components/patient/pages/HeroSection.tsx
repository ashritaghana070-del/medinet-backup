
import React from 'react';
import { Button } from '../../../ui/button';

const HeroSection: React.FC = () => {
  return (
    <section className="min-h-screen pt-24 pb-12 flex flex-col justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-wellify-50 to-blue-50 -z-10"></div>
      
      {/* Animated shapes */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-wellify-400/10 rounded-full filter blur-3xl animate-float -z-10"></div>
      <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-accent-400/10 rounded-full filter blur-3xl animate-float animation-delay-2000 -z-10"></div>
      
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center">
          {/* Content */}
          <div className="md:w-1/2 md:pr-8 mb-12 md:mb-0 animate-entrance">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight mb-6">
              <span className="bg-gradient-to-r from-wellify-700 to-accent-600 bg-clip-text text-transparent">
                AI-Powered Healthcare
              </span>
              <br />
              <span>For Everyone</span>
            </h1>
            <p className="text-xl text-gray-700 mb-8 max-w-2xl">
              Wellify combines cutting-edge AI technology with compassionate care to provide accessible, 
              personalized healthcare services for all your needs.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="btn-primary text-lg">Get Started</Button>
              <Button variant="outline" className="text-lg border-wellify-600 text-wellify-700 hover:bg-wellify-50">Learn More</Button>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="md:w-1/2 relative animate-entrance" style={{ animationDelay: '200ms' }}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-wellify-500/30 to-accent-500/30 rounded-3xl transform rotate-3 scale-105"></div>
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2970&q=80"
                alt="Digital healthcare illustration"
                className="rounded-3xl shadow-xl relative z-10 object-cover w-full h-full"
              />
            </div>
            
            {/* Feature badges */}
            <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-lg p-4 animate-float">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-accent-100 flex items-center justify-center">
                  <span className="text-accent-600 font-bold">24/7</span>
                </div>
                <span className="font-medium text-gray-800">Always Available</span>
              </div>
            </div>
            
            <div className="absolute -top-5 -right-5 bg-white rounded-xl shadow-lg p-4 animate-float" style={{ animationDelay: '2s' }}>
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-wellify-100 flex items-center justify-center">
                  <span className="text-wellify-600 font-bold">AI</span>
                </div>
                <span className="font-medium text-gray-800">Smart Diagnostics</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
