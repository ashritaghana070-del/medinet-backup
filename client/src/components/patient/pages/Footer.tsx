import { useState, useEffect } from 'react';
import { 
  Heart, Mail, Phone, MapPin, Send, ArrowUp, 
  Activity, Shield, Clock, Zap, Star, Users,
  Facebook, Twitter, Instagram, Linkedin, Youtube
} from 'lucide-react';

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

  return (
    <div className="relative">
      <div className="flex group">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
          className="flex-1 px-4 py-3 text-sm bg-white/10 backdrop-blur-sm border border-white/20 rounded-l-xl focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all placeholder-white/60 text-white"
        />
        <button
          onClick={handleSubmit}
          className="px-5 py-3 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-r-xl hover:from-blue-600 hover:to-green-600 transition-all transform hover:scale-105"
        >
          <Send className="h-5 w-5" />
        </button>
      </div>
      
      {isSubmitted && (
        <div className="absolute top-full left-0 right-0 mt-2 p-3 bg-green-500 text-white text-sm rounded-lg shadow-lg animate-bounce">
          ✓ Successfully subscribed!
        </div>
      )}
    </div>
  );
}

function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-8 right-8 p-4 bg-gradient-to-r from-blue-500 to-green-500 text-white rounded-full shadow-2xl hover:shadow-blue-500/50 transition-all transform hover:scale-110 hover:rotate-12 z-50 ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'
      }`}
    >
      <ArrowUp className="h-6 w-6" />
    </button>
  );
}

const Footer = () => {
  const [hoveredIcon, setHoveredIcon] = useState(null);

  const socialLinks = [
    { Icon: Facebook, href: "#", color: "hover:bg-blue-600", name: "Facebook" },
    { Icon: Twitter, href: "#", color: "hover:bg-sky-500", name: "Twitter" },
    { Icon: Instagram, href: "#", color: "hover:bg-pink-600", name: "Instagram" },
    { Icon: Linkedin, href: "#", color: "hover:bg-blue-700", name: "LinkedIn" },
    { Icon: Youtube, href: "#", color: "hover:bg-red-600", name: "YouTube" }
  ];

  const services = [
    "AI Chatbot Support",
    "Symptom Checker",
    "Mental Health Services",
    "Emergency Services",
    "Report Management",
    "Insurance Claims"
  ];

  const quickLinks = [
    "About Us",
    "Contact Us",
    "Find Doctors",
    "Hospitals & Clinics",
    "Blog",
    "FAQs",
    "How to Use",
    "Privacy Policy",
    "Terms & Conditions"
  ];

  const features = [
    { 
      icon: Shield, 
      title: "Secure & Private", 
      desc: "Your health data is always protected",
      color: "text-blue-400"
    },
    { 
      icon: Clock, 
      title: "24/7 Available", 
      desc: "Healthcare support anytime, anywhere",
      color: "text-green-400"
    },
    { 
      icon: Heart, 
      title: "Personalized Care", 
      desc: "Tailored solutions just for you",
      color: "text-pink-400"
    }
  ];

  return (
    <>
      <footer className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-green-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 left-1/2 w-48 h-48 bg-purple-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand Section */}
            <div className="space-y-6">
              <div className="group">
                <h2 className="text-4xl font-bold flex items-center">
                  <span className="bg-gradient-to-r from-blue-400 via-green-400 to-blue-500 bg-clip-text text-transparent hover:scale-110 transition-transform inline-block">
                    MediNet
                  </span>
                  <span className="text-5xl ml-1 text-green-400 animate-pulse">+</span>
                </h2>
                <div className="h-1 w-20 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mt-2 group-hover:w-32 transition-all"></div>
              </div>

              <p className="text-gray-300 leading-relaxed">
                AI-driven healthcare solutions transforming patient care with cutting-edge technology and compassionate service.
              </p>

              {/* Social Icons */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    onMouseEnter={() => setHoveredIcon(index)}
                    onMouseLeave={() => setHoveredIcon(null)}
                    className={`p-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 hover:border-white/40 transition-all transform hover:scale-110 hover:-translate-y-1 ${social.color}`}
                    title={social.name}
                  >
                    <social.Icon className={`h-5 w-5 ${hoveredIcon === index ? 'animate-bounce' : ''}`} />
                  </a>
                ))}
              </div>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Activity className="h-5 w-5 mr-2 text-blue-400 animate-pulse" />
                Our Services
              </h3>
              <ul className="space-y-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white hover:translate-x-2 transition-all flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-400 rounded-full mr-3 group-hover:w-2 group-hover:h-2 transition-all"></span>
                      {service}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Zap className="h-5 w-5 mr-2 text-green-400 animate-pulse" />
                Quick Links
              </h3>
              <ul className="space-y-3">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href="#"
                      className="text-gray-300 hover:text-white hover:translate-x-2 transition-all flex items-center group"
                    >
                      <span className="w-1.5 h-1.5 bg-green-400 rounded-full mr-3 group-hover:w-2 group-hover:h-2 transition-all"></span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Newsletter */}
            <div className="space-y-6">
              <h3 className="text-xl font-bold mb-6 flex items-center">
                <Mail className="h-5 w-5 mr-2 text-purple-400 animate-pulse" />
                Get in Touch
              </h3>
              
              <div className="space-y-4">
                <a href="mailto:info@medinet.com" className="flex items-center group hover:translate-x-2 transition-all">
                  <div className="p-2 bg-white/10 rounded-lg mr-3 group-hover:bg-white/20 transition-all">
                    <Mail className="h-4 w-4 text-blue-400" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white text-sm">info@medinet.com</span>
                </a>

                <a href="tel:+11234567890" className="flex items-center group hover:translate-x-2 transition-all">
                  <div className="p-2 bg-white/10 rounded-lg mr-3 group-hover:bg-white/20 transition-all">
                    <Phone className="h-4 w-4 text-green-400" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white text-sm">+1 (123) 456-7890</span>
                </a>

                <div className="flex items-start group hover:translate-x-2 transition-all">
                  <div className="p-2 bg-white/10 rounded-lg mr-3 group-hover:bg-white/20 transition-all">
                    <MapPin className="h-4 w-4 text-purple-400" />
                  </div>
                  <span className="text-gray-300 group-hover:text-white text-sm">123 Health St, Wellness City, CA 90210</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/20">
                <h4 className="text-lg font-semibold mb-3 flex items-center">
                  <Star className="h-4 w-4 mr-2 text-yellow-400 animate-spin" style={{ animationDuration: '3s' }} />
                  Newsletter
                </h4>
                <p className="text-sm text-gray-300 mb-4">Stay updated with health tips & news!</p>
                <NewsletterForm />
              </div>
            </div>
          </div>

          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-12 border-y border-white/10">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center space-y-3 p-6 rounded-2xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all transform hover:scale-105 hover:-translate-y-2"
              >
                <div className={`p-4 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 ${
                  index === 0 ? 'animate-bounce' : index === 1 ? 'animate-pulse' : 'animate-ping'
                }`} style={{ animationDuration: '2s' }}>
                  <feature.icon className={`h-8 w-8 ${feature.color}`} />
                </div>
                <h4 className="text-lg font-bold text-white">{feature.title}</h4>
                <p className="text-sm text-gray-300">{feature.desc}</p>
              </div>
            ))}
          </div>

          {/* Bottom Bar */}
          <div className="pt-8 text-center">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-gray-400">
                © {new Date().getFullYear()} MediNet+. All rights reserved.
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>Made with</span>
                <Heart className="h-4 w-4 text-red-500 animate-pulse" />
                <span>for better healthcare</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
      
      <ScrollToTop />
    </>
  );
};

export default Footer;