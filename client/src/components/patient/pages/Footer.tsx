
import React, { useState, useEffect } from "react";

// Custom SVG Icons
const Heart = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 20 20">
    <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
  </svg>
);

const Mail = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const Phone = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
  </svg>
);

const MapPin = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
);

const Youtube = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
);

const Twitter = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
  </svg>
);

const Facebook = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const Instagram = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12.017 0C8.396 0 7.989.013 7.041.048 6.094.084 5.52.204 5.036.388a6.658 6.658 0 0 0-2.592 1.567A6.658 6.658 0 0 0 .388 4.547c-.184.484-.304 1.058-.34 2.005C.013 7.5 0 7.907 0 11.528v.944C0 16.093.013 16.5.048 17.447c.036.947.156 1.521.34 2.005a6.658 6.658 0 0 0 1.567 2.592A6.658 6.658 0 0 0 4.547 23.612c.484.184 1.058.304 2.005.34.947.035 1.354.048 4.975.048h.944c3.621 0 4.028-.013 4.976-.048.947-.036 1.521-.156 2.005-.34a6.658 6.658 0 0 0 2.592-1.567 6.658 6.658 0 0 0 1.567-2.592c.184-.484.304-1.058.34-2.005.035-.947.048-1.354.048-4.975v-.944c0-3.621-.013-4.028-.048-4.976-.036-.947-.156-1.521-.34-2.005A6.658 6.658 0 0 0 21.465 1.955 6.658 6.658 0 0 0 18.873.388C18.389.204 17.815.084 16.868.048 15.921.013 15.514 0 11.893 0h.124zm-.081 2.2c.33 0 .69.002 1.081.011 3.426 0 3.834.013 4.19.048.675.031 1.040.144 1.285.239.323.125.554.275.796.517.242.242.392.473.517.796.095.245.208.61.239 1.285.035.356.048.764.048 4.19 0 3.426-.013 3.834-.048 4.19-.031.675-.144 1.040-.239 1.285a2.134 2.134 0 0 1-.517.796 2.134 2.134 0 0 1-.796.517c-.245.095-.61.208-1.285.239-.356.035-.764.048-4.19.048-3.426 0-3.834-.013-4.19-.048-.675-.031-1.040-.144-1.285-.239a2.134 2.134 0 0 1-.796-.517 2.134 2.134 0 0 1-.517-.796c-.095-.245-.208-.61-.239-1.285-.035-.356-.048-.764-.048-4.19 0-3.426.013-3.834.048-4.19.031-.675.144-1.040.239-1.285.125-.323.275-.554.517-.796a2.134 2.134 0 0 1 .796-.517c.245-.095.61-.208 1.285-.239.356-.035.764-.048 4.19-.048z"/>
    <circle cx="12.017" cy="12.017" r="3.708"/>
    <circle cx="18.408" cy="5.592" r="1.065"/>
  </svg>
);

const Linkedin = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

const Send = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
  </svg>
);

const Download = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
  </svg>
);

const ArrowUp = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 11l5-5m0 0l5 5m-5-5v12" />
  </svg>
);

const Sparkles = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
  </svg>
);

const Zap = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

function MedinetIcon() {
  return (
    <div className="relative group">
      <svg
        className="h-16 w-16 transition-all duration-500 hover:scale-110 hover:rotate-3 cursor-pointer"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="50%" stopColor="#06d6a0" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <filter id="glow">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#3b82f6" />
            <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#22c55e" />
          </filter>
          <radialGradient id="pulseGradient">
            <stop offset="0%" stopColor="rgba(59, 130, 246, 0.6)" />
            <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
          </radialGradient>
        </defs>

        <circle
          cx="50"
          cy="50"
          r="45"
          fill="url(#pulseGradient)"
          className="animate-ping"
          style={{ animationDuration: '3s' }}
        />

        <path
          d="M50 90C20 65 5 45 20 25C30 10 50 15 50 30C50 15 70 10 80 25C95 45 80 65 50 90Z"
          fill="url(#heartGradient)"
          filter="url(#glow)"
          className="transition-all duration-700 group-hover:brightness-125 group-hover:drop-shadow-2xl animate-pulse"
          style={{ animationDuration: '2s' }}
        />

        <path
          d="M20 50 H35 L40 40 L50 60 L60 35 L65 45 H80"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="pulse-line"
        />

        <circle cx="35" cy="50" r="2" fill="white" className="animate-pulse" style={{ animationDelay: '0.5s' }} />
        <circle cx="65" cy="45" r="2" fill="white" className="animate-pulse" style={{ animationDelay: '1s' }} />
        <circle cx="80" cy="45" r="3" fill="white" className="animate-pulse" style={{ animationDelay: '1.5s' }} />
      </svg>
      
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full animate-bounce opacity-70"
            style={{
              left: `${20 + i * 30}%`,
              top: `${30 + i * 20}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: '2s'
            }}
          />
        ))}
      </div>
    </div>
  );
}

function NewsletterForm() {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = () => {
    if (email.trim()) {
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 3000);
      setEmail('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="relative">
      <div className="flex group">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={handleKeyPress}
          className="flex-1 px-4 py-2 text-sm bg-white/10 backdrop-blur-sm border border-white/20 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 placeholder-white/60 text-white"
        />
        <button
          onClick={handleSubmit}
          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-r-lg hover:from-blue-600 hover:to-green-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 group-hover:shadow-lg"
        >
          <Send className="h-4 w-4" />
        </button>
      </div>
      
      {isSubmitted && (
        <div className="absolute top-full left-0 right-0 mt-2 p-2 bg-green-500/90 backdrop-blur-sm text-white text-xs rounded animate-slide-down">
          ✓ Subscribed successfully!
        </div>
      )}
    </div>
  );
}

function AnimatedSocialIcon({ Icon, delay = 0 }) {
  return (
    <div
      className="group relative"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-green-500 rounded-full opacity-0 group-hover:opacity-100 blur-sm transition-all duration-300 animate-pulse" />
      <div className="relative p-2 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 transition-all duration-300 transform hover:scale-110 hover:rotate-12 cursor-pointer backdrop-blur-sm">
        <Icon className="h-5 w-5 text-white/80 group-hover:text-white transition-colors duration-300" />
      </div>
    </div>
  );
}

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 p-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 z-50 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
      }`}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}

const Footer = () => {
  const [hoveredSection, setHoveredSection] = useState(null);

  const socialIcons = [Facebook, Twitter, Instagram, Linkedin, Youtube];

  const services = [
    { label: "AI Chatbot Support", href: "/services#chatbot" },
    { label: "Symptom Checker", href: "/services#symptom-checker" },
    { label: "Mental Health Services", href: "/services/mental-health" },
    { label: "Emergency Services", href: "/emergency" },
    { label: "Report Management", href: "/report-management" },
    { label: "Insurance Claims", href: "/resources/insurance#claims" },
  ];

  const quickLinks = [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Find Doctors", href: "/services/doctor-finder" },
    { label: "Hospitals & Clinics", href: "/healthcare/hospitals" },
    { label: "Blog", href: "/resources/blogs" },
    { label: "FAQs", href: "/faq" },
    { label: "How-to-Use", href: "/how-to-use" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-and-conditions" },
  ];

  return (
    <>
      <footer className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-green-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-purple-500 rounded-full blur-2xl animate-bounce" style={{ animationDelay: '2s' }} />
        </div>

        {/* Floating grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-12 gap-4 h-full">
            {[...Array(48)].map((_, i) => (
              <div
                key={i}
                className="border border-white/10 animate-pulse"
                style={{ animationDelay: `${i * 100}ms`, animationDuration: '3s' }}
              />
            ))}
          </div>
        </div>

        <div className="relative container mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand Section */}
            <div 
              className="space-y-6 group"
              onMouseEnter={() => setHoveredSection('brand')}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <div className="flex items-center group-hover:scale-105 transition-transform duration-300">
                <MedinetIcon/>
                <span className="ml-3 flex items-center">
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-green-400 to-blue-500 bg-clip-text text-transparent animate-gradient">
                    MediNet
                  </span>
                  <span className="text-5xl font-extrabold leading-none -ml-1 bg-gradient-to-r from-green-400 via-teal-400 to-blue-400 text-transparent bg-clip-text drop-shadow-lg animate-pulse">
                    +
                  </span>
                </span>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed group-hover:text-white transition-colors duration-300">
                AI-driven solutions for patients, providers, and hospitals,
                transforming healthcare with cutting-edge technology.
              </p>

              <div className="flex space-x-3">
                {socialIcons.map((Icon, index) => (
                  <AnimatedSocialIcon 
                    key={index} 
                    Icon={Icon} 
                    delay={index * 100} 
                  />
                ))}
              </div>

              {hoveredSection === 'brand' && (
                <div className="absolute -top-2 -right-2 pointer-events-none">
                  <Sparkles className="h-4 w-4 text-yellow-400 animate-spin" />
                </div>
              )}
            </div>

            {/* Services Section */}
            <div 
              className="group"
              onMouseEnter={() => setHoveredSection('services')}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center group-hover:text-blue-400 transition-colors duration-300">
                <Zap className="h-5 w-5 mr-2 group-hover:animate-pulse" />
                Services
              </h3>
              <ul className="space-y-3 text-sm">
                {services.map((item, index) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300 flex items-center group"
                    >
                      <span className="w-1 h-1 bg-blue-400 rounded-full mr-3 group-hover:w-2 group-hover:h-2 transition-all duration-300" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div 
              className="group"
              onMouseEnter={() => setHoveredSection('links')}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center group-hover:text-green-400 transition-colors duration-300">
                <Heart className="h-5 w-5 mr-2 group-hover:animate-pulse" />
                Quick Links
              </h3>
              <ul className="space-y-3 text-sm">
                {quickLinks.map((item, index) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="text-gray-300 hover:text-white hover:pl-2 transition-all duration-300 flex items-center group"
                    >
                      <span className="w-1 h-1 bg-green-400 rounded-full mr-3 group-hover:w-2 group-hover:h-2 transition-all duration-300" />
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Us & Newsletter */}
            <div 
              className="space-y-6 group"
              onMouseEnter={() => setHoveredSection('contact')}
              onMouseLeave={() => setHoveredSection(null)}
            >
              <h3 className="text-xl font-bold text-white mb-6 flex items-center group-hover:text-purple-400 transition-colors duration-300">
                <Mail className="h-5 w-5 mr-2 group-hover:animate-bounce" />
                Contact Us
              </h3>
              
              <address className="not-italic space-y-4 text-sm">
                <p className="flex items-start group hover:text-white transition-colors duration-300">
                  <MapPin className="h-4 w-4 mr-3 mt-0.5 shrink-0 text-blue-400 group-hover:animate-pulse" />
                  <span className="text-gray-300 group-hover:text-white">
                    123 Health St, Wellness City, CA 90210
                  </span>
                </p>
                <p className="flex items-center group hover:text-white transition-colors duration-300">
                  <Mail className="h-4 w-4 mr-3 shrink-0 text-green-400 group-hover:animate-pulse" />
                  <a
                    href="mailto:info@medinet.com"
                    className="text-gray-300 group-hover:text-white transition-colors duration-300"
                  >
                    info@medinet.com
                  </a>
                </p>
                <p className="flex items-center group hover:text-white transition-colors duration-300">
                  <Phone className="h-4 w-4 mr-3 shrink-0 text-purple-400 group-hover:animate-pulse" />
                  <a
                    href="tel:+11234567890"
                    className="text-gray-300 group-hover:text-white transition-colors duration-300"
                  >
                    +1 (123) 456-7890
                  </a>
                </p>
              </address>

              <div className="mt-8 pt-6 border-t border-white/20">
                <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                  <Sparkles className="h-4 w-4 mr-2 animate-pulse" />
                  Stay in the loop!
                </h4>
                <NewsletterForm />
              </div>
            </div>
          </div>

          {/* Enhanced Features Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-t border-white/10 pt-8 mt-8">
            <div className="flex flex-col items-center space-y-3">
              <Download className="h-8 w-8 text-blue-400 animate-bounce" />
              <p className="text-lg font-semibold text-white">Secure Data Transfer</p>
              <p className="text-sm text-gray-300">Ensuring your health data is always protected.</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <Zap className="h-8 w-8 text-green-400 animate-pulse" />
              <p className="text-lg font-semibold text-white">Real-time Updates</p>
              <p className="text-sm text-gray-300">Stay informed with instant notifications.</p>
            </div>
            <div className="flex flex-col items-center space-y-3">
              <Heart className="h-8 w-8 text-red-400 animate-ping" />
              <p className="text-lg font-semibold text-white">Personalized Care</p>
              <p className="text-sm text-gray-300">Tailored health solutions just for you.</p>
            </div>
          </div>

          {/* Copyright and Credits */}
          <div className="border-t border-white/10 pt-8 mt-12 text-center text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} MediNet. All rights reserved.</p>
            <p className="mt-2">
              Designed with <Heart className="h-3 w-3 inline-block text-red-500" /> by Your Company Name
            </p>
          </div>
        </div>
      </footer>
      <ScrollToTop />
    </>
  );
};

export default Footer;


