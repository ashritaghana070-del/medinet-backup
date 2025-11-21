// components/patient/appointment/MyAppointments.tsx
import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle, 
  MessageSquare, 
  QrCode, 
  Video, 
  Stethoscope, 
  Building, 
  Search, 
  ArrowLeft, 
  Download, 
  Home, 
  Users,
  Phone,
  Mail,
  Star,
  FileText,
  ChevronRight,
  Filter,
  X,
  Eye
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface Appointment {
  _id: string;
  hospitalId: string;
  hospitalName: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  department: string;
  date: string;
  time: string;
  consultationType: 'in-person' | 'video' | 'audio';
  status: 'confirmed' | 'completed' | 'cancelled' | 'pending';
  patient: {
    name: string;
    phone: string;
    email: string;
    symptoms?: string;
  };
  payment: {
    method: string;
    amount: number;
    status: 'completed' | 'pending' | 'failed';
    transactionId?: string;
  };
  qrCode?: string;
  location: {
    name: string;
    address: string;
    phone: string;
  };
  createdAt: string;
}

const MyAppointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showQRModal, setShowQRModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [filterDepartment, setFilterDepartment] = useState('all');

  // Mock data - In real app, this would come from your backend
  useEffect(() => {
    const mockAppointments: Appointment[] = [
      {
        _id: '1',
        hospitalId: 'hosp1',
        hospitalName: 'Apollo Hospital',
        doctorId: 'doc1',
        doctorName: 'Dr. Rajesh Kumar',
        specialty: 'Cardiology',
        department: 'Cardiology',
        date: '2024-01-20',
        time: '10:00 AM',
        consultationType: 'in-person',
        status: 'confirmed',
        patient: {
          name: 'John Doe',
          phone: '+1234567890',
          email: 'john@example.com',
          symptoms: 'Chest pain and shortness of breath'
        },
        payment: {
          method: 'Credit Card',
          amount: 500,
          status: 'completed',
          transactionId: 'TXN123456'
        },
        location: {
          name: 'Apollo Hospital',
          address: '123 Medical Center, Delhi, India',
          phone: '+91-11-12345678'
        },
        createdAt: '2024-01-15T10:00:00Z'
      },
      {
        _id: '2',
        hospitalId: 'hosp2',
        hospitalName: 'Max Super Specialty Hospital',
        doctorId: 'doc2',
        doctorName: 'Dr. Priya Sharma',
        specialty: 'Neurology',
        department: 'Neurology',
        date: '2024-01-18',
        time: '2:00 PM',
        consultationType: 'video',
        status: 'completed',
        patient: {
          name: 'John Doe',
          phone: '+1234567890',
          email: 'john@example.com',
          symptoms: 'Headaches and dizziness'
        },
        payment: {
          method: 'UPI',
          amount: 400,
          status: 'completed',
          transactionId: 'TXN123457'
        },
        location: {
          name: 'Max Super Specialty Hospital',
          address: '456 Health Avenue, Delhi, India',
          phone: '+91-11-87654321'
        },
        createdAt: '2024-01-10T14:30:00Z'
      },
      {
        _id: '3',
        hospitalId: 'hosp3',
        hospitalName: 'Fortis Hospital',
        doctorId: 'doc3',
        doctorName: 'Dr. Amit Patel',
        specialty: 'Orthopedics',
        department: 'Orthopedics',
        date: '2024-01-25',
        time: '11:00 AM',
        consultationType: 'in-person',
        status: 'confirmed',
        patient: {
          name: 'John Doe',
          phone: '+1234567890',
          email: 'john@example.com',
          symptoms: 'Knee pain and swelling'
        },
        payment: {
          method: 'Credit Card',
          amount: 600,
          status: 'pending',
          transactionId: 'TXN123458'
        },
        location: {
          name: 'Fortis Hospital',
          address: '789 Bone Street, Delhi, India',
          phone: '+91-11-11223344'
        },
        createdAt: '2024-01-16T09:15:00Z'
      },
      {
        _id: '4',
        hospitalId: 'hosp1',
        hospitalName: 'Apollo Hospital',
        doctorId: 'doc4',
        doctorName: 'Dr. Sunita Reddy',
        specialty: 'Pediatrics',
        department: 'Pediatrics',
        date: '2024-01-12',
        time: '3:00 PM',
        consultationType: 'audio',
        status: 'completed',
        patient: {
          name: 'John Doe',
          phone: '+1234567890',
          email: 'john@example.com'
        },
        payment: {
          method: 'Insurance',
          amount: 300,
          status: 'completed',
          transactionId: 'TXN123459'
        },
        location: {
          name: 'Apollo Hospital',
          address: '123 Medical Center, Delhi, India',
          phone: '+91-11-12345678'
        },
        createdAt: '2024-01-05T16:45:00Z'
      },
      {
        _id: '5',
        hospitalId: 'hosp4',
        hospitalName: 'Medanta Hospital',
        doctorId: 'doc5',
        doctorName: 'Dr. Rohit Malhotra',
        specialty: 'Dermatology',
        department: 'Dermatology',
        date: '2024-01-22',
        time: '4:00 PM',
        consultationType: 'video',
        status: 'cancelled',
        patient: {
          name: 'John Doe',
          phone: '+1234567890',
          email: 'john@example.com',
          symptoms: 'Skin rash and itching'
        },
        payment: {
          method: 'Credit Card',
          amount: 450,
          status: 'failed',
          transactionId: 'TXN123460'
        },
        location: {
          name: 'Medanta Hospital',
          address: '321 Skin Care Road, Delhi, India',
          phone: '+91-11-55667788'
        },
        createdAt: '2024-01-14T11:20:00Z'
      }
    ];

    // Generate QR codes for in-person appointments
    const appointmentsWithQR = mockAppointments.map((appointment) => ({
      ...appointment,
      qrCode: appointment.consultationType === 'in-person' ? generateQRCodeData(appointment) : undefined
    }));

    setAppointments(appointmentsWithQR);
    setLoading(false);
  }, []);

  const generateQRCodeData = (appointment: Appointment): string => {
    const qrData = {
      appointmentId: appointment._id,
      hospitalName: appointment.hospitalName,
      doctorName: appointment.doctorName,
      patientName: appointment.patient.name,
      date: appointment.date,
      time: appointment.time,
      department: appointment.department
    };
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(qrData))}`;
  };

  // Filter appointments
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
      
      // Department filtering
      const departmentMatch = filterDepartment === 'all' || appointment.department === filterDepartment;
      
      // Search filtering
      const searchMatch = 
        appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        appointment.hospitalName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        appointment.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
        appointment.specialty.toLowerCase().includes(searchTerm.toLowerCase());

      return (isUpcoming || isPast || isCancelled) && departmentMatch && searchMatch;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  // Get unique departments for filter
  const departments = ['all', ...new Set(appointments.map(a => a.department))];

  // Stats
  const stats = {
    total: appointments.length,
    upcoming: appointments.filter(a => a.status === 'confirmed' && new Date(a.date) >= currentDate).length,
    completed: appointments.filter(a => a.status === 'completed').length,
    cancelled: appointments.filter(a => a.status === 'cancelled').length
  };

  // Handle actions
  const handleReschedule = (appointment: Appointment) => {
    alert(`Redirecting to reschedule appointment with ${appointment.doctorName}`);
    // In real app: navigate to booking page with pre-filled data
  };

  const handleCancel = (appointment: Appointment) => {
    if (window.confirm(`Are you sure you want to cancel your appointment with ${appointment.doctorName}?`)) {
      // In real app: call API to cancel appointment
      setAppointments(prev => 
        prev.map(a => 
          a._id === appointment._id ? { ...a, status: 'cancelled' } : a
        )
      );
      alert('Appointment cancelled successfully');
    }
  };

  const handleShowQRCode = (appointment: Appointment) => {
    if (appointment.consultationType !== 'in-person') {
      alert('QR code is only available for in-person appointments');
      return;
    }
    setSelectedAppointment(appointment);
    setShowQRModal(true);
  };

  const handleViewDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowDetailsModal(true);
  };

  const getConsultationTypeIcon = (type: string) => {
    switch (type) {
      case 'in-person': return <MapPin className="w-4 h-4" />;
      case 'video': return <Video className="w-4 h-4" />;
      case 'audio': return <Phone className="w-4 h-4" />;
      default: return <Stethoscope className="w-4 h-4" />;
    }
  };

  const getConsultationTypeText = (type: string) => {
    switch (type) {
      case 'in-person': return 'In-Person Visit';
      case 'video': return 'Video Consultation';
      case 'audio': return 'Phone Consultation';
      default: return type;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-700';
      case 'completed': return 'bg-blue-100 text-blue-700';
      case 'cancelled': return 'bg-red-100 text-red-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getPaymentStatusColor = (status: string) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-700';
      case 'pending': return 'bg-yellow-100 text-yellow-700';
      case 'failed': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your appointments...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center space-x-4">
              <Link
                to="/medical-booking"
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors p-2 rounded-lg hover:bg-gray-100"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Booking Page
              </Link>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">My Appointments</h1>
                <p className="text-gray-600 text-sm">Manage and track your medical appointments</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search doctors, hospitals, or departments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-full sm:w-64"
                />
              </div>
              <Link
                to="/medical-booking"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-xl font-medium shadow-sm transition-all duration-200 flex items-center justify-center"
              >
                <Calendar className="w-4 h-4 mr-2" />
                Book New Appointment
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Total Appointments</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
              <Calendar className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Upcoming</p>
                <p className="text-2xl font-bold text-gray-900">{stats.upcoming}</p>
              </div>
              <Clock className="w-8 h-8 text-green-500" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Completed</p>
                <p className="text-2xl font-bold text-gray-900">{stats.completed}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500">Cancelled</p>
                <p className="text-2xl font-bold text-gray-900">{stats.cancelled}</p>
              </div>
              <X className="w-8 h-8 text-red-500" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 mb-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-4">
              <Filter className="w-5 h-5 text-gray-400" />
              <span className="font-medium text-gray-700">Filter by:</span>
              
              {/* Department Filter */}
              <select
                value={filterDepartment}
                onChange={(e) => setFilterDepartment(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="all">All Departments</option>
                {departments.filter(dept => dept !== 'all').map((dept) => (
                  <option key={dept} value={dept}>{dept}</option>
                ))}
              </select>
            </div>

            {/* Tabs */}
            <div className="flex space-x-1 bg-gray-100 p-1 rounded-xl">
              {[
                { id: 'upcoming', name: 'Upcoming', count: stats.upcoming },
                { id: 'past', name: 'Past', count: stats.completed },
                { id: 'cancelled', name: 'Cancelled', count: stats.cancelled }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 ${
                    activeTab === tab.id
                      ? 'bg-white text-blue-600 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <span>{tab.name}</span>
                  <span className="bg-gray-200 text-gray-600 text-xs px-2 py-1 rounded-full">
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Appointment Cards */}
        {filteredAppointments.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl shadow-sm border border-gray-200">
            <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No appointments found</h3>
            <p className="text-gray-500 mb-6">
              {activeTab === 'upcoming' 
                ? "You don't have any upcoming appointments."
                : `No ${activeTab} appointments match your current filters.`
              }
            </p>
            <Link
              to="/hospital-info"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium inline-flex items-center"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Book New Appointment
            </Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {filteredAppointments.map((appointment) => (
              <div
                key={appointment._id}
                className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 border border-gray-200 overflow-hidden"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <Building className="w-5 h-5 text-blue-600" />
                      <span className="font-semibold text-gray-900">{appointment.hospitalName}</span>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                      {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                    {/* Left Section - Doctor & Appointment Details */}
                    <div className="flex-1">
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <Stethoscope className="w-6 h-6 text-blue-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900">{appointment.doctorName}</h3>
                          <p className="text-gray-600">{appointment.specialty}</p>
                          <p className="text-sm text-gray-500">{appointment.department}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4 text-gray-400" />
                          <span>{new Date(appointment.date).toLocaleDateString('en-US', { 
                            weekday: 'short', 
                            year: 'numeric', 
                            month: 'short', 
                            day: 'numeric' 
                          })}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Clock className="w-4 h-4 text-gray-400" />
                          <span>{appointment.time}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          {getConsultationTypeIcon(appointment.consultationType)}
                          <span>{getConsultationTypeText(appointment.consultationType)}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4 text-gray-400" />
                          <span className="truncate">{appointment.location.address}</span>
                        </div>
                      </div>

                      {appointment.patient.symptoms && (
                        <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                          <p className="text-sm text-yellow-800">
                            <span className="font-medium">Symptoms: </span>
                            {appointment.patient.symptoms}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right Section - Payment & Actions */}
                    <div className="lg:w-64 space-y-4">
                      {/* Payment Info */}
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">Amount:</span>
                          <span className="font-bold text-gray-900">₹{appointment.payment.amount}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Status:</span>
                          <span className={`px-2 py-1 rounded-full text-xs ${getPaymentStatusColor(appointment.payment.status)}`}>
                            {appointment.payment.status}
                          </span>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2">
                        <button
                          onClick={() => handleViewDetails(appointment)}
                          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors flex items-center justify-center"
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View Details
                        </button>
                        
                        {appointment.status === 'confirmed' && (
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={() => handleReschedule(appointment)}
                              className="bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors"
                            >
                              Reschedule
                            </button>
                            <button
                              onClick={() => handleCancel(appointment)}
                              className="bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-lg hover:bg-gray-50 text-sm font-medium transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        )}

                        {appointment.consultationType === 'in-person' && appointment.status === 'confirmed' && (
                          <button
                            onClick={() => handleShowQRCode(appointment)}
                            className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 text-sm font-medium transition-colors flex items-center justify-center"
                          >
                            <QrCode className="w-4 h-4 mr-2" />
                            Show QR Code
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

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
                    <span>Hospital:</span>
                    <span className="font-medium">{selectedAppointment.hospitalName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Doctor:</span>
                    <span className="font-medium">{selectedAppointment.doctorName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-medium">{new Date(selectedAppointment.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">{selectedAppointment.time}</span>
                  </div>
                </div>
              </div>

              <div className="text-center text-xs text-gray-500 mb-4">
                Show this QR code at the hospital reception for check-in
              </div>

              <div className="flex justify-center">
                <button
                  onClick={() => setShowQRModal(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm font-medium transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Appointment Details Modal */}
      {showDetailsModal && selectedAppointment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <h3 className="text-xl font-bold text-gray-900">Appointment Details</h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-6">
                {/* Hospital & Doctor Info */}
                <div className="bg-blue-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Appointment Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Hospital:</span>
                      <p className="font-medium">{selectedAppointment.hospitalName}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Doctor:</span>
                      <p className="font-medium">{selectedAppointment.doctorName}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Specialty:</span>
                      <p className="font-medium">{selectedAppointment.specialty}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Department:</span>
                      <p className="font-medium">{selectedAppointment.department}</p>
                    </div>
                  </div>
                </div>

                {/* Schedule */}
                <div className="bg-gray-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Schedule</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-600">Date:</span>
                        <p className="font-medium">{new Date(selectedAppointment.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-600">Time:</span>
                        <p className="font-medium">{selectedAppointment.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {getConsultationTypeIcon(selectedAppointment.consultationType)}
                      <div>
                        <span className="text-gray-600">Type:</span>
                        <p className="font-medium">{getConsultationTypeText(selectedAppointment.consultationType)}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <div>
                        <span className="text-gray-600">Location:</span>
                        <p className="font-medium">{selectedAppointment.location.name}</p>
                      </div>
                    </div>
                  </div>
                  {selectedAppointment.location.address && (
                    <p className="text-sm text-gray-600 mt-2">
                      <MapPin className="w-3 h-3 inline mr-1" />
                      {selectedAppointment.location.address}
                    </p>
                  )}
                </div>

                {/* Patient Information */}
                <div className="bg-green-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Patient Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Name:</span>
                      <p className="font-medium">{selectedAppointment.patient.name}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Phone:</span>
                      <p className="font-medium">{selectedAppointment.patient.phone}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <p className="font-medium">{selectedAppointment.patient.email}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(selectedAppointment.status)}`}>
                        {selectedAppointment.status}
                      </span>
                    </div>
                  </div>
                  {selectedAppointment.patient.symptoms && (
                    <div className="mt-3">
                      <span className="text-gray-600">Symptoms:</span>
                      <p className="font-medium mt-1">{selectedAppointment.patient.symptoms}</p>
                    </div>
                  )}
                </div>

                {/* Payment Information */}
                <div className="bg-purple-50 rounded-xl p-4">
                  <h4 className="font-semibold text-gray-900 mb-3">Payment Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Amount:</span>
                      <p className="font-medium">₹{selectedAppointment.payment.amount}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Method:</span>
                      <p className="font-medium">{selectedAppointment.payment.method}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Status:</span>
                      <span className={`px-2 py-1 rounded-full text-xs ${getPaymentStatusColor(selectedAppointment.payment.status)}`}>
                        {selectedAppointment.payment.status}
                      </span>
                    </div>
                    {selectedAppointment.payment.transactionId && (
                      <div>
                        <span className="text-gray-600">Transaction ID:</span>
                        <p className="font-medium">{selectedAppointment.payment.transactionId}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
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

export default MyAppointments;