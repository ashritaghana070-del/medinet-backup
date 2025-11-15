import { useState, useEffect } from 'react';
import { Layout } from '../pages/Layout';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Award, 
  Users, 
  Shield,
  Calendar,
  ArrowRight,
  CheckCircle,
  Play,
  Heart,
  TrendingUp,
  ArrowLeft,
  ArrowRight as RightIcon
} from 'lucide-react';

const SurgeryPage = () => {
  const [selectedCity, setSelectedCity] = useState('Bangalore');
  const [selectedAilment, setSelectedAilment] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState('ailments');
  const [activeFAQ, setActiveFAQ] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [showVideoModal, setShowVideoModal] = useState(false);

  const cities = [
    { name: 'Bangalore', icon: '🌆', hospitals: 12, specialists: 45 },
    { name: 'Delhi', icon: '🏛️', hospitals: 15, specialists: 52 },
    { name: 'Mumbai', icon: '🌉', hospitals: 14, specialists: 48 },
    { name: 'Hyderabad', icon: '🕌', hospitals: 10, specialists: 38 },
    { name: 'Chennai', icon: '🏖️', hospitals: 11, specialists: 42 },
    { name: 'Kolkata', icon: '🌉', hospitals: 9, specialists: 35 }
  ];

  const ailments = [
    { 
      name: 'Piles', 
      icon: '🩹', 
      recovery: '2-3 days', 
      cost: '₹25,000+',
      description: 'Minimally invasive treatment for hemorrhoids',
      popularity: 95,
      technology: 'Laser'
    },
    { 
      name: 'Hernia Treatment', 
      icon: '🦵', 
      recovery: '1-2 weeks', 
      cost: '₹35,000+',
      description: 'Advanced laparoscopic hernia repair',
      popularity: 88,
      technology: 'Laparoscopic'
    },
    { 
      name: 'Kidney Stone', 
      icon: '💎', 
      recovery: '3-5 days', 
      cost: '₹45,000+',
      description: 'Laser lithotripsy for stone removal',
      popularity: 92,
      technology: 'Laser'
    },
    { 
      name: 'Cataract', 
      icon: '👁️', 
      recovery: '1 day', 
      cost: '₹20,000+',
      description: 'Phacoemulsification cataract surgery',
      popularity: 98,
      technology: 'Microsurgery'
    },
    { 
      name: 'Circumcision', 
      icon: '👶', 
      recovery: '1 week', 
      cost: '₹15,000+',
      description: 'Painless laser circumcision procedure',
      popularity: 85,
      technology: 'Laser'
    },
    { 
      name: 'Lasik', 
      icon: '👓', 
      recovery: '1 day', 
      cost: '₹30,000+',
      description: 'Advanced LASIK vision correction',
      popularity: 96,
      technology: 'Laser'
    }
  ];

  const surgicalProcedures = [
    { 
      name: 'Laparoscopic', 
      description: 'Minimally invasive surgery with tiny incisions', 
      icon: '🔍',
      benefits: ['Faster recovery', 'Less pain', 'Minimal scarring'],
      successRate: 98
    },
    { 
      name: 'Robotic', 
      description: 'Precision robotic-assisted surgery', 
      icon: '🤖',
      benefits: ['Enhanced precision', '3D visualization', 'Better outcomes'],
      successRate: 99
    },
    { 
      name: 'Laser', 
      description: 'Advanced laser treatments', 
      icon: '💫',
      benefits: ['Bloodless surgery', 'Quick procedure', 'High precision'],
      successRate: 97
    },
    { 
      name: 'Microsurgery', 
      description: 'High-precision microscopic surgery', 
      icon: '🔬',
      benefits: ['Magnified view', 'Delicate procedures', 'Enhanced accuracy'],
      successRate: 96
    },
    { 
      name: 'Endoscopic', 
      description: 'Internal examination and treatment', 
      icon: '📹',
      benefits: ['No external cuts', 'Direct visualization', 'Quick recovery'],
      successRate: 95
    }
  ];

  const testimonials = [
    {
      name: 'Rahul Sharma',
      city: 'Delhi',
      text: 'The hernia surgery was painless and recovery was quicker than I expected. Highly recommended!',
      rating: 5,
      procedure: 'Hernia Treatment',
      image: '👨‍💼',
      date: '2 weeks ago'
    },
    {
      name: 'Priya Patel',
      city: 'Mumbai',
      text: 'Excellent care from the team. My cataract surgery went smoothly and vision is perfect now.',
      rating: 5,
      procedure: 'Cataract Surgery',
      image: '👩‍💼',
      date: '1 month ago'
    },
    {
      name: 'Arjun Reddy',
      city: 'Hyderabad',
      text: 'Professional and compassionate staff. My piles treatment was handled with great expertise.',
      rating: 4,
      procedure: 'Piles Treatment',
      image: '👨‍🔬',
      date: '3 weeks ago'
    },
    {
      name: 'Sneha Verma',
      city: 'Bangalore',
      text: 'LASIK surgery changed my life! The procedure was quick and the results are amazing.',
      rating: 5,
      procedure: 'LASIK Surgery',
      image: '👩‍🎓',
      date: '2 months ago'
    }
  ];

  const features = [
    {
      icon: Award,
      title: 'Board-Certified Surgeons',
      description: '15+ years of specialized surgical experience',
      stats: '100+ Surgeons'
    },
    {
      icon: Shield,
      title: '95% Success Rate',
      description: 'Proven track record of successful outcomes',
      stats: '10,000+ Surgeries'
    },
    {
      icon: Clock,
      title: 'Quick Recovery',
      description: 'Minimally invasive techniques for faster healing',
      stats: '2-3 Days Average'
    },
    {
      icon: Users,
      title: '24/7 Support',
      description: 'Round-the-clock patient care and assistance',
      stats: 'Always Available'
    }
  ];

  const faqs = [
    {
      question: "How do I know if I need surgery?",
      answer: "Our specialists will evaluate your condition through comprehensive consultation and diagnostic tests. We consider both surgical and non-surgical options, recommending the approach that offers the best outcome for your specific condition."
    },
    {
      question: "What is the recovery time after surgery?",
      answer: "Recovery varies by procedure. Most minimally invasive surgeries have 1-3 day recovery periods, while complex procedures may require 1-2 weeks. We provide personalized recovery plans and continuous support throughout your healing process."
    },
    {
      question: "Are the surgeries covered by insurance?",
      answer: "Most procedures are insurance-covered. Our dedicated team assists with insurance verification, pre-authorization, and handles all paperwork to ensure smooth processing and maximum coverage for your treatment."
    },
    {
      question: "What safety measures are in place?",
      answer: "We follow international safety protocols with advanced sterilization, experienced anesthesiologists, and state-of-the-art monitoring equipment. Our facilities are accredited and maintain the highest standards of patient safety."
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ selectedCity, selectedAilment, name, phone });
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSelectedAilment('');
      setName('');
      setPhone('');
    }, 3000);
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} 
      />
    ));
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {/* Enhanced Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white py-24 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="absolute top-0 left-0 w-72 h-72 bg-blue-600 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-20"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-600 rounded-full translate-x-1/3 translate-y-1/3 opacity-20"></div>
          
          <div className="container mx-auto px-4 text-center relative z-10">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-6xl font-bold mb-6 leading-tight"
            >
              Advanced Surgical Care with 
              <span className="block bg-gradient-to-r from-blue-300 to-cyan-300 bg-clip-text text-transparent">
                95% Success Rate
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-8"
            >
              Trusted by over 10,000 patients across India with minimally invasive techniques and rapid recovery
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
            >
              <button 
                onClick={() => document.getElementById('consultation-form').scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-white text-blue-600 rounded-xl font-semibold hover:bg-blue-50 transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
              >
                Book Free Consultation <ArrowRight className="w-5 h-5" />
              </button>
              
              <button 
                onClick={() => setShowVideoModal(true)}
                className="px-8 py-4 bg-white bg-opacity-10 backdrop-blur-sm text-white rounded-xl font-semibold hover:bg-opacity-20 transition-all flex items-center gap-2"
              >
                <Play className="w-5 h-5" /> Watch Patient Stories
              </button>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap justify-center gap-6"
            >
              {features.map((feature, index) => (
                <div key={index} className="bg-white bg-opacity-10 px-6 py-4 rounded-2xl backdrop-blur-sm border border-white border-opacity-20">
                  <div className="flex items-center gap-3">
                    <feature.icon className="w-6 h-6 text-blue-300" />
                    <span className="font-semibold text-white">{feature.stats}</span>
                    <span className="text-blue-200">{feature.title}</span>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Enhanced Stats Section */}
        <div className="container mx-auto px-4 py-16 -mt-8 relative z-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { number: '10,000+', label: 'Successful Surgeries', icon: Users, color: 'blue' },
              { number: '50+', label: 'Surgical Procedures', icon: Award, color: 'green' },
              { number: '95%', label: 'Success Rate', icon: TrendingUp, color: 'purple' },
              { number: '24/7', label: 'Patient Support', icon: Clock, color: 'orange' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border border-gray-100"
              >
                <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center mb-4`}>
                  <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Enhanced Treatments Section */}
        <div className="container mx-auto px-4 py-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Surgical Excellence</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Pioneering minimally invasive techniques for faster recovery and better outcomes
            </p>
          </motion.div>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-12">
            <div className="inline-flex rounded-2xl bg-white p-2 shadow-lg border border-gray-200">
              <button
                onClick={() => setActiveTab('ailments')}
                className={`px-8 py-4 rounded-xl font-semibold transition-all flex items-center gap-3 ${
                  activeTab === 'ailments' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <Heart className="w-5 h-5" />
                Common Ailments
              </button>
              <button
                onClick={() => setActiveTab('procedures')}
                className={`px-8 py-4 rounded-xl font-semibold transition-all flex items-center gap-3 ${
                  activeTab === 'procedures' 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-gray-700 hover:text-blue-600'
                }`}
              >
                <Award className="w-5 h-5" />
                Advanced Procedures
              </button>
            </div>
          </div>

          {/* Treatments Grid */}
          <AnimatePresence mode="wait">
            {activeTab === 'ailments' ? (
              <motion.div
                key="ailments"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {ailments.map((ailment, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer group border-2 ${
                      selectedAilment === ailment.name ? 'border-blue-500' : 'border-transparent hover:border-blue-200'
                    }`}
                    onClick={() => setSelectedAilment(ailment.name)}
                  >
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-4xl">{ailment.icon}</div>
                        <div className="flex items-center gap-1 bg-green-50 px-3 py-1 rounded-full">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          <span className="text-sm font-semibold text-green-600">{ailment.popularity}%</span>
                        </div>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {ailment.name}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 text-sm">{ailment.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Recovery</span>
                          <span className="font-semibold text-gray-700">{ailment.recovery}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Cost</span>
                          <span className="font-semibold text-green-600">{ailment.cost}</span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-500">Technology</span>
                          <span className="font-semibold text-blue-600">{ailment.technology}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="procedures"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                {surgicalProcedures.map((procedure, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all group"
                  >
                    <div className="p-6">
                      <div className="text-4xl mb-4">{procedure.icon}</div>
                      
                      <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {procedure.name}
                      </h3>
                      
                      <p className="text-gray-600 mb-4">{procedure.description}</p>
                      
                      <div className="space-y-2 mb-4">
                        {procedure.benefits.map((benefit, idx) => (
                          <div key={idx} className="flex items-center gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-gray-700">{benefit}</span>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                        <span className="text-sm text-gray-500">Success Rate</span>
                        <span className="font-bold text-green-600">{procedure.successRate}%</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Enhanced Consultation Form Section */}
        <div id="consultation-form" className="bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              {/* Left Content */}
              <div className="lg:w-2/5">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="sticky top-8"
                >
                  <h2 className="text-4xl font-bold text-gray-900 mb-6">Begin Your Journey to Better Health</h2>
                  <p className="text-lg text-gray-600 mb-8">
                    Schedule a consultation with our surgical experts and take the first step towards a healthier tomorrow.
                  </p>
                  
                  {/* Contact Info */}
                  <div className="space-y-6">
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                      <div className="flex items-center mb-4">
                        <div className="bg-blue-100 p-3 rounded-xl mr-4">
                          <Phone className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">Call us directly</h3>
                          <p className="text-blue-600 font-bold text-lg">+91 98765 43210</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center">
                        <div className="bg-blue-100 p-3 rounded-xl mr-4">
                          <Mail className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">Email us</h3>
                          <p className="text-blue-600 font-bold">care@surgicalsolutions.com</p>
                        </div>
                      </div>
                    </div>
                    
                    {/* Cities Grid */}
                    <div className="bg-white p-6 rounded-2xl shadow-lg">
                      <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-blue-600" />
                        Our Locations
                      </h3>
                      <div className="grid grid-cols-2 gap-3">
                        {cities.map((city, index) => (
                          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-2">
                              <span className="text-lg">{city.icon}</span>
                              <span className="font-medium text-gray-700">{city.name}</span>
                            </div>
                            <div className="text-right">
                              <div className="text-xs text-gray-500">{city.hospitals} hospitals</div>
                              <div className="text-xs text-gray-500">{city.specialists} specialists</div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Right Form */}
              <div className="lg:w-3/5">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-3xl shadow-2xl p-8"
                >
                  {isSubmitted ? (
                    <div className="text-center py-12">
                      <div className="inline-flex items-center justify-center bg-green-100 rounded-full p-6 mb-6">
                        <CheckCircle className="h-16 w-16 text-green-600" />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-4">Appointment Confirmed!</h3>
                      <p className="text-gray-600 mb-6 text-lg">
                        Our medical coordinator will contact you within 2 hours to confirm your consultation details.
                      </p>
                      <div className="bg-blue-50 p-4 rounded-xl">
                        <p className="text-sm text-gray-600">
                          For immediate assistance, call us at{' '}
                          <span className="text-blue-600 font-bold">+91 98765 43210</span>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="text-center mb-8">
                        <h3 className="text-3xl font-bold text-gray-900 mb-2">Book Your Consultation</h3>
                        <p className="text-gray-600">Fill in your details for a free surgical consultation</p>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="city" className="block text-sm font-semibold text-gray-700 mb-2">
                            Select City*
                          </label>
                          <select
                            id="city"
                            value={selectedCity}
                            onChange={(e) => setSelectedCity(e.target.value)}
                            className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                            required
                          >
                            {cities.map((city) => (
                              <option key={city.name} value={city.name}>{city.icon} {city.name}</option>
                            ))}
                          </select>
                        </div>
                        
                        <div>
                          <label htmlFor="ailment" className="block text-sm font-semibold text-gray-700 mb-2">
                            Select Ailment/Procedure*
                          </label>
                          <select
                            id="ailment"
                            value={selectedAilment}
                            onChange={(e) => setSelectedAilment(e.target.value)}
                            className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white"
                            required
                          >
                            <option value="">Choose a condition</option>
                            {ailments.map((ailment) => (
                              <option key={ailment.name} value={ailment.name}>{ailment.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                            Full Name*
                          </label>
                          <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                            required
                          />
                        </div>
                        
                        <div>
                          <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                            Mobile Number*
                          </label>
                          <input
                            type="tel"
                            id="phone"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="Your 10-digit mobile number"
                            className="w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                            required
                          />
                        </div>
                      </div>
                      
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-800 transition-all font-semibold text-lg shadow-lg hover:shadow-xl flex items-center justify-center gap-3"
                      >
                        <Calendar className="w-5 h-5" />
                        Book Free Consultation
                      </button>
                      
                      <p className="text-xs text-gray-500 text-center">
                        By submitting, you agree to our{' '}
                        <a href="#" className="text-blue-600 hover:underline font-medium">Terms & Conditions</a> and{' '}
                        <a href="#" className="text-blue-600 hover:underline font-medium">Privacy Policy</a>
                      </p>
                    </form>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        {/* Enhanced Testimonials Section */}
        <div className="container mx-auto px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Patient Success Stories</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Real stories from patients who transformed their lives through our surgical care
            </p>
          </motion.div>

          <div className="relative max-w-4xl mx-auto">
            <div className="bg-white rounded-3xl shadow-xl p-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-center"
                >
                  <div className="text-6xl mb-6">{testimonials[currentTestimonial].image}</div>
                  <div className="flex justify-center mb-4">
                    {renderStars(testimonials[currentTestimonial].rating)}
                  </div>
                  <blockquote className="text-xl text-gray-700 mb-6 leading-relaxed">
                    "{testimonials[currentTestimonial].text}"
                  </blockquote>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">{testimonials[currentTestimonial].name}</h4>
                    <p className="text-gray-600">{testimonials[currentTestimonial].city} • {testimonials[currentTestimonial].procedure}</p>
                    <p className="text-sm text-gray-500 mt-1">{testimonials[currentTestimonial].date}</p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            
            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all"
            >
              <RightIcon className="w-5 h-5 text-gray-600" />
            </button>
            
            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentTestimonial ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Enhanced FAQ Section */}
        <div className="bg-gray-50 py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Get answers to common questions about our surgical procedures and care
              </p>
            </motion.div>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
                >
                  <button
                    onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}
                    className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                  >
                    <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                    <div className={`transform transition-transform ${activeFAQ === index ? 'rotate-180' : ''}`}>
                      <RightIcon className="w-5 h-5 text-gray-500" />
                    </div>
                  </button>
                  
                  <AnimatePresence>
                    {activeFAQ === index && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-6 pb-6"
                      >
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Video Modal */}
        <AnimatePresence>
          {showVideoModal && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
              onClick={() => setShowVideoModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-white rounded-2xl p-8 max-w-2xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-gray-900">Patient Success Stories</h3>
                  <button
                    onClick={() => setShowVideoModal(false)}
                    className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  >
                    <span className="text-2xl">×</span>
                  </button>
                </div>
                <div className="aspect-video bg-gray-200 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <Play className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">Patient testimonial videos coming soon</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
};

export default SurgeryPage;