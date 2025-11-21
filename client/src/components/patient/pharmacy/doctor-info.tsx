// components/patient/pharmacy/doctor-info.tsx
import React, { useEffect, useMemo, useState } from 'react';
import {
  Card,
  CardContent,
} from '../../../ui/card';
import { Button } from '../../../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../ui/select';
import {
  Search,
  Star,
  MapPin,
  Phone,
  Video,
  Heart,
  Loader2,
  ArrowLeft,
  Users,
  Award,
  Clock,
  TrendingUp,
  Sparkles
} from 'lucide-react';
import Specialties from "../pharmacy/specalist-department/DD-Specialties.tsx";

// Types
interface Doctor {
  id: string;
  name: string;
  speciality: string;
  clinic: string;
  rating: number;
  experience: number;
  fees: number;
  availabilityType: 'online' | 'physical' | 'both';
  location: {
    lat: number;
    lng: number;
    state: string;
  };
  gender: string;
  languages: string[];
  availableToday: boolean;
}

interface Filters {
  gender: string;
  minExperience: number;
  minRating: number;
  maxFees: number;
  language: string;
  availableToday: boolean;
}

// Mock service (replace with actual API calls)
const DoctorService = {
  getSpecialities: async (): Promise<string[]> => ['Cardiology', 'Dermatology', 'Neurology', 'Pediatrics'],
  getStates: async (): Promise<string[]> => ['California', 'New York', 'Texas', 'Florida'],
  getAllDoctors: async (): Promise<Doctor[]> => [],
  getDoctorsBySpeciality: async (speciality: string): Promise<Doctor[]> => [],
  searchDoctors: async (query: string): Promise<Doctor[]> => [],
  filterDoctors: async (params: any): Promise<Doctor[]> => [],
  bookAppointment: async (doctorId: string, slot: string, patientInfo: any) => ({ bookingId: '123' })
};

/* -------------------------------------------------
   COMPONENT
------------------------------------------------- */
export default function DoctorInfo() {
  const [activeTab, setActiveTab] = useState<'online' | 'physical'>('online');
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedState, setSelectedState] = useState('All States');

  // Workflow states
  const [workflowStep, setWorkflowStep] = useState<'speciality' | 'results'>('speciality');
  const [selectedSpeciality, setSelectedSpeciality] = useState('');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialities, setSpecialities] = useState<string[]>([]);
  const [states, setStates] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [filters, setFilters] = useState<Filters>({
    gender: '',
    minExperience: 0,
    minRating: 0,
    maxFees: 0,
    language: '',
    availableToday: false
  });
  const [sortBy, setSortBy] = useState<'rating' | 'fees' | 'distance' | 'experience'>('rating');

  // Favorites
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  // Load initial data
  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    try {
      setLoading(true);
      const [specialitiesData, statesData] = await Promise.all([
        DoctorService.getSpecialities(),
        DoctorService.getStates()
      ]);
      setSpecialities(['All Specialities', ...specialitiesData]);
      setStates(['All States', ...statesData]);
    } catch (err) {
      setError('Failed to load initial data');
    } finally {
      setLoading(false);
    }
  };

  // Load doctors when speciality is selected
  useEffect(() => {
    if (workflowStep === 'results' && selectedSpeciality) {
      loadDoctors();
    }
  }, [selectedSpeciality, workflowStep]);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      setError(null);
      let doctorsData: Doctor[];
      
      if (selectedSpeciality === 'All Specialities') {
        doctorsData = await DoctorService.getAllDoctors();
      } else {
        doctorsData = await DoctorService.getDoctorsBySpeciality(selectedSpeciality);
      }
      
      setDoctors(doctorsData);
    } catch (err) {
      setError('Failed to load doctors');
    } finally {
      setLoading(false);
    }
  };

  // Search functionality
  const handleSearchChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    
    if (!val.trim()) {
      setSuggestions([]);
      await loadDoctors();
      return;
    }

    const q = val.toLowerCase().trim();
    
    // Local suggestions
    const localSuggestions: string[] = [];
    doctors.forEach((d) => {
      if (d.name.toLowerCase().includes(q)) localSuggestions.push(d.name);
      if (d.clinic.toLowerCase().includes(q)) localSuggestions.push(d.clinic);
      if (d.speciality.toLowerCase().includes(q)) localSuggestions.push(d.speciality);
    });
    setSuggestions(Array.from(new Set(localSuggestions)).slice(0, 6));

    // Search API call
    try {
      const searchResults = await DoctorService.searchDoctors(q);
      setDoctors(searchResults);
    } catch (err) {
      console.error('Search error:', err);
    }
  };

  const selectSuggestion = (s: string) => { 
    setSearchQuery(s); 
    setSuggestions([]); 
  };

  // Filter doctors
  const applyFilters = async () => {
    try {
      setLoading(true);
      const filterParams = {
        speciality: selectedSpeciality,
        state: selectedState,
        ...filters
      };
      const filteredDoctors = await DoctorService.filterDoctors(filterParams);
      setDoctors(filteredDoctors);
    } catch (err) {
      setError('Failed to apply filters');
    } finally {
      setLoading(false);
    }
  };

  // Distance calculation
  const haversine = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const toRad = (x: number) => (x * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const getDistance = (doc: Doctor) => {
    if (!userLocation) return null;
    return haversine(userLocation.lat, userLocation.lng, doc.location.lat, doc.location.lng).toFixed(1);
  };

  // Filtered and sorted doctors
  const filteredDoctors = useMemo(() => {
    let list = [...doctors];

    // Apply availability type filter
    list = list.filter(d => (
      activeTab === 'online'
        ? (d.availabilityType === 'online' || d.availabilityType === 'both')
        : (d.availabilityType === 'physical' || d.availabilityType === 'both')
    ));

    // Apply state filter
    if (selectedState !== 'All States') {
      list = list.filter(d => d.location.state === selectedState);
    }

    // Apply other filters
    if (filters.gender) list = list.filter(d => d.gender === filters.gender);
    if (filters.minExperience) list = list.filter(d => d.experience >= filters.minExperience);
    if (filters.minRating) list = list.filter(d => d.rating >= filters.minRating);
    if (filters.maxFees) list = list.filter(d => d.fees <= filters.maxFees);
    if (filters.language && filters.language !== 'All Languages') {
      list = list.filter(d => d.languages.includes(filters.language));
    }
    if (filters.availableToday) list = list.filter(d => d.availableToday === true);

    // Sort
    list.sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'fees': return a.fees - b.fees;
        case 'experience': return b.experience - a.experience;
        case 'distance':
          if (!userLocation) return 0;
          return haversine(userLocation.lat, userLocation.lng, a.location.lat, a.location.lng) - 
                 haversine(userLocation.lat, userLocation.lng, b.location.lat, b.location.lng);
        default: return 0;
      }
    });

    return list;
  }, [doctors, selectedState, filters, sortBy, userLocation, activeTab]);

  const toggleFavorite = (id: string) => setFavorites(prev => ({ ...prev, [id]: !prev[id] }));

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star 
        key={i} 
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
      />
    ));
  };

  // Speciality selection
  const handleSpecialitySelect = (speciality: string) => {
    setSelectedSpeciality(speciality);
    setWorkflowStep('results');
  };

  const handleBack = () => {
    setWorkflowStep('speciality');
  };

  // Stats data
  const stats = [
    { icon: Users, number: "500+", label: "Expert Doctors" },
    { icon: Award, number: "10k+", label: "Happy Patients" },
    { icon: Clock, number: "24/7", label: "Availability" },
    { icon: TrendingUp, number: "98%", label: "Success Rate" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Enhanced Hero Section */}
      <div className="relative bg-gradient-to-r from-[#313647] to-[#8FABD4] overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-pink-400/10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center group">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group-hover:scale-105">
                    <Icon className="w-8 h-8 text-white mx-auto mb-3" />
                    <div className="text-2xl font-bold text-white">{stat.number}</div>
                    <div className="text-white/80 text-sm">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full text-sm font-semibold mb-6 border border-white/30">
              <Sparkles className="w-4 h-4" />
              Trusted by Thousands of Patients
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
              Find Your Perfect
              <span className="block bg-gradient-to-r from-blue-200 via-purple-200 to-pink-200 bg-clip-text text-transparent">
                Healthcare Specialist
              </span>
            </h1>
            
            <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto leading-relaxed">
              Connect with board-certified doctors for personalized care. Book online consultations or in-person visits with ease.
            </p>
          </div>
        </div>
      </div>

      {/* WORKFLOW SECTION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Indicator */}
        <div className="flex items-center justify-center mb-12 space-x-8">
          {/* Progress steps can be added here */}
        </div>

        {/* Speciality Selection */}
        {workflowStep === 'speciality' && (
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">What kind of specialist do you need?</h2>
              <p className="text-xl text-gray-600">Choose from our wide range of medical specialities</p>
            </div>
            <Specialties onSelect={handleSpecialitySelect} />
          </div>
        )}

        {/* Results View */}
        {workflowStep === 'results' && (
          <div className="max-w-7xl mx-auto">
            {/* Back button and header */}
            <div className="flex items-center justify-between mb-8">
              <Button 
                variant="ghost" 
                onClick={handleBack}
                className="flex items-center gap-2"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to Specialities
              </Button>
              <h2 className="text-2xl font-bold text-gray-900">
                {selectedSpeciality} Doctors
              </h2>
            </div>

            {/* Search and Filters */}
            <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search doctors, clinics, specialities..."
                    value={searchQuery}
                    onChange={handleSearchChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  {suggestions.length > 0 && (
                    <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
                      {suggestions.map((suggestion, index) => (
                        <div
                          key={index}
                          className="px-4 py-2 hover:bg-gray-50 cursor-pointer"
                          onClick={() => selectSuggestion(suggestion)}
                        >
                          {suggestion}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                
                <Select value={selectedState} onValueChange={setSelectedState}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Select State" />
                  </SelectTrigger>
                  <SelectContent>
                    {states.map((state) => (
                      <SelectItem key={state} value={state}>
                        {state}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Rating</SelectItem>
                    <SelectItem value="fees">Fees</SelectItem>
                    <SelectItem value="experience">Experience</SelectItem>
                    <SelectItem value="distance">Distance</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results */}
            {loading ? (
              <div className="flex justify-center items-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
              </div>
            ) : error ? (
              <div className="text-center py-12 text-red-500">
                {error}
              </div>
            ) : (
              <div className="grid gap-6">
                {filteredDoctors.map((doctor) => (
                  <Card key={doctor.id} className="hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-6">
                      <div className="flex flex-col md:flex-row gap-6">
                        {/* Doctor Avatar */}
                        <div className="flex-shrink-0">
                          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                            {doctor.name.split(' ').map(n => n[0]).join('')}
                          </div>
                        </div>

                        {/* Doctor Info */}
                        <div className="flex-1">
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-3">
                            <div>
                              <h3 className="text-xl font-semibold text-gray-900">{doctor.name}</h3>
                              <p className="text-gray-600">{doctor.speciality}</p>
                            </div>
                            <div className="flex items-center gap-4 mt-2 md:mt-0">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => toggleFavorite(doctor.id)}
                              >
                                <Heart 
                                  className={`w-5 h-5 ${favorites[doctor.id] ? 'fill-red-500 text-red-500' : 'text-gray-400'}`} 
                                />
                              </Button>
                              <div className="flex items-center gap-1">
                                {renderStars(doctor.rating)}
                                <span className="text-sm text-gray-600 ml-1">({doctor.rating})</span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                            <div className="flex items-center gap-2">
                              <Award className="w-4 h-4 text-blue-500" />
                              <span>{doctor.experience} years experience</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-green-500" />
                              <span>{doctor.location.state}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-green-500" />
                              <span>${doctor.fees} consultation</span>
                            </div>
                            {userLocation && (
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-orange-500" />
                                <span>{getDistance(doctor)} km away</span>
                              </div>
                            )}
                          </div>

                          {/* Action Buttons */}
                          <div className="flex flex-wrap gap-3">
                            {doctor.availabilityType !== 'physical' && (
                              <Button 
                                className="bg-blue-600 hover:bg-blue-700 text-white"
                                onClick={() => {/* Add video consult handler */}}
                              >
                                <Video className="w-4 h-4 mr-2" />
                                Video Consult
                              </Button>
                            )}
                            {doctor.availabilityType !== 'online' && (
                              <Button 
                                variant="outline"
                                onClick={() => {/* Add physical consult handler */}}
                              >
                                <Phone className="w-4 h-4 mr-2" />
                                In-Person Visit
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}