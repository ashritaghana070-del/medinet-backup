import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Phone,
  MapPin,
  Star,
  Clock,
  Users,
  Heart,
  ChevronLeft,
  ChevronRight,
  Filter,
} from "lucide-react";
import { layouts } from "node_modules/chart.js/dist";
import { Layout } from "../pages/Layout";

const hospitals = [
  // --- Odisha Government Hospitals ---
  {
    name: "AIIMS Bhubaneswar",
    address: "Sijua, Patrapada, Bhubaneswar",
    phone: "+91-674-247-6789",
    rating: 4.9,
    specialty: "Government Hospital",
    beds: 750,
    emergency: true,
    distance: "8.2 km",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbXDVaxhw4RJD-3ZYzoh_ZdiIbY9l3tFJw2Q&s",
  },
  {
    name: "SCB Medical College & Hospital",
    address: "Mangalabag, Cuttack",
    phone: "+91-671-241-4300",
    rating: 4.7,
    specialty: "Government Hospital",
    beds: 1500,
    emergency: true,
    distance: "28 km",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwg0vojyvgGE0rERnzaD2AWNxHBhgifJH0NQ&s",
  },
  {
    name: "MKCG Medical College & Hospital",
    address: "Brahmapur, Ganjam",
    phone: "+91-680-229-7741",
    rating: 4.5,
    specialty: "Government Hospital",
    beds: 1200,
    emergency: true,
    distance: "170 km",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJEprysq8BpMPHfLzsfldDNwtNusG00MuzZw&s",
  },
  {
    name: "VIMSAR Burla",
    address: "Burla, Sambalpur",
    phone: "+91-663-243-0768",
    rating: 4.4,
    specialty: "Government Hospital",
    beds: 1000,
    emergency: true,
    distance: "280 km",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwkhH7TGkW1nfzaK3PUC4-esWF_GXRto1_lA&s",
  },
  {
    name: "Capital Hospital Bhubaneswar",
    address: "Unit-6, Bhubaneswar",
    phone: "+91-674-239-1983",
    rating: 4.4,
    specialty: "Government Hospital",
    beds: 150,
    emergency: true,
    distance: "1.8 km",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmcj_iR1lDeqDiIf8XUVrbnEVNlt4SrgNVbQ&s",
  },

  // --- Non-Odisha Government Hospitals ---
  {
    name: "AIIMS Delhi",
    address: "Ansari Nagar, New Delhi",
    phone: "+91-11-26588500",
    rating: 5.0,
    specialty: "Government Hospital",
    beds: 2500,
    emergency: true,
    distance: "1,500 km",
    imageUrl:
      "https://images.hindustantimes.com/img/2021/09/25/1600x900/1a7701a2-1e2d-11ec-ae50-abd98c7f1c20_1632594139918.jpg",
  },
  {
    name: "JIPMER Hospital",
    address: "Gorimedu, Puducherry",
    phone: "+91-413-227-2380",
    rating: 4.8,
    specialty: "Government Hospital",
    beds: 2000,
    emergency: true,
    distance: "1,300 km",
    imageUrl:
      "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=400&h=200&fit=crop",
  },
  {
    name: "NIMHANS Bangalore",
    address: "Hosur Road, Bengaluru",
    phone: "+91-80-26995000",
    rating: 4.7,
    specialty: "Government Hospital",
    beds: 800,
    emergency: true,
    distance: "1,200 km",
    imageUrl:
      "https://images.unsplash.com/photo-1584466977777-3c6e2a3e1b99?w=400&h=200&fit=crop",
  },
  {
    name: "PGIMER Chandigarh",
    address: "Sector-12, Chandigarh",
    phone: "+91-172-2747585",
    rating: 4.9,
    specialty: "Government Hospital",
    beds: 2200,
    emergency: true,
    distance: "1,600 km",
    imageUrl:
      "https://images.unsplash.com/photo-1576765607929-d49f5fa785db?w=400&h=200&fit=crop",
  },
  {
    name: "Sion Hospital (LTMGH)",
    address: "Sion, Mumbai",
    phone: "+91-22-24063000",
    rating: 4.6,
    specialty: "Government Hospital",
    beds: 1400,
    emergency: true,
    distance: "1,400 km",
    imageUrl:
      "https://images.unsplash.com/photo-1587502536263-807cc5135fb4?w=400&h=200&fit=crop",
  },
];

const HospitalInfo = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredHospitals, setFilteredHospitals] = useState(hospitals);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedHospital, setSelectedHospital] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const hospitalsPerPage = 6;
  const categories = [
    "All",
    "Multi-specialty",
    "Cardiology",
    "Orthopedics",
    "Neurology",
    "Cancer Care",
  ];

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  useEffect(() => {
    let filtered = hospitals.filter(
      (hospital) =>
        hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.specialty.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (hospital) => hospital.specialty === selectedCategory
      );
    }

    setFilteredHospitals(filtered);
    setCurrentPage(1);
  }, [searchTerm, selectedCategory]);

  const totalPages = Math.ceil(filteredHospitals.length / hospitalsPerPage);
  const currentHospitals = filteredHospitals.slice(
    (currentPage - 1) * hospitalsPerPage,
    currentPage * hospitalsPerPage
  );

  const topRatedHospitals = hospitals
    .slice()
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        {/* Hero Section */}
        <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="relative max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 mt-16">
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
                Find Quality Healthcare
              </h1>
              <p className="text-xl md:text-2xl opacity-90 max-w-3xl mx-auto">
                Discover the best hospitals in Bhubaneswar with comprehensive
                information and real-time availability
              </p>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-blue-50 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {/* Search and Filter Section */}
          <div className="mb-8 space-y-4">
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto transform hover:scale-105 transition-transform duration-300">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search hospitals or specialties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-full focus:ring-2 focus:ring-indigo-500 focus:border-transparent shadow-lg bg-white/80 backdrop-blur-sm"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
                    selectedCategory === category
                      ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg"
                      : "bg-white text-gray-700 hover:bg-indigo-50 shadow-md"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
            {/* Main Hospital Grid */}
            <div className="xl:col-span-3">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentHospitals.map((hospital, index) => (
                  <div
                    key={index}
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
                    </div>

                    <div className="p-6">
                      <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                        {hospital.name}
                      </h3>

                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-indigo-500" />
                          <span>{hospital.address}</span>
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

                      <div className="mt-4 flex items-center justify-between">
                        <span className="inline-block bg-indigo-100 text-indigo-800 text-xs px-3 py-1 rounded-full font-semibold">
                          {hospital.specialty}
                        </span>
                        <Clock className="h-4 w-4 text-gray-400" />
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
              {/* Top Rated Hospitals */}
              <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-4">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                  <Star className="h-5 w-5 text-yellow-400 mr-2" />
                  Top Rated Hospitals
                </h3>
                <div className="space-y-4">
                  {topRatedHospitals.map((hospital, index) => (
                    <div
                      key={index}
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
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <span className="text-xs text-gray-600">
                            {hospital.rating}
                          </span>
                        </div>
                      </div>
                    </div>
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
                    <span>24/7 Emergency</span>
                    <span className="font-semibold">
                      {hospitals.filter((h) => h.emergency).length}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Rating</span>
                    <span className="font-semibold">4.6★</span>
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

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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

                <div className="mt-6 flex space-x-4">
                  <Link
                    to="/apollo-HOS"
                    className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 text-center block"
                  >
                    View Details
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
      </div>
    </Layout>
  );
};

export default HospitalInfo;
