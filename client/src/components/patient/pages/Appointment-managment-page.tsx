import React, { useState, useEffect } from 'react';
import api from '../api'; // Import Axios instance
import { Calendar, Clock, MapPin, CheckCircle, MessageSquare, QrCode, Video, Stethoscope, Brain, Building, Search, ArrowLeft, Download, Home, Users } from 'lucide-react';

interface Appointment {
  _id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  category: 'hospital' | 'doctor' | 'mental-health' | 'chatbot';
  date: string;
  timePeriod: string;
  type: 'in-person' | 'virtual';
  status: 'confirmed' | 'completed' | 'cancelled' | 'pending';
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
  qrCode?: string;
  bookingMethod: 'hospital-booking' | 'direct-doctor' | 'mental-health-platform' | 'chatbot-referral';
  location: {
    name: string;
    type: 'hospital' | 'clinic' | 'personal-clinic' | 'home-visit' | 'virtual';
    address?: string;
  };
}

const AppointmentManagement: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'hospital' | 'doctor' | 'mental-health' | 'chatbot'>('all');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [messageContent, setMessageContent] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [userId] = useState('user123');

  // Mock data with hospital names, clinic names, and location details
  useEffect(() => {
    const mockAppointments: Appointment[] = [
      {
        _id: '1',
        doctorId: 'doc1',
        doctorName: 'Dr. Sarah Johnson',
        specialty: 'Cardiology',
        category: 'hospital',
        date: '2024-12-20',
        timePeriod: '10:00 AM - 11:00 AM',
        type: 'in-person',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Credit Card', amount: 150, status: 'completed' },
        bookingMethod: 'hospital-booking',
        location: {
          name: 'City General Hospital',
          type: 'hospital',
          address: '123 Medical Center Dr, New York, NY'
        }
      },
      {
        _id: '2',
        doctorId: 'doc2',
        doctorName: 'Dr. Mike Chen',
        specialty: 'Dermatology',
        category: 'doctor',
        date: '2024-12-18',
        timePeriod: '2:00 PM - 3:00 PM',
        type: 'virtual',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'PayPal', amount: 120, status: 'completed' },
        bookingMethod: 'direct-doctor',
        location: {
          name: 'Virtual Consultation',
          type: 'virtual'
        }
      },
      {
        _id: '3',
        doctorId: 'doc3',
        doctorName: 'Dr. Emily Davis',
        specialty: 'Psychiatry',
        category: 'mental-health',
        date: '2024-12-15',
        timePeriod: '4:00 PM - 5:00 PM',
        type: 'virtual',
        status: 'completed',
        patient: { name: 'John Doe', phone: '+1234567890', notes: 'Follow-up session' },
        payment: { method: 'Insurance', amount: 200, status: 'completed' },
        bookingMethod: 'mental-health-platform',
        location: {
          name: 'Mind Wellness Center',
          type: 'clinic',
          address: '456 Therapy Lane, Boston, MA'
        }
      },
      {
        _id: '4',
        doctorId: 'doc4',
        doctorName: 'Dr. Robert Wilson',
        specialty: 'General Medicine',
        category: 'hospital',
        date: '2024-12-10',
        timePeriod: '9:00 AM - 10:00 AM',
        type: 'in-person',
        status: 'completed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Credit Card', amount: 100, status: 'completed' },
        bookingMethod: 'hospital-booking',
        location: {
          name: 'Community Health Hospital',
          type: 'hospital',
          address: '789 Health Ave, Chicago, IL'
        }
      },
      {
        _id: '5',
        doctorId: 'doc5',
        doctorName: 'Dr. Lisa Park',
        specialty: 'Psychology',
        category: 'mental-health',
        date: '2024-12-25',
        timePeriod: '11:00 AM - 12:00 PM',
        type: 'virtual',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Credit Card', amount: 180, status: 'pending' },
        bookingMethod: 'chatbot-referral',
        location: {
          name: 'Virtual Session',
          type: 'virtual'
        }
      },
      {
        _id: '6',
        doctorId: 'doc6',
        doctorName: 'Dr. James Miller',
        specialty: 'Pediatrics',
        category: 'doctor',
        date: '2024-12-22',
        timePeriod: '3:00 PM - 4:00 PM',
        type: 'in-person',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Insurance', amount: 90, status: 'completed' },
        bookingMethod: 'direct-doctor',
        location: {
          name: 'Kids Care Clinic',
          type: 'clinic',
          address: '321 Pediatric St, Miami, FL'
        }
      },
      {
        _id: '7',
        doctorId: 'doc7',
        doctorName: 'Dr. Maria Garcia',
        specialty: 'Orthopedics',
        category: 'hospital',
        date: '2024-12-28',
        timePeriod: '1:00 PM - 2:00 PM',
        type: 'in-person',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Credit Card', amount: 200, status: 'pending' },
        bookingMethod: 'hospital-booking',
        location: {
          name: 'Advanced Orthopedic Center',
          type: 'hospital',
          address: '654 Bone St, Los Angeles, CA'
        }
      },
      {
        _id: '8',
        doctorId: 'doc8',
        doctorName: 'Dr. David Kim',
        specialty: 'Dentistry',
        category: 'doctor',
        date: '2024-12-30',
        timePeriod: '10:30 AM - 11:30 AM',
        type: 'in-person',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Cash', amount: 80, status: 'pending' },
        bookingMethod: 'direct-doctor',
        location: {
          name: 'Smile Dental Clinic',
          type: 'personal-clinic',
          address: '987 Tooth Ave, Seattle, WA'
        }
      },
      {
        _id: '9',
        doctorId: 'doc9',
        doctorName: 'Dr. Amanda White',
        specialty: 'Psychotherapy',
        category: 'mental-health',
        date: '2024-12-17',
        timePeriod: '5:00 PM - 6:00 PM',
        type: 'virtual',
        status: 'completed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Credit Card', amount: 150, status: 'completed' },
        bookingMethod: 'mental-health-platform',
        location: {
          name: 'Online Therapy Session',
          type: 'virtual'
        }
      },
      {
        _id: '10',
        doctorId: 'doc10',
        doctorName: 'Dr. Richard Brown',
        specialty: 'General Surgery',
        category: 'hospital',
        date: '2024-12-19',
        timePeriod: '8:00 AM - 9:00 AM',
        type: 'in-person',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Insurance', amount: 300, status: 'completed' },
        bookingMethod: 'hospital-booking',
        location: {
          name: 'Metropolitan Surgical Center',
          type: 'hospital',
          address: '147 Surgery Blvd, Houston, TX'
        }
      },
      {
        _id: '11',
        doctorId: 'doc11',
        doctorName: 'Dr. Susan Lee',
        specialty: 'Nutrition',
        category: 'doctor',
        date: '2024-12-23',
        timePeriod: '2:30 PM - 3:30 PM',
        type: 'virtual',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'PayPal', amount: 95, status: 'pending' },
        bookingMethod: 'direct-doctor',
        location: {
          name: 'Virtual Nutrition Consult',
          type: 'virtual'
        }
      },
      {
        _id: '12',
        doctorId: 'doc12',
        doctorName: 'Dr. Kevin Patel',
        specialty: 'Cardiology',
        category: 'hospital',
        date: '2024-12-24',
        timePeriod: '11:00 AM - 12:00 PM',
        type: 'in-person',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Credit Card', amount: 175, status: 'completed' },
        bookingMethod: 'hospital-booking',
        location: {
          name: 'Heart Care Institute',
          type: 'hospital',
          address: '258 Cardiac Rd, Phoenix, AZ'
        }
      },
      {
        _id: '13',
        doctorId: 'doc13',
        doctorName: 'Dr. Jennifer Taylor',
        specialty: 'Physical Therapy',
        category: 'doctor',
        date: '2024-12-26',
        timePeriod: '4:00 PM - 5:00 PM',
        type: 'in-person',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Insurance', amount: 120, status: 'pending' },
        bookingMethod: 'direct-doctor',
        location: {
          name: 'Movement Therapy Clinic',
          type: 'clinic',
          address: '369 Recovery St, Denver, CO'
        }
      },
      {
        _id: '14',
        doctorId: 'doc14',
        doctorName: 'Dr. Thomas Clark',
        specialty: 'Psychiatry',
        category: 'mental-health',
        date: '2024-12-27',
        timePeriod: '3:30 PM - 4:30 PM',
        type: 'virtual',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Credit Card', amount: 220, status: 'pending' },
        bookingMethod: 'chatbot-referral',
        location: {
          name: 'Online Psychiatric Evaluation',
          type: 'virtual'
        }
      },
      {
        _id: '15',
        doctorId: 'doc15',
        doctorName: 'Dr. Nancy Adams',
        specialty: 'Dermatology',
        category: 'doctor',
        date: '2024-12-29',
        timePeriod: '1:30 PM - 2:30 PM',
        type: 'in-person',
        status: 'confirmed',
        patient: { name: 'John Doe', phone: '+1234567890' },
        payment: { method: 'Cash', amount: 110, status: 'pending' },
        bookingMethod: 'direct-doctor',
        location: {
          name: 'Skin Health Center',
          type: 'personal-clinic',
          address: '753 Skin Care Ave, Atlanta, GA'
        }
      }
    ];

    // Generate QR codes only for in-person appointments
    const appointmentsWithQR = mockAppointments.map((appointment) => ({
      ...appointment,
      qrCode: appointment.type === 'in-person' ? generateQRCodeData(appointment) : undefined
    }));
    setAppointments(appointmentsWithQR);
  }, []);

  // Generate QR code data only for in-person appointments
  const generateQRCodeData = (appointment: Appointment): string => {
    const qrData = {
      appointmentId: appointment._id,
      doctorName: appointment.doctorName,
      patientName: appointment.patient.name,
      date: appointment.date,
      time: appointment.timePeriod,
      location: appointment.location.name,
      type: appointment.type
    };
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(qrData))}`;
  };

  // Filter appointments - show maximum 15 appointments
  const currentDate = new Date();
  const filteredAppointments = appointments
    .filter((appointment) => {
      // Tab filtering
      const isUpcoming =
        activeTab === 'upcoming' &&
        appointment.status === 'confirmed' &&
        new Date(appointment.date) >= currentDate;
      const isPast =
        activeTab === 'past' &&
        (appointment.status === 'completed' || new Date(appointment.date) < currentDate);
      const isCancelled = activeTab === 'cancelled' && appointment.status === 'cancelled';
      
      // Category filtering
      const categoryMatch = selectedCategory === 'all' || appointment.category === selectedCategory;
      
      // Search filtering
      const searchMatch = appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         appointment.location.name.toLowerCase().includes(searchTerm.toLowerCase());

      return (isUpcoming || isPast || isCancelled) && categoryMatch && searchMatch;
    })
    .slice(0, 15); // Limit to maximum 15 appointments

  // Category configuration
  const categories = [
    { id: 'all', name: 'All Appointments', icon: Calendar, color: 'bg-gray-500', count: Math.min(appointments.length, 15) },
    { id: 'hospital', name: 'Hospital Visits', icon: Building, color: 'bg-blue-500', count: Math.min(appointments.filter(a => a.category === 'hospital').length, 15) },
    { id: 'doctor', name: 'Doctor Consultations', icon: Stethoscope, color: 'bg-green-500', count: Math.min(appointments.filter(a => a.category === 'doctor').length, 15) },
    { id: 'mental-health', name: 'Mental Health', icon: Brain, color: 'bg-purple-500', count: Math.min(appointments.filter(a => a.category === 'mental-health').length, 15) },
    { id: 'chatbot', name: 'Chatbot Referrals', icon: MessageSquare, color: 'bg-orange-500', count: Math.min(appointments.filter(a => a.category === 'chatbot').length, 15) }
  ];

  // Handle actions
  const handleReschedule = async (appointment: Appointment) => {
    alert(`Rescheduling appointment with ${appointment.doctorName}`);
  };

  const handleCancel = async (appointment: Appointment) => {
    if (window.confirm(`Are you sure you want to cancel your appointment with ${appointment.doctorName}?`)) {
      try {
        const response = await api.put(`/appointments/${appointment._id}/cancel`);
        setAppointments((prev) =>
          prev.map((a) => (a._id === appointment._id ? response.data.appointment : a))
        );
      } catch (error) {
        console.error('Error cancelling appointment:', error);
        alert('Failed to cancel appointment. Please try again.');
      }
    }
  };

  const handleSendMessage = async () => {
    if (!selectedAppointment) return;
    try {
      const newMessage = {
        senderId: userId,
        receiverId: selectedAppointment.doctorId,
        message: messageContent,
      };
      await api.post('/messages', newMessage);
      setShowMessageModal(false);
      setMessageContent('');
      alert('Message sent successfully.');
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
    }
  };

  const handleShowQRCode = (appointment: Appointment) => {
    if (appointment.type === 'virtual') {
      alert('QR code is only available for in-person appointments');
      return;
    }
    setSelectedAppointment(appointment);
    setShowQRModal(true);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'hospital': return <Building className="w-4 h-4" />;
      case 'doctor': return <Stethoscope className="w-4 h-4" />;
      case 'mental-health': return <Brain className="w-4 h-4" />;
      case 'chatbot': return <MessageSquare className="w-4 h-4" />;
      default: return <Calendar className="w-4 h-4" />;
    }
  };

  const getLocationIcon = (locationType: string) => {
    switch (locationType) {
      case 'hospital': return <Building className="w-4 h-4" />;
      case 'clinic': return <Users className="w-4 h-4" />;
      case 'personal-clinic': return <Home className="w-4 h-4" />;
      case 'home-visit': return <MapPin className="w-4 h-4" />;
      case 'virtual': return <Video className="w-4 h-4" />;
      default: return <MapPin className="w-4 h-4" />;
    }
  };

  const getBookingMethodText = (method: string) => {
    switch (method) {
      case 'hospital-booking': return 'Hospital Booking';
      case 'direct-doctor': return 'Direct Doctor';
      case 'mental-health-platform': return 'Mental Health Platform';
      case 'chatbot-referral': return 'Chatbot Referral';
      default: return method;
    }
  };

  const getLocationTypeText = (type: string) => {
    switch (type) {
      case 'hospital': return 'Hospital';
      case 'clinic': return 'Medical Clinic';
      case 'personal-clinic': return 'Private Clinic';
      case 'home-visit': return 'Home Visit';
      case 'virtual': return 'Virtual Consultation';
      default: return type;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => window.history.back()}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors p-2 rounded-lg hover:bg-gray-100"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">My Appointments</h1>
                <p className="text-gray-600 text-sm">Manage and track your medical consultations</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search doctors, specialties, or locations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
                />
              </div>
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium shadow-sm transition-all duration-200 flex items-center justify-center"
                onClick={() => (window.location.href = "/appointment-booking")}
              >
                <Calendar className="w-4 h-4 mr-2" />
                New Appointment
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Appointments</p>
                <p className="text-2xl font-bold text-gray-900">{Math.min(appointments.length, 15)}</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Upcoming</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.min(appointments.filter(a => a.status === 'confirmed' && new Date(a.date) >= currentDate).length, 15)}
                </p>
              </div>
              <Clock className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">In-Person</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.min(appointments.filter(a => a.type === 'in-person').length, 15)}
                </p>
              </div>
              <MapPin className="w-8 h-8 text-purple-500" />
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Virtual</p>
                <p className="text-2xl font-bold text-gray-900">
                  {Math.min(appointments.filter(a => a.type === 'virtual').length, 15)}
                </p>
              </div>
              <Video className="w-8 h-8 text-orange-500" />
            </div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Appointment Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id as any)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'border-blue-500 bg-blue-50 shadow-sm'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg ${category.color} text-white`}>
                        <IconComponent className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-gray-900">{category.name}</span>
                    </div>
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                      {category.count}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex space-x-8">
            {[
              { id: 'upcoming', name: 'Upcoming', count: Math.min(appointments.filter(a => a.status === 'confirmed' && new Date(a.date) >= currentDate).length, 15) },
              { id: 'past', name: 'Past', count: Math.min(appointments.filter(a => a.status === 'completed' || new Date(a.date) < currentDate).length, 15) },
              { id: 'cancelled', name: 'Cancelled', count: Math.min(appointments.filter(a => a.status === 'cancelled').length, 15) }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-1 text-sm font-semibold border-b-2 transition-all duration-200 flex items-center space-x-2 ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <span>{tab.name}</span>
                <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>

        {/* Appointment Cards */}
        {filteredAppointments.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
            <p className="text-gray-500 mb-6">No appointments match your current filters</p>
            <button
              onClick={() => (window.location.href = "/appointment-booking")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium"
            >
              Book New Appointment
            </button>
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment._id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <div className="flex items-center space-x-2">
                        {getCategoryIcon(appointment.category)}
                        <span className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                          {appointment.category.replace('-', ' ')}
                        </span>
                      </div>
                      <span className="text-xs bg-white px-2 py-1 rounded-full text-gray-600 border">
                        {getBookingMethodText(appointment.bookingMethod)}
                      </span>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        appointment.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : appointment.status === 'completed'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-red-100 text-red-700'
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-900 mt-2">{appointment.doctorName}</h3>
                  <p className="text-gray-600">{appointment.specialty}</p>
                  
                  {/* Location Information */}
                  <div className="flex items-center space-x-2 mt-2 text-sm text-gray-600">
                    {getLocationIcon(appointment.location.type)}
                    <span className="font-medium">{appointment.location.name}</span>
                    <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">
                      {getLocationTypeText(appointment.location.type)}
                    </span>
                  </div>
                  {appointment.location.address && (
                    <p className="text-xs text-gray-500 mt-1 flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      {appointment.location.address}
                    </p>
                  )}
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span>{new Date(appointment.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <span>{appointment.timePeriod}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {appointment.type === 'virtual' ? (
                        <Video className="w-4 h-4 text-blue-500" />
                      ) : (
                        <MapPin className="w-4 h-4 text-green-500" />
                      )}
                      <span className="capitalize">{appointment.type}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
                      <span>{appointment.patient.name}</span>
                    </div>
                  </div>

                  {/* Payment Info */}
                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center text-sm">
                      <div>
                        <span className="text-gray-500">Payment: </span>
                        <span className="font-medium">{appointment.payment.method}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="font-semibold">${appointment.payment.amount}</span>
                        <span
                          className={`px-2 py-1 rounded-full text-xs ${
                            appointment.payment.status === 'completed'
                              ? 'bg-green-100 text-green-700'
                              : appointment.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {appointment.payment.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {appointment.patient.notes && (
                    <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                      <p className="text-sm text-yellow-800">{appointment.patient.notes}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {appointment.status === 'confirmed' && (
                      <>
                        <button
                          onClick={() => handleReschedule(appointment)}
                          className="flex-1 min-w-[120px] bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-xl hover:bg-gray-50 text-sm font-medium transition-colors"
                        >
                          <Calendar className="inline w-4 h-4 mr-2" />
                          Reschedule
                        </button>
                        <button
                          onClick={() => handleCancel(appointment)}
                          className="flex-1 min-w-[120px] bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-xl hover:bg-gray-50 text-sm font-medium transition-colors"
                        >
                          <CheckCircle className="inline w-4 h-4 mr-2" />
                          Cancel
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleShowQRCode(appointment)}
                      disabled={appointment.type === 'virtual'}
                      className={`flex-1 min-w-[120px] py-2 px-3 rounded-xl text-sm font-medium shadow-sm transition-colors flex items-center justify-center ${
                        appointment.type === 'virtual'
                          ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                          : 'bg-green-600 text-white hover:bg-green-700'
                      }`}
                    >
                      <QrCode className="w-4 h-4 mr-2" />
                      {appointment.type === 'virtual' ? 'QR Not Available' : 'Show QR'}
                    </button>
                    <button
                      onClick={() => {
                        setSelectedAppointment(appointment);
                        setShowMessageModal(true);
                      }}
                      className="flex-1 min-w-[120px] bg-blue-600 text-white py-2 px-3 rounded-xl hover:bg-blue-700 text-sm font-medium shadow-sm transition-colors flex items-center justify-center"
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Message
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Show maximum limit message */}
        {filteredAppointments.length === 15 && (
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              Showing maximum 15 appointments. Use filters to narrow down your results.
            </p>
          </div>
        )}
      </main>

      {/* Message Modal */}
      {showMessageModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Message {selectedAppointment.doctorName}
              </h3>
              <textarea
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                className="w-full h-32 p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm resize-none"
                placeholder="Type your message here..."
              />
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="px-4 py-2 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-sm font-medium shadow-sm transition-colors"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                Appointment QR Code
              </h3>
              
              <div className="flex justify-center mb-4">
                {selectedAppointment.qrCode ? (
                  <img 
                    src={selectedAppointment.qrCode} 
                    alt="Appointment QR Code" 
                    className="w-48 h-48 border-4 border-white rounded-lg shadow-lg"
                  />
                ) : (
                  <div className="w-48 h-48 bg-gray-100 flex items-center justify-center rounded-lg">
                    <span className="text-gray-500">QR Code not available</span>
                  </div>
                )}
              </div>

              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <div className="text-sm text-gray-600 space-y-2">
                  <div className="flex justify-between">
                    <span>Doctor:</span>
                    <span className="font-medium">{selectedAppointment.doctorName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Location:</span>
                    <span className="font-medium">{selectedAppointment.location.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{new Date(selectedAppointment.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">{selectedAppointment.timePeriod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span className="font-medium capitalize">{selectedAppointment.type}</span>
                  </div>
                </div>
              </div>

              <div className="text-center text-xs text-gray-500 mb-4">
                Show this QR code at the reception for check-in
              </div>

              <div className="flex justify-center space-x-3">
                <button className="flex items-center text-blue-600 hover:text-blue-700 text-sm">
                  <Download className="w-4 h-4 mr-1" />
                  Download
                </button>
                <button
                  onClick={() => setShowQRModal(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 text-sm font-medium shadow-sm transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AppointmentManagement;