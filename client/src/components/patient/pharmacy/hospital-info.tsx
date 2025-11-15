// components/patient/pharmacy/hospital-info.tsx

import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Phone,
  MapPin,
  Star,
  Clock,
  Users,
  Filter,
  ChevronLeft,
  ChevronRight,
  Navigation,
  Crosshair,
  Heart,
  Activity,
  Stethoscope,
  Pill,
  Shield,
  Calendar,
  Award,
} from "lucide-react";
import { Layout } from "../pages/Layout";
import { hospitals } from "./hospitalData.js";   // Hospital data with more details


// Function to generate slug from hospital name
const generateSlug = (name) => {
  return name
    .toLowerCase()
    .replace(/[^\w ]+/g, '')
    .replace(/ +/g, '-');
};

// Add slugs to all hospitals if not already present
hospitals.forEach(hospital => {
  if (!hospital.slug) {
    hospital.slug = generateSlug(hospital.name);
  }
});


// States and Departments data
const states = ["All States", "Odisha", "Delhi", "Telangana", "Tamil Nadu", "Maharashtra", "Karnataka"];
const departments = ["All Departments", "Cardiology", "Neurology", "Orthopedics", "Oncology", "Emergency", "Pediatrics", "Transplant", "Multi-specialty"];
const hospitalTypes = ["All Types", "Government", "Private"];

const HospitalInfo = () => {
  //  Banner carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const slides = [
    {
      badge: "Your Health, Our Priority",
      title: "Advanced Healthcare Solutions",
      subtitle: "Experience world-class medical care with cutting-edge technology and compassionate professionals",
      cta: "Book Appointment",
      ctaAction: () => console.log("Book appointment clicked"),
      icon: Heart,
      gradient: "from-cyan-500 via-blue-500 to-indigo-600"
    },
    {
      badge: "24/7 Care Available",
      title: "Always Here for You",
      subtitle: "Round-the-clock emergency services and telemedicine consultations at your fingertips",
      cta: "Emergency Contact",
      ctaAction: () => console.log("Emergency contact clicked"),
      icon: Activity,
      gradient: "from-teal-500 via-cyan-500 to-blue-600"
    },
    {
      badge: "Expert Specialists",
      title: "Meet Our Medical Team",
      subtitle: "Board-certified physicians dedicated to providing personalized healthcare excellence",
      cta: "View Doctors",
      ctaAction: () => console.log("View doctors clicked"),
      icon: Stethoscope,
      gradient: "from-blue-500 via-indigo-500 to-purple-600"
    }
  ];

  const healthIcons = [
    { Icon: Heart, label: "Cardiology" },
    { Icon: Activity, label: "Diagnostics" },
    { Icon: Stethoscope, label: "Consultation" },
    { Icon: Pill, label: "Pharmacy" },
    { Icon: Shield, label: "Insurance" },
    { Icon: Users, label: "Family Care" },
    { Icon: Calendar, label: "Scheduling" },
    { Icon: Award, label: "Excellence" }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, slides.length]);

  const CurrentIcon = slides[currentSlide].icon;

  //  Search + filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedState, setSelectedState] = useState("All States");
  const [selectedDepartment, setSelectedDepartment] = useState("All Departments");
  const [selectedType, setSelectedType] = useState("All Types");
  const [filteredHospitals, setFilteredHospitals] = useState(hospitals);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);

  const hospitalsPerPage = 6;

  //  Get user location
  const getUserLocation = () => {
    setLocationLoading(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation({ latitude, longitude });
          setLocationLoading(false);
        },
        (error) => {
          console.error("Error getting location:", error);
          setLocationLoading(false);
          // Default to Bhubaneswar coordinates
          setUserLocation({ latitude: 20.2961, longitude: 85.8245 });
        }
      );
    } else {
      setLocationLoading(false);
      // Default to Bhubaneswar coordinates
      setUserLocation({ latitude: 20.2961, longitude: 85.8245 });
    }
  };

  //  Calculate distance between two coordinates (Haversine formula)
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const distance = R * c;
    return distance.toFixed(1);
  };


  //  Filter logic
  useEffect(() => {
    let filtered = hospitals.filter(
      (hospital) =>
        hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.departments.some(dept => 
          dept.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (hospital) => hospital.specialty === selectedCategory
      );
    }

    if (selectedState !== "All States") {
      filtered = filtered.filter(
        (hospital) => hospital.state === selectedState
      );
    }

    if (selectedDepartment !== "All Departments") {
      filtered = filtered.filter(
        (hospital) => hospital.departments.includes(selectedDepartment)
      );
    }

    if (selectedType !== "All Types") {
      filtered = filtered.filter(
        (hospital) => hospital.type === selectedType
      );
    }

    // Calculate distances if user location is available
    if (userLocation) {
      filtered = filtered.map(hospital => ({
        ...hospital,
        distance: `${calculateDistance(
          userLocation.latitude,
          userLocation.longitude,
          hospital.latitude,
          hospital.longitude
        )} km`
      })).sort((a, b) => {
        const distA = parseFloat(a.distance);
        const distB = parseFloat(b.distance);
        return distA - distB;
      });
    }

    setFilteredHospitals(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedCategory, selectedState, selectedDepartment, selectedType, userLocation]);

  const totalPages = Math.ceil(filteredHospitals.length / hospitalsPerPage);
  const currentHospitals = filteredHospitals.slice(
    (currentPage - 1) * hospitalsPerPage,
    currentPage * hospitalsPerPage
  );

  const topRatedHospitals = hospitals
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);

  // Get nearby hospitals (within 50km)
  const nearbyHospitals = userLocation 
    ? hospitals
        .map(hospital => ({
          ...hospital,
          distance: calculateDistance(
            userLocation.latitude,
            userLocation.longitude,
            hospital.latitude,
            hospital.longitude
          )
        }))
        .filter(hospital => parseFloat(hospital.distance) <= 50)
        .sort((a, b) => parseFloat(a.distance) - parseFloat(b.distance))
        .slice(0, 5)
    : [];

  return (
    <Layout>
      <div className="relative overflow-hidden bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-50 py-24">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-10 left-10 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse"></div>
          <div className="absolute top-40 right-10 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-10 left-1/2 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl animate-pulse delay-2000"></div>
        </div>

        {/* Floating Medical Icons Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {healthIcons.map((item, idx) => {
            const Icon = item.Icon;
            return (
              <div
                key={idx}
                className="absolute animate-float opacity-10"
                style={{
                  left: `${(idx * 12) % 90}%`,
                  top: `${(idx * 17) % 80}%`,
                  animationDelay: `${idx * 0.5}s`,
                  animationDuration: `${6 + (idx % 3)}s`
                }}
              >
                <Icon className="w-12 h-12 text-cyan-600" />
              </div>
            );
          })}
        </div>

        {/* Main Banner Container */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Carousel Container */}
          <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white/10 backdrop-blur-sm">
            <div 
              className={`bg-gradient-to-r ${slides[currentSlide].gradient} transition-all duration-1000`}
            >
              <div className="relative h-[450px] md:h-[500px]">
                {/* Decorative Elements */}
                <div className="absolute inset-0">
                  {/* Hexagon Pattern */}
                  <div className="absolute top-8 right-8 opacity-20">
                    <svg width="200" height="200" viewBox="0 0 200 200">
                      {[0, 1, 2, 3, 4].map((row) =>
                        [0, 1, 2, 3].map((col) => (
                          <polygon
                            key={`${row}-${col}`}
                            points="30,15 45,7.5 60,15 60,30 45,37.5 30,30"
                            transform={`translate(${col * 35}, ${row * 30 + (col % 2) * 15})`}
                            fill="none"
                            stroke="white"
                            strokeWidth="1"
                            className="animate-pulse"
                            style={{ animationDelay: `${(row + col) * 0.2}s` }}
                          />
                        ))
                      )}
                    </svg>
                  </div>

                  {/* Pulse Waves */}
                  <div className="absolute bottom-0 left-0 right-0 opacity-20">
                    <svg width="100%" height="80" viewBox="0 0 1200 80" preserveAspectRatio="none">
                      <path
                        d="M0,40 Q300,10 600,40 T1200,40"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        className="animate-pulse"
                      />
                      <path
                        d="M0,50 Q300,20 600,50 T1200,50"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        className="animate-pulse"
                        style={{ animationDelay: '0.5s' }}
                      />
                    </svg>
                  </div>

                  {/* Stethoscope Illustration */}
                  <div className="absolute bottom-8 left-8 opacity-20">
                    <CurrentIcon className="w-48 h-48 text-white" strokeWidth={1} />
                  </div>
                </div>

                {/* Content Slider */}
                <div className="relative h-full">
                  <div
                    className="flex h-full transition-transform duration-700 ease-out"
                    style={{
                      transform: `translateX(-${currentSlide * 100}%)`,
                    }}
                  >
                    {slides.map((slide, index) => {
                      const SlideIcon = slide.icon;
                      return (
                        <div
                          key={index}
                          className="flex-shrink-0 w-full h-full flex items-center justify-center px-8 md:px-16"
                        >
                          <div className="text-center text-white max-w-4xl">
                            {/* Animated Icon */}
                            <div className="mb-6 flex justify-center">
                              <div className="relative">
                                <div className="absolute inset-0 bg-white/30 rounded-full blur-xl animate-pulse"></div>
                                <div className="relative bg-white/20 backdrop-blur-sm rounded-full p-6 border-2 border-white/40">
                                  <SlideIcon className="w-16 h-16" strokeWidth={1.5} />
                                </div>
                              </div>
                            </div>

                            {/* Badge */}
                            <div className="inline-flex items-center px-5 py-2 rounded-full bg-white/25 backdrop-blur-md border border-white/40 mb-6 shadow-lg">
                              <span className="text-sm font-bold tracking-widest uppercase">
                                {slide.badge}
                              </span>
                            </div>

                            {/* Title */}
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
                              <span className="bg-clip-text text-transparent bg-gradient-to-b from-white to-white/80 drop-shadow-2xl">
                                {slide.title}
                              </span>
                            </h1>

                            {/* Subtitle */}
                            <p className="text-xl md:text-2xl lg:text-3xl font-light mb-10 leading-relaxed text-white/95 max-w-3xl mx-auto">
                              {slide.subtitle}
                            </p>

                            {/* CTA Button */}
                            <button
                              onClick={slide.ctaAction}
                              className="group inline-flex items-center gap-3 px-10 py-5 text-lg font-bold bg-white text-cyan-600 rounded-full hover:bg-cyan-50 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-white/50"
                            >
                              {slide.cta}
                              <svg 
                                className="w-5 h-5 group-hover:translate-x-1 transition-transform" 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                              </svg>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Navigation Arrows */}
                <button
                  onClick={() => {
                    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
                    setIsAutoPlaying(false);
                  }}
                  className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-300 border border-white/30 group shadow-lg"
                  aria-label="Previous slide"
                >
                  <svg className="w-7 h-7 text-white group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>

                <button
                  onClick={() => {
                    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
                    setIsAutoPlaying(false);
                  }}
                  className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 w-14 h-14 bg-white/25 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white/40 transition-all duration-300 border border-white/30 group shadow-lg"
                  aria-label="Next slide"
                >
                  <svg className="w-7 h-7 text-white group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                  </svg>
                </button>

                {/* Slide Indicators */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                  {slides.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setCurrentSlide(index);
                        setIsAutoPlaying(false);
                      }}
                      className="group"
                      aria-label={`Go to slide ${index + 1}`}
                    >
                      <div className={`h-1.5 rounded-full transition-all duration-500 ${
                        currentSlide === index
                          ? "bg-white w-12 shadow-lg shadow-white/50"
                          : "bg-white/50 w-8 hover:bg-white/70"
                      }`}></div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            {isAutoPlaying && (
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                <div
                  className="h-full bg-white transition-all duration-300"
                  style={{
                    width: `${((currentSlide + 1) / slides.length) * 100}%`
                  }}
                ></div>
              </div>
            )}
          </div>

          {/* Quick Access Cards Below Banner */}
          {/* Quick Access Cards Below Banner */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {healthIcons.slice(0, 4).map((item, idx) => {
            const Icon = item.Icon;
            return (
              <div
                key={idx}
                className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2"
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-cyan-400 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity"></div>
                    <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full p-4">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <span className="font-bold text-gray-800 group-hover:text-cyan-600 transition-colors">
                    {item.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        </div>
      </div>
      
       {/* Main Content */}
       <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Search and Filter Section */}
        <div className="mb-8 space-y-6">
          {/* Location Search */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={getUserLocation}
                disabled={locationLoading}
                className="flex items-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {locationLoading ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <Crosshair className="h-4 w-4" />
                )}
                {userLocation ? "Update Location" : "Use My Location"}
              </button>
              
              {userLocation && (
                <div className="flex items-center gap-2 text-sm text-green-600 bg-green-50 px-3 py-2 rounded-full">
                  <Navigation className="h-4 w-4" />
                  <span>Location detected</span>
                </div>
              )}
            </div>

                       {/* Search Bar */}
                       <div className="relative max-w-md transform hover:scale-105 transition-transform duration-300">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search hospitals, specialties, departments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-lg bg-white/80 backdrop-blur-sm"
              />
            </div>
          </div>

          {/* Advanced Filters */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* State Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {states.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
            </div>


            {/* Department Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
              <select
                value={selectedDepartment}
                onChange={(e) => setSelectedDepartment(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {departments.map(dept => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            {/* Hospital Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Hospital Type</label>
              <select
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                {hospitalTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Specialty</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              >
                <option value="All">All Specialties</option>
                <option value="Multi-specialty">Multi-specialty</option>
                <option value="Cardiology">Cardiology</option>
                <option value="Neurology">Neurology</option>
                <option value="Orthopedics">Orthopedics</option>
                <option value="Cancer Care">Cancer Care</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
         {/* Main Hospital Grid */}
         <div className="xl:col-span-3">
            {/* Results Info */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredHospitals.length} Hospitals Found
              </h2>
              {userLocation && (
                <div className="text-sm text-gray-600">
                  Sorted by distance from your location
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentHospitals.map((hospital, index) => (
                <div
                  key={hospital.id}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 overflow-hidden group cursor-pointer"
                  onClick={() => setSelectedHospital(hospital)}
                  style={{
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={hospital.imageUrl}
                      alt={hospital.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold">
                          {hospital.rating}
                        </span>
                      </div>
                    </div>
                    {hospital.emergency && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white rounded-full px-3 py-1 text-xs font-semibold animate-pulse">
                        24/7 Emergency
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 bg-blue-600 text-white rounded-full px-3 py-1 text-xs font-semibold">
                      {hospital.type}
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {hospital.name}
                    </h3>

                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-indigo-500" />
                        <span className="text-xs">{hospital.address}</span>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Phone className="h-4 w-4 text-green-500" />
                        <span>{hospital.phone}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-blue-500" />
                          <span>{hospital.beds} beds</span>
                        </div>
                        <span className="text-indigo-600 font-semibold">
                          {hospital.distance}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className={`inline-block text-xs px-3 py-1 rounded-full font-semibold ${
                        hospital.type === "Government" 
                          ? "bg-green-100 text-green-800"
                          : "bg-purple-100 text-purple-800"
                      }`}>
                        {hospital.type}
                      </span>
                      <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full font-semibold">
                        {hospital.specialty}
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1">
                      {hospital.departments.slice(0, 2).map(dept => (
                        <span key={dept} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {dept}
                        </span>
                      ))}
                      {hospital.departments.length > 2 && (
                        <span className="text-xs text-gray-500">
                          +{hospital.departments.length - 2} more
                        </span>
                      )}
                    </div>

                    {/* Updated View Details Link */}
                    <div className="mt-4 flex space-x-2">
                      <Link
                        to={`/hospital/${hospital.slug}`}
                        state={{ hospital }}
                        className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center block"
                      >
                        View Details
                      </Link>

                      <button className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-2 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                        Emergency Call
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>


            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center mt-8 space-x-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="p-2 rounded-full bg-white shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-110"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentPage(i + 1)}
                    className={`w-10 h-10 rounded-full font-semibold transition-all duration-300 hover:scale-110 ${
                      currentPage === i + 1
                        ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                        : "bg-white text-gray-700 hover:bg-indigo-50 shadow-md"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}

                <button
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-full bg-white shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-110"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>

           {/* Sidebar */}
           <div className="space-y-6">
            {/* Nearby Hospitals */}
            {userLocation && nearbyHospitals.length > 0 && (
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Navigation className="h-5 w-5 text-blue-500 mr-2" />
                  Nearby Hospitals ({nearbyHospitals.length})
                </h3>
                <div className="space-y-4">
                  {nearbyHospitals.map((hospital) => (
                    <div
                      key={hospital.id}
                      className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
                      onClick={() => setSelectedHospital(hospital)}
                    >
                      <img
                        src={hospital.imageUrl}
                        alt={hospital.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                          {hospital.name}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-1">
                            <Star className="h-3 w-3 text-yellow-400 fill-current" />
                            <span className="text-xs text-gray-600">
                              {hospital.rating}
                            </span>
                          </div>
                          <span className="text-xs text-blue-600 font-semibold">
                            {hospital.distance} km
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}


            {/* Top Rated Hospitals */}
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <Star className="h-5 w-5 text-yellow-400 mr-2" />
                Top Rated Hospitals
              </h3>
              <div className="space-y-4">
                {topRatedHospitals.map((hospital) => (
                  <Link
                    key={hospital.id}
                    to={`/hospital/${hospital.slug}`}
                    state={{ hospital }}
                    className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer block"
                  >
                    <img
                      src={hospital.imageUrl}
                      alt={hospital.name}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">
                        {hospital.name}
                      </p>
                      <div className="flex items-center space-x-1">
                        <Star className="h-3 w-3 text-yellow-400 fill-current" />
                        <span className="text-xs text-gray-600">
                          {hospital.rating}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div> 

            {/* Quick Stats */}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 text-white">
              <h3 className="text-lg font-bold mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Total Hospitals</span>
                  <span className="font-semibold">{hospitals.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Government</span>
                  <span className="font-semibold">
                    {hospitals.filter((h) => h.type === "Government").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Private</span>
                  <span className="font-semibold">
                    {hospitals.filter((h) => h.type === "Private").length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>24/7 Emergency</span>
                  <span className="font-semibold">
                    {hospitals.filter((h) => h.emergency).length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Avg Rating</span>
                  <span className="font-semibold">
                    {(hospitals.reduce((acc, h) => acc + h.rating, 0) / hospitals.length).toFixed(1)}★
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Hospital Detail Modal */}
      {selectedHospital && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto animate-scale-in">
            <div className="relative">
              <img
                src={selectedHospital.imageUrl}
                alt={selectedHospital.name}
                className="w-full h-64 object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedHospital(null)}
                className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                {selectedHospital.name}
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-indigo-500" />
                    <span>{selectedHospital.address}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Phone className="h-5 w-5 text-green-500" />
                    <span>{selectedHospital.phone}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-5 w-5 text-blue-500" />
                    <span>{selectedHospital.beds} beds available</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Star className="h-5 w-5 text-yellow-400" />
                    <span>{selectedHospital.rating} rating</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Filter className="h-5 w-5 text-purple-500" />
                    <span>{selectedHospital.specialty}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-red-500" />
                    <span>{selectedHospital.distance} away</span>
                  </div>
                </div>
              </div>

              {/* Departments */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Departments</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedHospital.departments.map(dept => (
                    <span key={dept} className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                      {dept}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <Link
                  to={`/hospital/${selectedHospital.slug}`}
                  state={{ hospital: selectedHospital }}
                  className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center block"
                >
                  View Full Details
                </Link>

                <button className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  Emergency Call
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        .animate-fade-in {
          animation: fadeIn 0.5s ease-out;
        }
        
        .animate-scale-in {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </Layout>
  );
};

export default HospitalInfo;