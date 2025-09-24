import React, { useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { Layout } from '../pages/Layout';
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Input } from "../../../ui/input";
import { Button } from "../../../ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select";
import { Search, Stethoscope, Monitor, MapPin, CalendarDays, Building, User, Star, Filter } from 'lucide-react';

interface Doctor {
  id: string;
  name: string;
  speciality: string;
  availabilityType: 'online' | 'physical';
  availableToday: boolean;
  rating: number;
  experience: number;
  fees: string;
  hospital: string;
  location: string;
}

interface OnlineFormData {
  speciality: string;
  location: string;
  date: string;
  stateCity: string;
  name: string;
}

interface PhysicalFormData {
  speciality: string;
  hospitalClinic: string;
  name: string;
  date: string;
  stateCity: string;
}

const specialities = [
  "Cardiology", "Dermatology", "Neurology", "Pediatrics", "Orthopedics",
  "Gynecology", "General Medicine", "Dentistry", "Psychiatry", "Ophthalmology",
  "Endocrinology", "Urology"
];

const cities = [
  "New York", "Los Angeles", "Chicago", "Houston", "Phoenix",
  "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose",
  "Austin", "Seattle"
];

export default function DoctorFinder() {
  const [socket, setSocket] = useState(null);
  const [activeTab, setActiveTab] = useState('online');
  const [onlineForm, setOnlineForm] = useState({
    speciality: '',
    location: '',
    date: '',
    stateCity: '',
    name: ''
  });
  const [physicalForm, setPhysicalForm] = useState({
    speciality: '',
    hospitalClinic: '',
    name: '',
    date: '',
    stateCity: ''
  });
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [newAppointmentAlert, setNewAppointmentAlert] = useState('');
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    minRating: 0,
    maxFees: 1000,
    experience: 0
  });
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    const newSocket = io(import.meta.env.VITE_SOCKET_URL || 'http://localhost:4000', { 
      transports: ['websocket'],
      withCredentials: true
    });
    setSocket(newSocket);

    newSocket.on('connect', () => {
      console.log('Connected to socket server');
    });

    newSocket.on('searchResults', (data) => {
      setAvailableDoctors(data.doctors);
      setIsSearching(false);
    });

    newSocket.on('newAppointmentAvailable', (data) => {
      setNewAppointmentAlert(`New appointment with Dr. ${data.doctorName} for ${data.speciality}`);
      setTimeout(() => setNewAppointmentAlert(''), 5000);
    });

    newSocket.on('error', (err) => {
      setError(err);
      setIsSearching(false);
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from socket server');
    });

    return () => {
      newSocket.disconnect();
    };
  }, []);

  const handleOnlineChange = (e) => {
    setOnlineForm({ ...onlineForm, [e.target.name]: e.target.value });
  };

  const handlePhysicalChange = (e) => {
    setPhysicalForm({ ...physicalForm, [e.target.name]: e.target.value });
  };

  const handleSpecialitySelect = (value, formType) => {
    if (formType === 'online') {
      setOnlineForm({ ...onlineForm, speciality: value });
    } else {
      setPhysicalForm({ ...physicalForm, speciality: value });
    }
  };

  const handleCitySelect = (value, formType) => {
    if (formType === 'online') {
      setOnlineForm({ ...onlineForm, stateCity: value });
    } else {
      setPhysicalForm({ ...physicalForm, stateCity: value });
    }
  };

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: parseInt(e.target.value) });
  };

  const handleOnlineSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);
    setError('');
    
    if (socket) {
      socket.emit('searchDoctors', {
        type: 'online',
        ...onlineForm,
        filters
      });
    }
  };

  const handlePhysicalSearch = (e) => {
    e.preventDefault();
    setIsSearching(true);
    setError('');
    
    if (socket) {
      socket.emit('searchDoctors', {
        type: 'physical',
        ...physicalForm,
        filters
      });
    }
  };

  const handleBookAppointment = (doctorId) => {
    if (socket) {
      const patientId = 'current-user-id';
      socket.emit('bookAppointment', {
        doctorId,
        patientId,
        date: activeTab === 'online' ? onlineForm.date : physicalForm.date
      });
    }
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
    ));
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-gray-50 p-6 md:p-10">
        {/* Alert Notification */}
        {newAppointmentAlert && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in">
            {newAppointmentAlert}
          </div>
        )}

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto space-y-10 mt-10">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 tracking-tight">
              Find Your Perfect Doctor
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
              Discover top specialists for online or in-person consultations with real-time availability and patient reviews.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-10">
            <div className="inline-flex bg-white rounded-full shadow-md p-1">
              <Button
                variant={activeTab === 'online' ? 'default' : 'ghost'}
                className={`rounded-full px-6 py-2 text-sm md:text-base ${activeTab === 'online' ? 'bg-blue-600 text-white' : 'text-blue-800 hover:bg-blue-100'}`}
                onClick={() => setActiveTab('online')}
              >
                <Monitor className="mr-2 h-5 w-5" />
                Online Consultation
              </Button>
              <Button
                variant={activeTab === 'physical' ? 'default' : 'ghost'}
                className={`rounded-full px-6 py-2 text-sm md:text-base ${activeTab === 'physical' ? 'bg-blue-600 text-white' : 'text-blue-800 hover:bg-blue-100'}`}
                onClick={() => setActiveTab('physical')}
              >
                <Stethoscope className="mr-2 h-5 w-5" />
                In-Person Visit
              </Button>
            </div>
          </div>

          {/* Search Form */}
          {activeTab === 'online' ? (
            <Card className="rounded-2xl shadow-xl border-none bg-white">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-2xl">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Monitor className="h-6 w-6" />
                  Online Doctor Consultation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handleOnlineSearch} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <Stethoscope className="h-4 w-4 text-blue-600" />
                        Speciality
                      </label>
                      <Select 
                        value={onlineForm.speciality} 
                        onValueChange={(value) => handleSpecialitySelect(value, 'online')}
                      >
                        <SelectTrigger className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                          <SelectValue placeholder="Select Speciality" />
                        </SelectTrigger>
                        <SelectContent>
                          {specialities.map((spec) => (
                            <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        Location
                      </label>
                      <Input 
                        name="location" 
                        placeholder="Enter your location" 
                        value={onlineForm.location}
                        onChange={handleOnlineChange}
                        className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <CalendarDays className="h-4 w-4 text-blue-600" />
                        Date
                      </label>
                      <Input 
                        name="date" 
                        type="date" 
                        value={onlineForm.date}
                        onChange={handleOnlineChange}
                        className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        State/City
                      </label>
                      <Select 
                        value={onlineForm.stateCity} 
                        onValueChange={(value) => handleCitySelect(value, 'online')}
                      >
                        <SelectTrigger className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                          <SelectValue placeholder="Select City" />
                        </SelectTrigger>
                        <SelectContent>
                          {cities.map((city) => (
                            <SelectItem key={city} value={city}>{city}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <User className="h-4 w-4 text-blue-600" />
                        Doctor Name
                      </label>
                      <Input 
                        name="name" 
                        placeholder="Doctor name (optional)" 
                        value={onlineForm.name}
                        onChange={handleOnlineChange}
                        className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="flex items-end">
                      <Button 
                        type="submit" 
                        className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg flex items-center gap-2 transition-all"
                        disabled={isSearching}
                      >
                        {isSearching ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Searching...
                          </>
                        ) : (
                          <>
                            <Search className="h-4 w-4" />
                            Find Doctors
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          ) : (
            <Card className="rounded-2xl shadow-xl border-none bg-white">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-t-2xl">
                <CardTitle className="flex items-center gap-3 text-xl">
                  <Stethoscope className="h-6 w-6" />
                  In-Person Doctor Visit
                </CardTitle>
              </CardHeader>
              <CardContent className="p-8">
                <form onSubmit={handlePhysicalSearch} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <Stethoscope className="h-4 w-4 text-blue-600" />
                        Speciality
                      </label>
                      <Select 
                        value={physicalForm.speciality} 
                        onValueChange={(value) => handleSpecialitySelect(value, 'physical')}
                      >
                        <SelectTrigger className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                          <SelectValue placeholder="Select Speciality" />
                        </SelectTrigger>
                        <SelectContent>
                          {specialities.map((spec) => (
                            <SelectItem key={spec} value={spec}>{spec}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <Building className="h-4 w-4 text-blue-600" />
                        Hospital/Clinic
                      </label>
                      <Input 
                        name="hospitalClinic" 
                        placeholder="Enter hospital or clinic" 
                        value={physicalForm.hospitalClinic}
                        onChange={handlePhysicalChange}
                        className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <User className="h-4 w-4 text-blue-600" />
                        Doctor Name
                      </label>
                      <Input 
                        name="name" 
                        placeholder="Doctor name (optional)" 
                        value={physicalForm.name}
                        onChange={handlePhysicalChange}
                        className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <CalendarDays className="h-4 w-4 text-blue-600" />
                        Date
                      </label>
                      <Input 
                        name="date" 
                        type="date" 
                        value={physicalForm.date}
                        onChange={handlePhysicalChange}
                        className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <MapPin className="h-4 w-4 text-blue-600" />
                        State/City
                      </label>
                      <Select 
                        value={physicalForm.stateCity} 
                        onValueChange={(value) => handleCitySelect(value, 'physical')}
                      >
                        <SelectTrigger className="w-full border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
                          <SelectValue placeholder="Select City" />
                        </SelectTrigger>
                        <SelectContent>
                          {cities.map((city) => (
                            <SelectItem key={city} value={city}>{city}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-end">
                      <Button 
                        type="submit" 
                        className="w-full h-12 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg flex items-center gap-2 transition-all"
                        disabled={isSearching}
                      >
                        {isSearching ? (
                          <>
                            <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Searching...
                          </>
                        ) : (
                          <>
                            <Search className="h-4 w-4" />
                            Find Doctors
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          )}

          {/* Filter Section */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-semibold text-blue-900">
              {isSearching ? 'Searching for doctors...' : `Available Doctors (${availableDoctors.length})`}
            </h3>
            <Button
              variant="outline"
              className="flex items-center gap-2 text-blue-600"
              onClick={() => setShowFilters(!showFilters)}
            >
              <Filter className="h-4 w-4" />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </Button>
          </div>

          {showFilters && (
            <Card className="rounded-xl shadow-md mb-6 p-6 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Minimum Rating</label>
                  <Select
                    value={filters.minRating.toString()}
                    onValueChange={(value) => setFilters({ ...filters, minRating: parseInt(value) })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select rating" />
                    </SelectTrigger>
                    <SelectContent>
                      {[0, 1, 2, 3, 4, 5].map((rating) => (
                        <SelectItem key={rating} value={rating.toString()}>{rating} Stars</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Maximum Fees ($)</label>
                  <Input
                    type="number"
                    name="maxFees"
                    value={filters.maxFees}
                    onChange={handleFilterChange}
                    className="w-full border-gray-300 rounded-lg"
                    min="0"
                    max="5000"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Minimum Experience (Years)</label>
                  <Input
                    type="number"
                    name="experience"
                    value={filters.experience}
                    onChange={handleFilterChange}
                    className="w-full border-gray-300 rounded-lg"
                    min="0"
                    max="50"
                  />
                </div>
              </div>
            </Card>
          )}

          {/* Results Section */}
          <div className="bg-white rounded-xl shadow-md p-8">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg mb-6">
                {error}
              </div>
            )}

            {isSearching ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {availableDoctors.length > 0 ? (
                  availableDoctors.map((doctor) => (
                    <Card key={doctor.id} className="hover:shadow-xl transition-shadow rounded-lg">
                      <CardContent className="p-6 flex items-start gap-4">
                        <div className="bg-blue-100 p-3 rounded-full">
                          <User className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-semibold text-lg">Dr. {doctor.name}</h4>
                          <p className="text-sm text-gray-600">{doctor.speciality}</p>
                          <div className="flex items-center gap-2">
                            {renderStars(doctor.rating)}
                            <span className="text-sm text-gray-600">{doctor.rating}/5</span>
                          </div>
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <Building className="h-4 w-4" /> {doctor.hospital}
                          </p>
                          <p className="text-sm text-gray-600 flex items-center gap-1">
                            <MapPin className="h-4 w-4" /> {doctor.location}
                          </p>
                          <p className="text-sm text-gray-600">Experience: {doctor.experience} years</p>
                          <p className="text-sm text-gray-600">Fees: {doctor.fees}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                              {doctor.availabilityType}
                            </span>
                            {doctor.availableToday && (
                              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                                Available Today
                              </span>
                            )}
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-blue-600 hover:bg-blue-50"
                              onClick={() => handleBookAppointment(doctor.id)}
                            >
                              Book Appointment
                            </Button>
                            <Button 
                              variant="outline" 
                              size="sm" 
                              className="text-blue-600 hover:bg-blue-50"
                            >
                              View Profile
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <div className="col-span-full text-center py-12 text-gray-500">
                    No doctors found. Try adjusting your search or filters.
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}