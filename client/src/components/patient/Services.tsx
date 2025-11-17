import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import SearchSection from "./search-system/SearchSection";
import Specialties from "../../components/patient/pharmacy/specalist-department/DD-Specialties.tsx";
import {
  Search,
  Clock,
  Calendar,
  MapPin,
  User,
  Heart,
  Shield,
  Hospital,
  Home,
  Zap,
  CheckCircle,
  ArrowRight,
  Phone,
  List,
  MessageSquare,
  Activity,
  Star,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";


const HealthCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [questionType, setQuestionType] = useState("information");

  const categories = [
    {
      title: "Children's Health",
      description: "Specialized pediatric care for your little ones",
      image:
        "https://images.unsplash.com/photo-1516627145497-ae6968895b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80",
      link: "/children-health",
      gradient: "from-blue-500/80 to-purple-600/80",
    },
    {
      title: "Women's Health",
      description: "Comprehensive care tailored for women",
      image:
        "https://emi.parkview.com/media/Image/Dashboard_835_womens_heart_health_3_23.jpg",
      link: "/women-health",
      gradient: "from-pink-500/80 to-rose-600/80",
    },
    {
      title: "Men's Health",
      description: "Advanced solutions for men's wellness",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsvheSX7X_qYQjvWpCdAJBZWgpRFBIKL9zwA&s",
      link: "/men-health",
      gradient: "from-cyan-500/80 to-blue-700/80",
    },
    {
      title: "Senior's Health",
      description: "Caring support for our elderly community",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_Sog-GLsCfFbF-6FY5aowTc9H3leN_jYn_A&s",
      link: "/senior-health",
      gradient: "from-amber-500/80 to-orange-600/80",
    },
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % categories.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, categories.length]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % categories.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + categories.length) % categories.length
    );
    setIsAutoPlaying(false);
  };

  return (
    <Layout>
      <div className="flex flex-col relative min-h-screen font-sans">
        {/* Search Section */}
        <section>
          <SearchSection />
        </section>

        {/* Modern Healthcare Hero Section */}
        <section className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-indigo-200/30 blur-[100px] animate-float-slow"></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-teal-200/30 blur-[120px] animate-float-medium"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-indigo-100/20 blur-[150px] animate-float-fast"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 max-w-2xl">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm border border-indigo-100 text-indigo-700 mb-6">
                  <span className="relative flex h-2.5 w-2.5 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-600"></span>
                  </span>
                  <span className="text-sm font-medium tracking-wide">
                    24/7 Available Services
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-gray-900 leading-tight">
                  Personalized{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-500 to-teal-500 animate-text-shimmer">
                    Healthcare
                  </span>{" "}
                  Solutions
                </h1>

                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  MediNet+ delivers AI-enhanced healthcare services with
                  intelligent management tools for faster, more personalized
                  care. Our next-generation platform connects you to top medical
                  professionals — anytime, anywhere.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    to="/appointment-booking"
                    className="group relative inline-flex"
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-teal-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse-slow"></div>
                    <Button className="relative bg-gradient-to-r from-indigo-600 to-teal-500 text-white hover:from-indigo-700 hover:to-teal-600 shadow-lg transform transition-all duration-300 group-hover:-translate-y-0.5">
                      <Calendar className="mr-2 h-5 w-5" />
                      Book Instant Appointment
                    </Button>
                  </Link>

                  <Link to="/emergency" className="inline-flex">
                    <Button
                      variant="outline"
                      className="relative border-gray-300 bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white hover:border-indigo-300 hover:text-indigo-700 group transition-all duration-300 shadow-sm"
                    >
                      <div className="absolute inset-0 rounded-md bg-red-500 opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
                      <span className="relative flex items-center gap-2">
                        <span className="relative z-10">
                          Emergency Services
                        </span>
                        <svg
                          className="w-4 h-4 relative z-10"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </span>
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative lg:pl-10">
                <div className="relative aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 rounded-2xl border-8 border-white/90 shadow-inner"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-teal-400/10 mix-blend-overlay"></div>

                  <div className="absolute inset-0 overflow-hidden rounded-xl">
                    <img
                      src="https://www.cambiahealth.com/sites/default/files/2022-01/techblog-healthcare-woman-whitebackground-1.png"
                      alt="Healthcare professionals discussing patient care"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animation keyframes */}
          <style>{`
            @keyframes float-slow {
              0%, 100% { transform: translateY(0) translateX(0); }
              50% { transform: translateY(-20px) translateX(10px); }
            }
            @keyframes float-medium {
              0%, 100% { transform: translateY(0) translateX(0); }
              50% { transform: translateY(15px) translateX(-15px); }
            }
            @keyframes float-fast {
              0%, 100% { transform: translateY(0) translateX(0); }
              50% { transform: translateY(-10px) translateX(20px); }
            }
            @keyframes text-shimmer {
              0% { background-position: 0% 50%; }
              50% { background-position: 100% 50%; }
              100% { background-position: 0% 50%; }
            }
            @keyframes pulse-slow {
              0%, 100% { opacity: 0.7; }
              50% { opacity: 0.9; }
            }
            .animate-float-slow { animation: float-slow 15s ease-in-out infinite; }
            .animate-float-medium { animation: float-medium 12s ease-in-out infinite; }
            .animate-float-fast { animation: float-fast 10s ease-in-out infinite; }
            .animate-text-shimmer { 
              background-size: 200% auto;
              animation: text-shimmer 8s ease infinite; 
            }
            .animate-pulse-slow { animation: pulse-slow 4s ease infinite; }
          `}</style>
        </section>

        {/* Health Priorities Section */}
        <section className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-100 relative overflow-hidden py-16">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-100/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-indigo-100/50 to-transparent"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Your Health Priorities
              </h2>
              <p className="text-xl text-gray-600">
                Choose the healthcare services that match your current needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Preventive Care",
                  description:
                    "Regular check-ups and screenings to maintain your health",
                  link: "/Preventive-care-learn-more",
                  bgColor: "bg-blue-50",
                  iconColor: "text-orange-700",
                  borderColor: "border-blue-200",
                },
                {
                  icon: Shield,
                  title: "Chronic Disease Management",
                  description: "Ongoing care for long-term health conditions",
                  link: "/Chronic-desease-learn-more",
                  bgColor: "bg-green-50",
                  iconColor: "text-orange-700",
                  borderColor: "border-green-200",
                },
                {
                  icon: User,
                  title: "Specialized Treatment",
                  description: "Expert care for specific medical conditions",
                  link: "/Specilazied-learn-more",
                  bgColor: "bg-purple-50",
                  iconColor: "text-orange-700",
                  borderColor: "border-purple-200",
                },
                {
                  icon: Clock,
                  title: "Urgent Care",
                  description:
                    "Prompt medical attention for non-emergency situations",
                  link: "/Care-Urgent-learn-more",
                  bgColor: "bg-orange-50",
                  iconColor: "text-orange-700",
                  borderColor: "border-orange-200",
                },
              ].map((item, idx) => (
                <Link to={item.link} key={idx} className="no-underline group">
                  <Card
                    className={`hover:shadow-xl transition-all h-full ${
                      item.bgColor
                    } border ${item.borderColor} hover:border-${
                      item.iconColor.split("-")[1]
                    }-300`}
                  >
                    <CardContent className="p-8 flex flex-col items-center text-center">
                      <div
                        className={`h-16 w-16 rounded-full ${item.bgColor} border ${item.borderColor} flex items-center justify-center mb-6 group-hover:bg-white transition-colors`}
                      >
                        <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                      </div>
                      <h3 className="font-bold text-xl mb-3 text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-lg">
                        {item.description}
                      </p>
                      <Button
                        variant="link"
                        className={`mt-6 ${item.iconColor} hover:${item.iconColor}/80`}
                      >
                        Learn more <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Specialists Section */}
        <section>
          <Specialties />
        </section>

        {/* Patient Categories */}
        <section className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-16">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Personalized Care for Every Age
              </h2>
              <p className="text-lg text-gray-600">
                Find treatments tailored to your specific needs
              </p>
            </div>

            {/* Carousel Container */}
            <div className="relative max-w-6xl mx-auto">
              {/* Main Carousel */}
              <div className="relative h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                {categories.map((category, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                      idx === currentSlide
                        ? "opacity-100 translate-x-0 z-10"
                        : idx < currentSlide
                        ? "opacity-0 -translate-x-full z-0"
                        : "opacity-0 translate-x-full z-0"
                    }`}
                  >
                    {/* Background Image */}
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-full object-cover"
                    />

                    {/* Gradient Overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${category.gradient}`}
                    />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-center items-center text-white p-8">
                      <div className="text-center max-w-2xl transform transition-all duration-700 delay-300">
                        <h3 className="text-5xl font-bold mb-4">
                          {category.title}
                        </h3>
                        <p className="text-xl mb-8">{category.description}</p>
                        <button
                          onClick={() => (window.location.href = category.link)}
                          className="bg-white text-gray-900 px-8 py-3 rounded-full font-semibold text-lg hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-lg"
                        >
                          Learn More
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 backdrop-blur-sm p-3 rounded-full hover:bg-white/50 transition-all group"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              </button>

              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/30 backdrop-blur-sm p-3 rounded-full hover:bg-white/50 transition-all group"
                aria-label="Next slide"
              >
                <ChevronRight className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              </button>

              {/* Dot Indicators */}
              <div className="flex justify-center gap-3 mt-8">
                {categories.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    className={`transition-all duration-300 rounded-full ${
                      idx === currentSlide
                        ? "w-12 h-3 bg-blue-600"
                        : "w-3 h-3 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              {/* Thumbnail Preview */}
              <div className="grid grid-cols-4 gap-4 mt-8">
                {categories.map((category, idx) => (
                  <button
                    key={idx}
                    onClick={() => goToSlide(idx)}
                    className={`relative rounded-lg overflow-hidden transition-all duration-300 ${
                      idx === currentSlide
                        ? "ring-4 ring-blue-600 scale-105"
                        : "opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-24 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-2">
                      <span className="text-white text-sm font-semibold truncate">
                        {category.title}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Mental Health Services */}
        <section className="py-24 bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200">
          <div className="container mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Image Section */}
              <div className="order-2 lg:order-1 relative group">
                <div className="absolute -inset-2 bg-blue-300 opacity-40 blur-2xl rounded-3xl group-hover:opacity-60 transition" />
                <img
                  src="https://img.freepik.com/premium-vector/mental-health-concept-illustration_86047-982.jpg?semt=ais_hybrid&w=740&q=80"
                  alt="Mental health support"
                  className="relative rounded-3xl shadow-xl object-cover w-full h-auto transform group-hover:scale-[1.02] transition duration-300"
                />
              </div>

              {/* Content Section */}
              <div className="order-1 lg:order-2 space-y-6">
                <h2 className="text-4xl font-extrabold tracking-tight text-gray-900 leading-snug">
                  Comprehensive Mental Health Support
                </h2>
                <p className="text-lg text-gray-700">
                  Your emotional well-being matters. Medinet offers
                  compassionate and confidential care from licensed
                  professionals — tailored to your needs and accessible from
                  anywhere.
                </p>

                <div className="space-y-3">
                  {[
                    "Individual therapy and counseling sessions",
                    "Anxiety and depression management",
                    "Stress reduction techniques and coping strategies",
                    "Teletherapy options for remote support",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start">
                      <svg
                        className="h-5 w-5 text-blue-600 mt-1 mr-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-800">{item}</span>
                    </div>
                  ))}
                </div>

                <a href="/mental-health">
                  <button className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-lg transition font-medium">
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21l-7.682-7.682a4.5 4.5 0 010-6.364z"
                      />
                    </svg>
                    Schedule a Consultation
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default HealthCarousel;
