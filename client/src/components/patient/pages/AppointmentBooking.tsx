
import React, { useState, useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '../../../ui/toaster';
import { Toaster as Sonner } from "../../../ui/sonner";
import { TooltipProvider } from '../../../ui/tooltip';
import { Card, CardContent, CardHeader, CardTitle } from '../../../ui/card';
import { Button } from '../../../ui/button';
import { Input } from '../../../ui/input';
import { Label } from '../../../ui/label';
import { Badge } from '../../../ui/badge';
import Footer from './Footer';
import { Link } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../../ui/tabs';
import { Calendar as CalendarComponent } from '../../../ui/calendar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '../../../ui/dialog';
import { cn } from '../../../lib/utils';
import {
  Search,
  Star,
  MapPin,
  Calendar,
  Clock,
  CheckCircle,
  ArrowLeft,
  Video,
  Users,
  Filter,
  CreditCard,
  Smartphone,
  Wallet,
  Building,
  Shield,
  User,
  Phone,
  Download,
  Share2,
  Home,
  MessageSquare,
} from 'lucide-react';
import api from '../../../components/patient/api';
import {jwtDecode} from 'jwt-decode';

// Interfaces aligned with backend schemas
interface Doctor {
  _id: string;
  name: string;
  specialty: string;
  hospital: string;
  consultationFee: number;
  virtualFee: number;
  rating: number;
  image: string;
}

interface Appointment {
  _id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  timePeriod: string;
  type: 'in-person' | 'virtual';
  status: string;
  patient: {
    name: string;
    phone: string;
    address?: string;
    notes?: string;
  };
  payment: {
    method: string;
    amount: number;
    status: string;
    transactionId?: string;
  };
  messages?: Message[];
}

interface Message {
  _id: string;
  senderId: string;
  receiverId: string;
  message: string;
  timestamp: string;
  isRead: boolean;
}

interface BookingData {
  _id?: string;
  doctorId?: string;
  doctorName?: string;
  specialty?: string;
  date?: string;
  timePeriod?: string;
  appointmentType?: 'in-person' | 'virtual';
  paymentMethod?: string;
  consultationFee?: number;
  platformFee?: number;
  patient?: {
    name: string;
    phone: string;
    address?: string;
    notes?: string;
  };
  messages?: Message[];
  isSubscribed?: boolean;
}

interface Department {
  id: number;
  name: string;
  description: string;
  image: string;
  patients: string;
}

// Layout Component
const Layout: React.FC<{
  children: React.ReactNode;
  onNavigate: (page: string) => void;
  currentPage: string;
}> = ({ children, onNavigate, currentPage }) => {
  return (
  <div className="flex flex-col min-h-screen">
  <nav className="bg-white shadow-md z-40">
    <div className="container mx-auto px-4 py-4 flex items-center justify-between">
      <div className="flex-1 flex justify-center">
        <h1 className="text-2xl font-bold text-primary">Appointment Booking</h1>
      </div>
      <div className="flex items-center gap-8">
        <button
          onClick={() => onNavigate('home')}
          className={cn(
            'text-base font-medium hover:text-primary',
            currentPage === 'home' ? 'text-primary' : 'text-gray-600'
          )}
        >
          Home
        </button>
        <button
          onClick={() => onNavigate('appointments')}
          className={cn(
            'text-base font-medium hover:text-primary',
            currentPage === 'appointments' ? 'text-primary' : 'text-gray-600'
          )}
        >
          My Appointments
        </button>
        <button
          onClick={() => onNavigate('profile')}
          className={cn(
            'text-base font-medium hover:text-primary',
            currentPage === 'profile' ? 'text-primary' : 'text-gray-600'
          )}
        >
          Profile
        </button>
        {/* ✅ Updated Back button to navigate to /dashboard */}
        <button
  onClick={() => onNavigate('/services')}
  className={cn(
    'flex items-center gap-2 text-base font-medium text-gray-600 hover:text-primary'
  )}
>
  <ArrowLeft className="w-4 h-4" />
  Back
</button>

      </div>
    </div>
  </nav>
  <main className="pt-16 flex-grow">{children}</main>
</div>
  );
};

// Departments Component
const DepartmentsComponent: React.FC<{
  departments: Department[];
  onDepartmentSelect: (specialty: string) => void;
}> = ({ departments, onDepartmentSelect }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-extrabold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Explore Our Medical Departments
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover specialized care tailored to your needs with our expert medical teams.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {departments.map((department) => (
            <Card
              key={department.id}
              className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 cursor-pointer border-border/30 bg-white/80 backdrop-blur-sm"
              onClick={() => onDepartmentSelect(department.name)}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img
                    src={department.image}
                    alt={department.name}
                    className="w-full h-40 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold mb-3 text-card-foreground">{department.name}</h3>
                  <p className="text-muted-foreground text-sm mb-4">{department.description}</p>
                  <Badge variant="secondary" className="mb-4 bg-blue-100 text-blue-800">
                    {department.patients}
                  </Badge>
                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-gradient-to-r group-hover:from-blue-500 group-hover:to-indigo-500 group-hover:text-white transition-all duration-300"
                  >
                    View Doctors
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
          {departments.length === 0 && (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">No departments available at this time.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Doctors Component
const DoctorsComponent: React.FC<{
  selectedDepartment?: string;
  doctors: Doctor[];
  onDoctorSelect: (doctorId: string, name: string, specialty: string, fee: number, type: 'in-person' | 'virtual') => void;
  onBack: () => void;
}> = ({ selectedDepartment, doctors, onDoctorSelect, onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [experienceFilter, setExperienceFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('physical');

  const getFilteredDoctors = (consultationType: string) => {
    return doctors
      .filter((doctor) => {
        const matchesSearch =
          doctor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          doctor.specialty.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesDepartment = !selectedDepartment || doctor.specialty === selectedDepartment;
        const matchesExperience =
          experienceFilter === 'all' ||
          (experienceFilter === 'senior' && doctor.rating >= 4.8) ||
          (experienceFilter === 'experienced' && doctor.rating >= 4.5 && doctor.rating < 4.8) ||
          (experienceFilter === 'junior' && doctor.rating < 4.5);
        const matchesConsultationType = consultationType === 'physical' ? (doctor.consultationFee ?? 0) > 0 : (doctor.virtualFee ?? 0) > 0;
        return matchesSearch && matchesDepartment && matchesExperience && matchesConsultationType;
      })
      .sort((a, b) => {
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'experience') return b.rating - a.rating;
        if (sortBy === 'reviews') return b.rating - a.rating;
        return 0;
      });
  };

  const physicalDoctors = getFilteredDoctors('physical');
  const virtualDoctors = getFilteredDoctors('virtual');

  const handleBookAppointment = (doctor: Doctor) => {
    const fee = doctor.consultationFee > 0 ? doctor.consultationFee : doctor.virtualFee;
    const type = doctor.consultationFee > 0 ? 'in-person' : 'virtual';
    onDoctorSelect(doctor._id, doctor.name, doctor.specialty, fee, type);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2 hover:bg-white/50 transition-all">
            <ArrowLeft className="w-4 h-4" />
            Back to Departments
          </Button>
        </div>
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Find Your Specialist
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Connect with top healthcare professionals tailored to your needs.
          </p>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto mb-8 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="physical" className="flex items-center gap-2 text-sm font-medium">
              <Users className="w-4 h-4" />
              In-Person
            </TabsTrigger>
            <TabsTrigger value="virtual" className="flex items-center gap-2 text-sm font-medium">
              <Video className="w-4 h-4" />
              Virtual
            </TabsTrigger>
          </TabsList>
          <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
                <Input
                  placeholder="Search by name or specialty..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-white border-gray-200 focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex gap-4">
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px] bg-white">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rating">Highest Rating</SelectItem>
                    <SelectItem value="experience">Most Experienced</SelectItem>
                    <SelectItem value="reviews">Most Reviews</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={experienceFilter} onValueChange={setExperienceFilter}>
                  <SelectTrigger className="w-[160px] bg-white">
                    <SelectValue placeholder="Experience" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Experience</SelectItem>
                    <SelectItem value="senior">15+ Years</SelectItem>
                    <SelectItem value="experienced">10-15 Years</SelectItem>
                    <SelectItem value="junior">Under 10 Years</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <TabsContent value="physical" className="mt-0">
            <div className="mb-6">
              <h2 className="text-3xl font-semibold text-foreground mb-2 flex items-center gap-2">
                <Users className="w-6 h-6 text-blue-600" />
                In-Person Consultation
              </h2>
              <p className="text-muted-foreground">Schedule face-to-face appointments with our specialists.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {physicalDoctors.map((doctor) => (
                <Card
                  key={doctor._id}
                  className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/90 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-blue-200"
                      />
                      <div>
                        <h3 className="text-xl font-semibold text-card-foreground">{doctor.name}</h3>
                        <p className="text-blue-600 font-medium">{doctor.specialty}</p>
                      </div>
                    </div>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Rating</span>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="font-medium">{doctor.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Location</span>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 text-muted-foreground mr-1" />
                          <span className="text-sm">{doctor.hospital}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Consultation Fee</span>
                        <span className="font-semibold text-blue-600">${doctor.consultationFee}</span>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleBookAppointment(doctor)}
                      className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
                    >
                      Book In-Person Appointment
                    </Button>
                  </CardContent>
                </Card>
              ))}
              {physicalDoctors.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">No in-person consultation doctors available for this specialty.</p>
                </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="virtual" className="mt-0">
            <div className="mb-6">
              <h2 className="text-3xl font-semibold text-foreground mb-2 flex items-center gap-2">
                <Video className="w-6 h-6 text-blue-600" />
                Virtual Consultation
              </h2>
              <p className="text-muted-foreground">Connect with specialists from the comfort of your home.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {virtualDoctors.map((doctor) => (
                <Card
                  key={doctor._id}
                  className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-white/90 backdrop-blur-sm"
                >
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-blue-200"
                      />
                      <div>
                        <h3 className="text-xl font-semibold text-card-foreground">{doctor.name}</h3>
                        <p className="text-blue-600 font-medium">{doctor.specialty}</p>
                      </div>
                    </div>
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Rating</span>
                        <div className="flex items-center">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                          <span className="font-medium">{doctor.rating.toFixed(1)}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Location</span>
                        <div className="flex items-center">
                          <MapPin className="w-4 h-4 text-muted-foreground mr-1" />
                          <span className="text-sm">{doctor.hospital}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Consultation Fee</span>
                        <span className="font-semibold text-blue-600">${doctor.virtualFee}</span>
                      </div>
                    </div>
                    <Button
                      onClick={() => handleBookAppointment(doctor)}
                      className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
                    >
                      Book Virtual Appointment
                    </Button>
                  </CardContent>
                </Card>
              ))}
              {virtualDoctors.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-lg text-muted-foreground">No virtual consultation doctors available for this specialty.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// Schedule Component
const ScheduleComponent: React.FC<{
  onScheduleConfirm: (date: string, time: string) => void;
  onBack: () => void;
  bookingData: BookingData;
  isRescheduling?: boolean;
}> = ({ onScheduleConfirm, onBack, bookingData, isRescheduling }) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    bookingData.date ? new Date(bookingData.date) : undefined
  );
  const [selectedTime, setSelectedTime] = useState<string>(bookingData.timePeriod || '');
  const [changeRequest, setChangeRequest] = useState(false);

  const timePeriods = [
    { id: 'Morning', name: 'Morning', timeRange: '9:00 AM - 12:00 PM' },
    { id: 'Afternoon', name: 'Afternoon', timeRange: '12:00 PM - 4:00 PM' },
    { id: 'Evening', name: 'Evening', timeRange: '4:00 PM - 6:00 PM' },
    { id: 'Night', name: 'Night', timeRange: '6:00 PM - 9:00 PM' },
  ];

  const handleScheduleAppointment = () => {
    if (selectedDate && selectedTime) {
      onScheduleConfirm(selectedDate.toISOString(), selectedTime);
    }
  };

  const handleChangeRequest = () => {
    setChangeRequest(true);
    setTimeout(() => {
      alert('Schedule change request submitted. You will be notified within 24 hours.');
      setChangeRequest(false);
    }, 1000);
  };

  const isBookingReady = selectedDate && selectedTime;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2 hover:bg-white/50">
            <ArrowLeft className="w-4 h-4" />
            Back to Doctors
          </Button>
        </div>
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            {isRescheduling ? 'Reschedule Your Appointment' : 'Schedule Your Appointment'}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Select a convenient date and time for your consultation.
          </p>
        </div>
        <div className="space-y-8">
          {bookingData.date && !changeRequest && isRescheduling ? (
            <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-blue-700">
                  <CheckCircle className="w-5 h-5" />
                  Current Appointment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Date</span>
                  <span className="font-medium">{new Date(bookingData.date).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-muted-foreground">Time</span>
                  <Badge variant="secondary">{bookingData.timePeriod}</Badge>
                </div>
                <Button
                  onClick={handleChangeRequest}
                  className="mt-4 w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
                >
                  Request Schedule Change
                </Button>
              </CardContent>
            </Card>
          ) : (
            <>
              <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Calendar className="w-5 h-5" />
                    Select Date
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-center">
                    <CalendarComponent
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date() || date > new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)}
                      className={cn('border-0 p-3 pointer-events-auto')}
                    />
                  </div>
                </CardContent>
              </Card>
              <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-blue-700">
                    <Clock className="w-5 h-5" />
                    Available Time Periods
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {selectedDate ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {timePeriods.map((period) => (
                        <div
                          key={period.id}
                          className={cn(
                            'p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md',
                            selectedTime === period.id ? 'border-blue-500 bg-blue-50 shadow-lg' : 'border-gray-200 hover:border-blue-300'
                          )}
                          onClick={() => setSelectedTime(period.id)}
                        >
                          <h4 className="font-medium text-sm">{period.name}</h4>
                          <p className="text-xs text-muted-foreground mt-1">{period.timeRange}</p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-center py-8">
                      Please select a date first to view available time periods.
                    </p>
                  )}
                </CardContent>
              </Card>
              {isBookingReady && (
                <Card className="shadow-lg border-blue-200 bg-blue-50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-blue-700">
                      <CheckCircle className="w-5 h-5" />
                      Appointment Summary
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Date</span>
                      <span className="font-medium">{selectedDate.toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Time</span>
                      <Badge variant="secondary" className="capitalize">
                        {selectedTime} ({timePeriods.find((p) => p.id === selectedTime)?.timeRange})
                      </Badge>
                    </div>
                    <Button
                      onClick={handleScheduleAppointment}
                      className="w-full mt-4 bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
                      size="lg"
                    >
                      Proceed to Payment
                    </Button>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

// Messaging Component
const MessagingComponent: React.FC<{
  bookingData: BookingData;
  onSendMessage: (message: string, bookingId: string) => void;
  isSubscribed: boolean;
  bookingId: string;
}> = ({ bookingData, onSendMessage, isSubscribed, bookingId }) => {
  const [message, setMessage] = useState('');
  const [messageCount, setMessageCount] = useState(0);
  const maxMessages = isSubscribed ? 10 : 3;
  const today = new Date().toISOString().split('T')[0];

  useEffect(() => {
    const todayMessages =
      bookingData.messages?.filter((m) => m.timestamp.startsWith(today) && m.senderId === 'user123') || [];
    setMessageCount(todayMessages.length);
  }, [bookingData.messages, today]);

  const handleSendMessage = () => {
    if (message.trim() && messageCount < maxMessages) {
      onSendMessage(message, bookingId);
      setMessage('');
    }
  };

  return (
    <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-blue-700">
          <MessageSquare className="w-5 h-5" />
          Message Your Doctor
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="h-64 overflow-y-auto border border-gray-200 rounded-lg p-4">
          {bookingData.messages?.map((msg, index) => (
            <div
              key={index}
              className={cn(
                'mb-2 p-2 rounded-lg',
                msg.senderId === 'user123' ? 'bg-blue-50 ml-auto' : 'bg-green-50 mr-auto'
              )}
            >
              <p className="text-sm">{msg.message}</p>
              <p className="text-xs text-muted-foreground">{new Date(msg.timestamp).toLocaleString()}</p>
            </div>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="Type your message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            disabled={messageCount >= maxMessages}
          />
          <Button
            onClick={handleSendMessage}
            disabled={messageCount >= maxMessages || !message.trim()}
            className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white"
          >
            Send
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          {messageCount}/{maxMessages} messages used today. {isSubscribed ? '' : 'Subscribe for 10 messages/day.'}
        </p>
        {!isSubscribed && (
          <Button
            variant="outline"
            className="w-full"
            onClick={() => alert('Redirecting to subscription page...')}
          >
            Subscribe for More Messages
          </Button>
        )}
      </CardContent>
    </Card>
  );
};

// Payment Component
const paymentMethods = [
  { id: 'card', name: 'Credit/Debit Card', icon: CreditCard, description: 'Visa, Mastercard, American Express', popular: true },
  { id: 'upi', name: 'UPI Payment', icon: Smartphone, description: 'Google Pay, PhonePe, Paytm', popular: false },
  { id: 'wallet', name: 'Digital Wallet', icon: Wallet, description: 'PayPal, Apple Pay, Samsung Pay', popular: false },
  { id: 'netbanking', name: 'Net Banking', icon: Building, description: 'All major banks supported', popular: false },
  { id: 'cash', name: 'Cash on Visit', icon: Wallet, description: 'Pay at the hospital (Physical appointments only)', popular: false },
];

const PaymentComponent: React.FC<{
  bookingData: BookingData;
  onPaymentSuccess: (paymentMethod: string) => void;
  onBack: () => void;
  isRescheduling?: boolean;
}> = ({ bookingData, onPaymentSuccess, onBack, isRescheduling }) => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('card');
  const [cardDetails, setCardDetails] = useState({ number: '', expiry: '', cvv: '', name: '' });
  const [patientDetails, setPatientDetails] = useState({
    name: bookingData.patient?.name || '',
    phone: bookingData.patient?.phone || '',
    address: bookingData.patient?.address || '',
    notes: bookingData.patient?.notes || '',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const consultationFee = bookingData.consultationFee || 150;
  const platformFee = isRescheduling ? 0 : bookingData.platformFee || 10;
  const totalAmount = consultationFee + platformFee;

  const handlePayment = async () => {
    if (!patientDetails.name || !patientDetails.phone) {
      alert('Please provide patient name and phone number.');
      return;
    }
    if (selectedPaymentMethod === 'cash') {
      onPaymentSuccess('cash');
      return;
    }
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess(selectedPaymentMethod);
    }, 2000);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-6">
          <Button variant="ghost" onClick={onBack} className="flex items-center gap-2 hover:bg-white/50">
            <ArrowLeft className="w-4 h-4" />
            Back to Schedule
          </Button>
        </div>
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold text-foreground mb-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Complete Your Payment
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Securely finalize your appointment with our trusted payment options.
          </p>
        </div>
        <div className="space-y-8">
          <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-blue-700">
                <Calendar className="w-5 h-5" />
                Appointment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{bookingData.date ? formatDate(bookingData.date) : 'Date not selected'}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <Badge variant="secondary">{bookingData.timePeriod || 'Time not selected'}</Badge>
                  </div>
                </div>
              </div>
              <div className="border-t pt-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm">Consultation Fee</span>
                  <span className="font-medium">${consultationFee}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Platform Fee</span>
                  <span className="font-medium">${platformFee}</span>
                </div>
                <div className="flex justify-between pt-2 border-t font-bold text-lg">
                  <span>Total Amount</span>
                  <span className="text-blue-600">${totalAmount}</span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground bg-blue-50 p-3 rounded-lg">
                <Shield className="w-4 h-4 text-blue-600" />
                <span>Your payment is secured with 256-bit SSL encryption</span>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-blue-700">Patient Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="patientName">Name</Label>
                <Input
                  id="patientName"
                  placeholder="John Doe"
                  value={patientDetails.name}
                  onChange={(e) => setPatientDetails({ ...patientDetails, name: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="patientPhone">Phone</Label>
                <Input
                  id="patientPhone"
                  placeholder="1234567890"
                  value={patientDetails.phone}
                  onChange={(e) => setPatientDetails({ ...patientDetails, phone: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="patientAddress">Address (Optional)</Label>
                <Input
                  id="patientAddress"
                  placeholder="123 Main St"
                  value={patientDetails.address}
                  onChange={(e) => setPatientDetails({ ...patientDetails, address: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="patientNotes">Notes (Optional)</Label>
                <Input
                  id="patientNotes"
                  placeholder="Any additional notes"
                  value={patientDetails.notes}
                  onChange={(e) => setPatientDetails({ ...patientDetails, notes: e.target.value })}
                />
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-blue-700">Choose Payment Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {paymentMethods
                  .filter((method) => method.id !== 'cash' || bookingData.appointmentType === 'in-person')
                  .map((method) => {
                    const IconComponent = method.icon;
                    return (
                      <div
                        key={method.id}
                        className={cn(
                          'relative p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md',
                          selectedPaymentMethod === method.id ? 'border-blue-500 bg-blue-50 shadow-lg' : 'border-gray-200 hover:border-blue-300'
                        )}
                        onClick={() => setSelectedPaymentMethod(method.id)}
                      >
                        {method.popular && (
                          <Badge className="absolute -top-2 -right-2 bg-gradient-to-r from-blue-500 to-indigo-500 text-white">
                            Popular
                          </Badge>
                        )}
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-full bg-blue-100">
                            <IconComponent className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <h4 className="font-medium text-sm">{method.name}</h4>
                            <p className="text-xs text-muted-foreground">{method.description}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </CardContent>
          </Card>
          {selectedPaymentMethod === 'card' && (
            <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-700">Card Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    placeholder="John Doe"
                    value={cardDetails.name}
                    onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="1234 5678 9012 3456"
                    value={cardDetails.number}
                    onChange={(e) => setCardDetails({ ...cardDetails, number: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      value={cardDetails.expiry}
                      onChange={(e) => setCardDetails({ ...cardDetails, expiry: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      value={cardDetails.cvv}
                      onChange={(e) => setCardDetails({ ...cardDetails, cvv: e.target.value })}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
          {selectedPaymentMethod === 'upi' && (
            <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-700">UPI Payment</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="upiId">UPI ID</Label>
                  <Input id="upiId" placeholder="yourname@paytm" />
                </div>
              </CardContent>
            </Card>
          )}
          {selectedPaymentMethod === 'wallet' && (
            <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-700">Digital Wallet</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  You will be redirected to your selected wallet app to complete the payment.
                </p>
              </CardContent>
            </Card>
          )}
          {selectedPaymentMethod === 'netbanking' && (
            <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-700">Net Banking</CardTitle>
              </CardHeader>
              <CardContent>
                <div>
                  <Label htmlFor="bankSelect">Select Your Bank</Label>
                  <select id="bankSelect" className="w-full mt-1 p-2 border border-input rounded-md bg-white">
                    <option value="">Choose your bank</option>
                    <option value="sbi">State Bank of India</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="axis">Axis Bank</option>
                  </select>
                </div>
              </CardContent>
            </Card>
          )}
          {selectedPaymentMethod === 'cash' && (
            <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-blue-700">Cash on Visit</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Please bring ${totalAmount} in cash to the hospital on the day of your appointment.
                </p>
              </CardContent>
            </Card>
          )}
          <Card className="shadow-lg border-blue-200 bg-white/90 backdrop-blur-sm">
            <CardContent className="pt-6">
              <Button
                onClick={() => {
                  bookingData.patient = patientDetails;
                  handlePayment();
                }}
                disabled={isProcessing}
                className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white text-lg py-6"
                size="lg"
              >
                {isProcessing ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Processing Payment...
                  </div>
                ) : selectedPaymentMethod === 'cash' ? (
                  'Confirm Cash Payment'
                ) : (
                  `Pay $${totalAmount} Securely`
                )}
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4">
                By clicking "Pay", you agree to our Terms & Conditions and Privacy Policy.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

// Success Modal Component
const SuccessModalComponent: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  bookingData: BookingData;
  onSendMessage: (message: string, bookingId: string) => void;
  isSubscribed: boolean;
  bookingId: string;
}> = ({ isOpen, onClose, bookingData, onSendMessage, isSubscribed, bookingId }) => {
  const appointmentDetails = {
    id: bookingData._id || 'APT-2025-001',
    doctorName: bookingData.doctorName || 'Dr. Unknown',
    specialty: bookingData.specialty || 'Unknown Specialty',
    date: bookingData.date
      ? new Date(bookingData.date).toLocaleDateString('en-US', {
          weekday: 'long',
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })
      : 'Unknown Date',
    time: bookingData.timePeriod || 'Unknown Time',
    location: bookingData.appointmentType === 'in-person' ? 'Main Hospital, Room 204' : 'Virtual Meeting',
    phone: bookingData.patient?.phone || '+1 (555) 123-4567',
    amount: `$${(bookingData.consultationFee || 150) + (bookingData.platformFee || 10)}`,
    paymentMethod: bookingData.paymentMethod || 'Credit Card',
    transactionId: bookingData.paymentMethod === 'cash' ? 'N/A' : 'TXN123456789',
  };

  const handleDownloadReceipt = () => {
    console.log('Downloading receipt...');
  };

  const handleShareAppointment = () => {
    console.log('Sharing appointment...');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-white/90 backdrop-blur-sm">
        <div className="px-4">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full mb-4">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold text-foreground mb-2 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-emerald-600">
              Appointment Confirmed!
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Your appointment is booked. You can now message your doctor.
            </p>
          </div>
          <Card className="shadow-lg mb-6 border-green-200 bg-white/90">
            <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50">
              <CardTitle className="flex items-center gap-2 text-green-700">
                <Calendar className="w-5 h-5" />
                Appointment Details
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-4 space-y-4">
              <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <h3 className="font-semibold">{appointmentDetails.doctorName}</h3>
                  <p className="text-green-600 font-medium text-sm">{appointmentDetails.specialty}</p>
                  <p className="text-xs text-muted-foreground">ID: {appointmentDetails.id}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 p-3 border border-green-200 rounded-lg">
                  <Calendar className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Date</p>
                    <p className="font-medium text-sm">{appointmentDetails.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 border border-green-200 rounded-lg">
                  <Clock className="w-4 h-4 text-green-600" />
                  <div>
                    <p className="text-xs text-muted-foreground">Time</p>
                    <Badge variant="secondary" className="mt-1 bg-green-100 text-green-700">
                      {appointmentDetails.time}
                    </Badge>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Location</p>
                    <p className="font-medium text-sm">{appointmentDetails.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <div>
                    <p className="text-xs text-muted-foreground">Contact</p>
                    <p className="font-medium text-sm">{appointmentDetails.phone}</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="shadow-lg mb-6 border-green-200 bg-white/90">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-green-700">
                <CheckCircle className="w-5 h-5" />
                Payment Confirmed
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Amount</span>
                <span className="font-bold text-green-600">{appointmentDetails.amount}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Payment Method</span>
                <span className="font-medium text-sm">{appointmentDetails.paymentMethod}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Transaction ID</span>
                <span className="font-mono text-xs">{appointmentDetails.transactionId}</span>
              </div>
            </CardContent>
          </Card>
          <MessagingComponent
            bookingData={bookingData}
            onSendMessage={onSendMessage}
            isSubscribed={isSubscribed}
            bookingId={bookingId}
          />
          <div className="grid grid-cols-3 gap-2 mb-6">
            <Button
              onClick={handleDownloadReceipt}
              variant="outline"
              size="sm"
              className="flex items-center gap-1 text-xs"
            >
              <Download className="w-3 h-3" />
              Receipt
            </Button>
            <Button
              onClick={handleShareAppointment}
              variant="outline"
              size="sm"
              className="flex items-center gap-1 text-xs"
            >
              <Share2 className="w-3 h-3" />
              Share
            </Button>
            <Button
              onClick={onClose}
              className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 flex items-center gap-1 text-xs"
              size="sm"
            >
              <Home className="w-3 h-3" />
              Home
            </Button>
          </div>
          <Card className="border-green-200 bg-green-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-green-700 text-sm">Important Instructions</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-1 text-xs">
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-green-600 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Arrive 15 minutes early for in-person appointments.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-green-600 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Bring valid ID and medical records.</span>
                </li>
                <li className="flex items-start gap-2">
                  <div className="w-1 h-1 bg-green-600 rounded-full mt-1.5 flex-shrink-0"></div>
                  <span>Request schedule changes 24 hours in advance.</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
};

// MyAppointments Component
const MyAppointmentsComponent: React.FC<{
  bookings: Appointment[];
  onCancel: (id: string) => void;
  onReschedule: (id: string) => void;
  onSendMessage: (message: string, id: string) => void;
  isSubscribed: boolean;
  onSubscribe: () => void;
}> = ({ bookings, onCancel, onReschedule, onSendMessage, isSubscribed, onSubscribe }) => {
  const currentDate = new Date();
  const [selectedBookingForMessage, setSelectedBookingForMessage] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('upcoming');

  const upcomingBookings = bookings.filter(
    (b) => b.status === 'confirmed' && new Date(b.date) >= currentDate
  );
  const historyBookings = bookings.filter(
    (b) => b.status !== 'confirmed' || new Date(b.date) < currentDate
  );

  const renderBookingCard = (booking: Appointment, isUpcoming: boolean) => (
    <Card key={booking._id} className="mb-4">
      <CardHeader>
        <CardTitle>
          {booking.doctorName} - {booking.specialty}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p>Date: {new Date(booking.date).toLocaleString()}</p>
        <p>Time: {booking.timePeriod}</p>
        <p>Type: {booking.type}</p>
        <p>Status: {booking.status}</p>
        <p>Patient: {booking.patient.name}</p>
        {isUpcoming && (
          <div className="flex gap-2 mt-4">
            <Button onClick={() => onCancel(booking._id)}>Cancel</Button>
            <Button onClick={() => onReschedule(booking._id)}>Reschedule</Button>
            <Button onClick={() => setSelectedBookingForMessage(booking._id)}>Message</Button>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8 text-center">My Appointments</h1>
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-8">
            <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <TabsContent value="upcoming">{upcomingBookings.map((b) => renderBookingCard(b, true))}</TabsContent>
          <TabsContent value="history">{historyBookings.map((b) => renderBookingCard(b, false))}</TabsContent>
        </Tabs>
        {!isSubscribed && (
          <Button onClick={onSubscribe} className="mt-4">
            Subscribe for More Messages
          </Button>
        )}
        {selectedBookingForMessage && (
          <Dialog open={!!selectedBookingForMessage} onOpenChange={() => setSelectedBookingForMessage(null)}>
            <DialogContent>
              <MessagingComponent
                bookingData={bookings.find((b) => b._id === selectedBookingForMessage)!}
                onSendMessage={onSendMessage}
                isSubscribed={isSubscribed}
                bookingId={selectedBookingForMessage}
              />
            </DialogContent>
          </Dialog>
        )}
      </div>
    </div>
  );
};

// Profile Component
const ProfileComponent: React.FC = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12">
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold mb-8 text-center">Profile</h1>
      <p>Profile information here.</p>
    </div>
  </div>
);

// Main AppointmentBookingPage Component
const queryClient = new QueryClient();

const AppointmentBookingPage: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'home' | 'appointments' | 'profile'>('home');
  const [currentStep, setCurrentStep] = useState(1);
  const [bookingData, setBookingData] = useState<BookingData>({ platformFee: 10, messages: [] });
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [bookings, setBookings] = useState<Appointment[]>([]);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [editingBookingId, setEditingBookingId] = useState<string | null>(null);
  const [isRescheduling, setIsRescheduling] = useState(false);
  const [userId, setUserId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch user ID from JWT token
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded: { id: string } = jwtDecode(token);
        setUserId(decoded.id);
      } catch (err) {
        console.error('Error decoding token:', err);
        setError('Invalid authentication token. Please log in again.');
      }
    }
  }, []);

  // Fetch doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get('/doctors');
        const transformedDoctors = response.data.map((doctor: any) => ({
          _id: doctor._id,
          name: `${doctor.firstName} ${doctor.lastName}`,
          specialty: doctor.specialization,
          hospital: doctor.hospital,
          consultationFee: doctor.consultationFee || 0,
          virtualFee: doctor.virtualFee || 0,
          rating: doctor.rating || 0,
          image: doctor.image || 'https://via.placeholder.com/150',
        }));
        setDoctors(transformedDoctors);
      } catch (error) {
        console.error('Error fetching doctors:', error);
        setError('Failed to fetch doctors. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  // Fetch appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      if (!userId) return;
      setIsLoading(true);
      setError(null);
      try {
        const response = await api.get('/appointments');
        setBookings(response.data);
      } catch (error) {
        console.error('Error fetching appointments:', error);
        setError('Failed to fetch appointments. Please try again.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAppointments();
  }, [userId]);

 const departments: Department[] = Array.from(
  new Set(doctors.map((d) => d.specialty))
).map((specialty, index) => {
  // Map specialties to specific Unsplash images
  const getDepartmentImage = (specialty: string, index: number): string => {
    switch (specialty.toLowerCase()) {
      case 'cardiology':
        return 'https://www.shutterstock.com/image-illustration/cardiology-healthy-heart-concept-heartbeat-600nw-1906965034.jpg';
      case 'neurology':
        return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRV4uSfAe2f-7hVvZ8mPLA5O6ob4wkyPrjkQA&s';
      case 'dermatology':
        return 'https://images.unsplash.com/photo-1584466977777-3c6e2a3e1b99?auto=format&fit=crop&w=400&h=250';
      case 'orthopedics':
        return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyq7IZnrgPZLo5T3ZxESt_l8NBCi2oSMWA9A&s';
      case 'pediatrics':
        return 'https://www.lecresthospital.com/blog/wp-content/uploads/2022/05/pediatrician-doctor-ghaziabad.jpg';
      case 'oncology':
        return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQI5W2_7sSC0ak5vqRVslwHzo5aS4xnE_Nn1g&s';
      case 'gastroenterology':
        return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCnx47Gigdbrafi9X6JaJ-VpyGl7DfEifHag&sv';
      case 'endocrinology':
        return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTgZSWcB0Ib6DWWLUjMQZ4CaEg4wRJPpvSwg&s';
      case 'urology':
        return 'https://images.unsplash.com/photo-1612344567890-6b28b0f0f0c5?auto=format&fit=crop&w=400&h=250';
      case 'ophthalmology':
        return 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYA-6_rfB8j7GgWtRSXfj8mvuI4ilrmZKzeQ&s';
      default:
        // Use a dynamic placeholder image based on index to ensure uniqueness
        return `https://via.placeholder.com/400x250/4B0082/FFFFFF?text=${encodeURIComponent(specialty)}`;
    }
  };

  return {
    id: String(index + 1),
    name: specialty,
    description: `Specialized care in ${specialty.toLowerCase()}.`,
    image: getDepartmentImage(specialty, index),
    patients: `${Math.floor(Math.random() * 1000) + 100}+ Patients`,
  };
});


  const updateBookingData = (newData: Partial<BookingData>) => {
    setBookingData((prev) => ({
      ...prev,
      ...newData,
      messages: newData.messages ?? prev.messages ?? [],
    }));
  };

  const goToNextStep = () => setCurrentStep((prev) => Math.min(prev + 1, 5));
  const goToPreviousStep = () => setCurrentStep((prev) => Math.max(prev - 1, 1));

  const handleDepartmentSelect = (specialty: string) => {
    updateBookingData({ specialty });
    goToNextStep();
  };

  const handleDoctorSelect = (doctorId: string, name: string, specialty: string, fee: number, type: 'in-person' | 'virtual') => {
    updateBookingData({ doctorId, doctorName: name, specialty, consultationFee: fee, appointmentType: type });
    goToNextStep();
  };

  const handleScheduleConfirm = (date: string, time: string) => {
    updateBookingData({ date, timePeriod: time });
    goToNextStep();
  };

  const handlePaymentSuccess = async (paymentMethod: string) => {
    if (!userId) {
      alert('Please log in to book an appointment.');
      return;
    }
    try {
      const appointmentData = {
        doctorId: bookingData.doctorId,
        date: bookingData.date,
        timePeriod: bookingData.timePeriod,
        type: bookingData.appointmentType,
        patient: bookingData.patient || { name: 'John Doe', phone: '1234567890' },
        payment: {
          method: paymentMethod,
          amount: bookingData.consultationFee! + (bookingData.platformFee || 0),
          status: paymentMethod === 'cash' ? 'pending' : 'completed',
        },
      };

      if (editingBookingId) {
        const response = await api.put(`/appointments/${editingBookingId}/reschedule`, {
          date: bookingData.date,
          timePeriod: bookingData.timePeriod,
        });
        setBookings((prev) => prev.map((b) => (b._id === editingBookingId ? response.data.appointment : b)));
        setEditingBookingId(null);
        setIsRescheduling(false);
      } else {
        const response = await api.post('/appointments', appointmentData);
        setBookings((prev) => [...prev, response.data.appointment]);
      }
      setShowSuccess(true);
      setCurrentStep(1);
    } catch (error) {
      console.error('Error processing appointment:', error);
      alert('Failed to process appointment. Please try again.');
    }
  };

  const handleSendMessage = async (message: string, bookingId: string) => {
    if (!userId) {
      alert('Please log in to send messages.');
      return;
    }
    try {
      const appointment = bookings.find((b) => b._id === bookingId);
      if (!appointment) return;
      const newMessage = { senderId: userId, receiverId: appointment.doctorId, message };
      const response = await api.post('/messages', newMessage);
      setBookings((prev) =>
        prev.map((b) =>
          b._id === bookingId ? { ...b, messages: [...(b.messages || []), response.data.newMessage] } : b
        )
      );
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    }
  };

  const handleCancel = async (id: string) => {
    if (confirm('Are you sure you want to cancel this appointment?')) {
      try {
        const response = await api.put(`/appointments/${id}/cancel`);
        setBookings((prev) => prev.map((b) => (b._id === id ? response.data.appointment : b)));
      } catch (error) {
        console.error('Error cancelling appointment:', error);
        alert('Failed to cancel appointment. Please try again.');
      }
    }
  };

  const handleReschedule = (id: string) => {
    const bookingToReschedule = bookings.find((b) => b._id === id);
    if (bookingToReschedule) {
      setBookingData({
        doctorId: bookingToReschedule.doctorId,
        doctorName: bookingToReschedule.doctorName,
        specialty: bookingToReschedule.specialty,
        consultationFee: bookingToReschedule.payment.amount,
        appointmentType: bookingToReschedule.type,
        date: bookingToReschedule.date,
        timePeriod: bookingToReschedule.timePeriod,
        patient: bookingToReschedule.patient,
        platformFee: 0,
        messages: bookingToReschedule.messages,
      });
      setEditingBookingId(id);
      setIsRescheduling(true);
      setCurrentPage('home');
      setCurrentStep(3);
    }
  };

  const handleSubscribe = () => {
    setIsSubscribed(true);
    alert('Subscribed successfully! You can now send up to 10 messages per day.');
  };

  const renderStep = () => {
    if (isLoading) {
      return (
        <div className="text-center py-12">
          <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-lg text-muted-foreground mt-4">Loading...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="text-center py-12">
          <p className="text-lg text-red-500">{error}</p>
          <Button onClick={() => window.location.reload()} className="mt-4">
            Retry
          </Button>
        </div>
      );
    }

    switch (currentStep) {
      case 1:
        return <DepartmentsComponent departments={departments} onDepartmentSelect={handleDepartmentSelect} />;
      case 2:
        return (
          <DoctorsComponent
            selectedDepartment={bookingData.specialty}
            doctors={doctors}
            onDoctorSelect={handleDoctorSelect}
            onBack={goToPreviousStep}
          />
        );
      case 3:
        return (
          <ScheduleComponent
            onScheduleConfirm={handleScheduleConfirm}
            onBack={goToPreviousStep}
            bookingData={bookingData}
            isRescheduling={isRescheduling}
          />
        );
      case 4:
        return (
          <PaymentComponent
            bookingData={bookingData}
            onPaymentSuccess={handlePaymentSuccess}
            onBack={goToPreviousStep}
            isRescheduling={isRescheduling}
          />
        );
      default:
        return null;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
          {currentPage === 'home' && renderStep()}
          {currentPage === 'appointments' && (
            <MyAppointmentsComponent
              bookings={bookings}
              onCancel={handleCancel}
              onReschedule={handleReschedule}
              onSendMessage={handleSendMessage}
              isSubscribed={isSubscribed}
              onSubscribe={handleSubscribe}
            />
          )}
          {currentPage === 'profile' && <ProfileComponent />}
          <SuccessModalComponent
            isOpen={showSuccess}
            onClose={() => {
              setShowSuccess(false);
              setCurrentPage('appointments');
            }}
            bookingData={bookingData}
            onSendMessage={handleSendMessage}
            isSubscribed={isSubscribed}
            bookingId={bookingData._id || ''}
          />
          <Toaster />
          <Sonner />
        </Layout>
        <Footer /> 
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default AppointmentBookingPage;
