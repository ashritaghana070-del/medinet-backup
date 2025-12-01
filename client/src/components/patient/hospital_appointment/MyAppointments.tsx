import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Stethoscope, 
  CreditCard, 
  Wallet, 
  QrCode,
  CheckCircle,
  XCircle,
  ClockIcon,
  Search,
  Download,
  Phone,
  Mail,
  AlertCircle,
  Server,
  User,
  Building,
  FileText,
  Trash2,
  Eye,
  ChevronDown,
  ChevronUp,
  Filter,
  RotateCcw,
  ArrowLeft,
  Frown,
  Shield,
  Zap,
  Hospital
} from 'lucide-react';

// SAFER interfaces with optional fields
interface Patient {
  name?: string;
  email?: string;
  phone?: string;
  age?: number;
  gender?: string;
}

interface Doctor {
  _id?: string;
  id?: number;
  name?: string;
  specialization?: string;
  qualifications?: string[];
  consultationFee?: number;
}

interface Hospital {
  _id?: string;
  name?: string;
  address?: string;
  city?: string;
}

interface Payment {
  method?: 'card' | 'upi' | 'cash';
  amount?: number;
  status?: string;
}

interface Appointment {
  _id: string;
  patient: Patient;
  doctor: Doctor;
  hospital: Hospital;
  department?: string;
  date?: string;
  time?: string;
  consultationType?: 'in-person' | 'video' | 'audio';
  symptoms?: string;
  payment: Payment;
  appointmentId?: string;
  status?: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no-show';
  createdAt?: string;
  updatedAt?: string;
}

const MyAppointments: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [patientEmail, setPatientEmail] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [useMockData, setUseMockData] = useState(false);
  const [expandedAppointments, setExpandedAppointments] = useState<Set<string>>(new Set());
  const [cancellingAppointment, setCancellingAppointment] = useState<string | null>(null);
  const [showSearchForm, setShowSearchForm] = useState(true);
  const [hasSearched, setHasSearched] = useState(false);

  // Safe getter functions to prevent undefined errors
  const safeGet = <T,>(value: T | undefined, defaultValue: T): T => {
    return value !== undefined && value !== null ? value : defaultValue;
  };

  const safeGetString = (value: any, defaultValue: string = ''): string => {
    if (typeof value === 'string') return value;
    if (typeof value === 'number') return value.toString();
    return defaultValue;
  };

  const safeGetArray = <T,>(value: T[] | undefined, defaultValue: T[] = []): T[] => {
    return Array.isArray(value) ? value : defaultValue;
  };

  const getDoctorName = (doctor: Doctor): string => {
    return safeGetString(doctor?.name, 'Unknown Doctor');
  };

  const getHospitalName = (hospital: Hospital): string => {
    return safeGetString(hospital?.name, 'Unknown Hospital');
  };

  const getQualifications = (doctor: Doctor): string => {
    const quals = safeGetArray(doctor?.qualifications, ['MBBS']);
    return quals.slice(0, 2).join(', ') + (quals.length > 2 ? '...' : '');
  };

  // Mock data
  const mockAppointments: Appointment[] = [
    {
      _id: '1',
      patient: {
        name: 'John Doe',
        email: 'john@example.com',
        phone: '+91 98765 43210',
        age: 35,
        gender: 'Male'
      },
      doctor: {
        name: 'Dr. Bikash Mishra',
        specialization: 'Cardiology',
        qualifications: ['MBBS', 'MD', 'DM Cardiology'],
      },
      hospital: {
        name: 'AIIMS Bhubaneswar',
        address: 'Sijua, Patrapada, Bhubaneswar',
        city: 'Bhubaneswar'
      },
      department: 'Cardiology',
      date: new Date().toISOString(),
      time: '10:00 AM',
      consultationType: 'in-person',
      symptoms: 'Chest pain and discomfort',
      payment: {
        method: 'card',
        amount: 1000,
        status: 'completed'
      },
      appointmentId: 'APT123456',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
  ];

  // Fetch appointments from backend
  const fetchAppointments = async (email: string = '', phone: string = '') => {
    try {
      setLoading(true);
      setError('');
      setHasSearched(true);

      // If we're using mock data, skip API call
      if (useMockData) {
        setTimeout(() => {
          console.log('Using mock appointments');
          setAppointments(mockAppointments);
          setFilteredAppointments(mockAppointments);
          setLoading(false);
          setShowSearchForm(false);
        }, 1000);
        return;
      }

      const params = new URLSearchParams();
      if (email) params.append('patientEmail', email);
      if (phone) params.append('patientPhone', phone);

      console.log('Fetching appointments...');
      const apiUrl = `http://localhost:4000/api/appointments?${params.toString()}`;
      console.log('API URL:', apiUrl);
      
      const response = await fetch(apiUrl, {
        headers: {
          'Accept': 'application/json',
        }
      });
      
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Response error:', errorText);
        throw new Error(`Server error: ${response.status}`);
      }

      const result = await response.json();
      console.log('Backend response:', result);
      
      if (result.success) {
        const appointmentsData = result.data || [];
        console.log('Raw appointments data:', appointmentsData);
        
        // Transform and validate data SAFELY
        const cleanedAppointments = appointmentsData.map((apt: any, index: number) => {
          console.log(`Processing appointment ${index}:`, apt);
          
          // Safely extract data with defaults
          return {
            _id: apt._id || apt.id || `appt-${index}-${Date.now()}`,
            patient: {
              name: apt.patient?.name || apt.patientName || '',
              email: apt.patient?.email || apt.patientEmail || '',
              phone: apt.patient?.phone || apt.patientPhone || '',
              age: apt.patient?.age || 0,
              gender: apt.patient?.gender || ''
            },
            doctor: {
              _id: apt.doctor?._id || apt.doctorId,
              id: apt.doctor?.id || 0,
              name: apt.doctor?.name || 'Unknown Doctor',
              specialization: apt.doctor?.specialization || 'General',
              qualifications: Array.isArray(apt.doctor?.qualifications) 
                ? apt.doctor.qualifications 
                : ['MBBS'],
              consultationFee: apt.doctor?.consultationFee || apt.doctor?.fees || 0
            },
            hospital: {
              _id: apt.hospital?._id || apt.hospitalId,
              name: apt.hospital?.name || 'Unknown Hospital',
              address: apt.hospital?.address || '',
              city: apt.hospital?.city || ''
            },
            department: apt.department || 'General',
            date: apt.date || new Date().toISOString(),
            time: apt.time || '00:00',
            consultationType: apt.consultationType || 'in-person',
            symptoms: apt.symptoms || apt.notes || 'Not specified',
            payment: {
              method: apt.payment?.method || apt.paymentMethod || 'cash',
              amount: apt.payment?.amount || apt.consultationFee || 0,
              status: apt.payment?.status || 'pending'
            },
            appointmentId: apt.appointmentId || `APT${Date.now() + index}`,
            status: apt.status || 'pending', // IMPORTANT: Default to pending
            createdAt: apt.createdAt || new Date().toISOString(),
            updatedAt: apt.updatedAt || new Date().toISOString()
          };
        });
        
        console.log('Cleaned appointments:', cleanedAppointments);
        setAppointments(cleanedAppointments);
        setFilteredAppointments(cleanedAppointments);
        setShowSearchForm(false);
      } else {
        throw new Error(result.message || 'Failed to fetch appointments');
      }
    } catch (err: any) {
      console.error('Error fetching appointments:', err);
      setError(`Error: ${err.message}. Using demo data instead.`);
      // Fallback to mock data
      setAppointments(mockAppointments);
      setFilteredAppointments(mockAppointments);
      setUseMockData(true);
      setShowSearchForm(false);
    } finally {
      setLoading(false);
    }
  };

  // Cancel appointment
  const cancelAppointment = async (appointmentId: string) => {
    if (!window.confirm('Are you sure you want to cancel this appointment? This action cannot be undone.')) {
      return;
    }

    try {
      setCancellingAppointment(appointmentId);
      
      if (useMockData) {
        // Mock cancellation for demo
        setTimeout(() => {
          setAppointments(prev => prev.map(apt => 
            apt._id === appointmentId 
              ? { ...apt, status: 'cancelled' as const }
              : apt
          ));
          setCancellingAppointment(null);
        }, 1000);
        return;
      }

      const response = await fetch(`http://localhost:4000/api/appointments/${appointmentId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: 'cancelled',
          cancellationReason: 'Cancelled by patient'
        })
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        setAppointments(prev => prev.map(apt => 
          apt._id === appointmentId 
            ? { ...apt, status: 'cancelled' as const }
            : apt
        ));
      } else {
        throw new Error(result.message || 'Failed to cancel appointment');
      }
    } catch (err) {
      console.error('Cancel appointment error:', err);
      setError('Failed to cancel appointment. Please try again.');
    } finally {
      setCancellingAppointment(null);
    }
  };

  // Load appointments on component mount
  useEffect(() => {
    const savedEmail = localStorage.getItem('patientEmail');
    const savedPhone = localStorage.getItem('patientPhone');
    
    if (savedEmail && savedPhone) {
      setPatientEmail(savedEmail);
      setPatientPhone(savedPhone);
      fetchAppointments(savedEmail, savedPhone);
    } else {
      setLoading(false);
    }
  }, []);

  // Filter appointments
  useEffect(() => {
    let filtered = appointments;

    if (statusFilter !== 'all') {
      filtered = filtered.filter(apt => apt.status === statusFilter);
    }

    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(apt => {
        const doctorName = getDoctorName(apt.doctor).toLowerCase();
        const hospitalName = getHospitalName(apt.hospital).toLowerCase();
        const department = apt.department?.toLowerCase() || '';
        const appointmentId = apt.appointmentId?.toLowerCase() || '';
        
        return (
          doctorName.includes(term) ||
          hospitalName.includes(term) ||
          department.includes(term) ||
          appointmentId.includes(term)
        );
      });
    }

    setFilteredAppointments(filtered);
  }, [appointments, searchTerm, statusFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (patientEmail && patientPhone) {
      localStorage.setItem('patientEmail', patientEmail);
      localStorage.setItem('patientPhone', patientPhone);
      fetchAppointments(patientEmail, patientPhone);
    } else {
      setError('Please enter both email and phone number');
    }
  };

  const toggleAppointmentDetails = (appointmentId: string) => {
    setExpandedAppointments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(appointmentId)) {
        newSet.delete(appointmentId);
      } else {
        newSet.add(appointmentId);
      }
      return newSet;
    });
  };

  const getStatusIcon = (status: string = 'pending') => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-3 w-3 text-green-500" />;
      case 'pending':
        return <ClockIcon className="h-3 w-3 text-yellow-500" />;
      case 'cancelled':
        return <XCircle className="h-3 w-3 text-red-500" />;
      case 'completed':
        return <CheckCircle className="h-3 w-3 text-blue-500" />;
      case 'no-show':
        return <XCircle className="h-3 w-3 text-red-500" />;
      default:
        return <ClockIcon className="h-3 w-3 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string = 'pending') => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'completed':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'no-show':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPaymentIcon = (method: string = 'cash') => {
    switch (method) {
      case 'card':
        return <CreditCard className="h-3 w-3" />;
      case 'upi':
        return <QrCode className="h-3 w-3" />;
      case 'cash':
        return <Wallet className="h-3 w-3" />;
      default:
        return <Wallet className="h-3 w-3" />;
    }
  };

  const getPaymentColor = (method: string = 'cash') => {
    switch (method) {
      case 'card':
        return 'bg-blue-50 text-blue-700 border-blue-200';
      case 'upi':
        return 'bg-purple-50 text-purple-700 border-purple-200';
      case 'cash':
        return 'bg-green-50 text-green-700 border-green-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getConsultationColor = (type: string = 'in-person') => {
    switch (type) {
      case 'in-person':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'video':
        return 'bg-cyan-50 text-cyan-700 border-cyan-200';
      case 'audio':
        return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const formatDate = (dateString?: string) => {
    try {
      if (!dateString) return 'Date not available';
      return new Date(dateString).toLocaleDateString('en-IN', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return 'Invalid Date';
    }
  };

  const formatTime = (timeString?: string) => {
    return timeString || 'Time not available';
  };

  const isUpcomingAppointment = (date?: string, time?: string) => {
    try {
      if (!date || !time) return false;
      const appointmentDateTime = new Date(`${date}T${time}`);
      return appointmentDateTime > new Date();
    } catch {
      return false;
    }
  };

  const downloadAppointmentDetails = (appointment: Appointment) => {
    const content = `
MEDICAL APPOINTMENT DETAILS
============================

APPOINTMENT ID: ${appointment.appointmentId || 'N/A'}
STATUS: ${(appointment.status || 'pending').toUpperCase()}

PATIENT INFORMATION
-------------------
Name: ${appointment.patient.name || 'N/A'}
Email: ${appointment.patient.email || 'N/A'}
Phone: ${appointment.patient.phone || 'N/A'}
Age: ${appointment.patient.age || 'N/A'}
Gender: ${appointment.patient.gender || 'N/A'}

APPOINTMENT DETAILS
-------------------
Doctor: ${getDoctorName(appointment.doctor)}
Specialization: ${appointment.doctor.specialization || 'General'}
Qualifications: ${getQualifications(appointment.doctor)}
Department: ${appointment.department || 'General'}
Hospital: ${getHospitalName(appointment.hospital)}
Address: ${appointment.hospital.address || 'N/A'}, ${appointment.hospital.city || ''}

Date: ${formatDate(appointment.date)}
Time: ${formatTime(appointment.time)}
Consultation Type: ${appointment.consultationType || 'in-person'}
Consultation Fee: ₹${appointment.payment.amount || 0}

SYMPTOMS / REASON
-----------------
${appointment.symptoms || 'Not specified'}

PAYMENT INFORMATION
-------------------
Method: ${(appointment.payment.method || 'cash').toUpperCase()}
Amount: ₹${appointment.payment.amount || 0}
Status: ${appointment.payment.status || 'pending'}

BOOKING INFORMATION
-------------------
Booked on: ${appointment.createdAt ? new Date(appointment.createdAt).toLocaleString() : 'N/A'}
Last updated: ${appointment.updatedAt ? new Date(appointment.updatedAt).toLocaleString() : 'N/A'}

Thank you for choosing our healthcare services!
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `appointment-${appointment.appointmentId || 'unknown'}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const resetSearch = () => {
    setPatientEmail('');
    setPatientPhone('');
    setAppointments([]);
    setFilteredAppointments([]);
    setShowSearchForm(true);
    setHasSearched(false);
    setSearchTerm('');
    setStatusFilter('all');
    setExpandedAppointments(new Set());
    localStorage.removeItem('patientEmail');
    localStorage.removeItem('patientPhone');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg font-medium">Loading your appointments...</p>
          <p className="text-gray-500 mt-2">Please wait while we fetch your medical records</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-2 rounded-xl shadow-lg">
                <Calendar className="h-7 w-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  My Appointments
                </h1>
                <p className="text-gray-600 mt-1">Manage and track your medical appointments</p>
              </div>
            </div>
            <div className="flex gap-3">
              {!showSearchForm && (
                <button
                  onClick={resetSearch}
                  className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-all duration-200 font-medium shadow-sm"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to Search
                </button>
              )}
              <Link
                to="/book-appointment"
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-medium flex items-center gap-2 shadow-lg shadow-blue-200"
              >
                <Calendar className="h-4 w-4" />
                Book New
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Demo Mode Banner */}
        {useMockData && appointments.length > 0 && (
          <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl p-4 mb-6 shadow-sm">
            <div className="flex items-center gap-3">
              <Server className="h-5 w-5 text-amber-600" />
              <div className="flex-1">
                <h3 className="text-sm font-medium text-amber-800">Demo Mode Active</h3>
                <p className="text-sm text-amber-700">
                  Showing sample appointment data. Connect to backend for real data.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Patient Search Form */}
        {showSearchForm && (
          <div className="bg-white rounded-3xl shadow-xl border p-8 mb-8 max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <div className="bg-gradient-to-r from-blue-100 to-indigo-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                <Search className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Find Your Appointments</h2>
              <p className="text-gray-600 max-w-md mx-auto text-lg">
                Enter your registered email and phone number to view your medical appointments
              </p>
            </div>

            <form onSubmit={handleSearchSubmit} className="max-w-2xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-blue-600" />
                      Email Address *
                    </div>
                  </label>
                  <input
                    type="email"
                    value={patientEmail}
                    onChange={(e) => setPatientEmail(e.target.value)}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                    placeholder="your.email@example.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-3">
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-green-600" />
                      Phone Number *
                    </div>
                  </label>
                  <input
                    type="tel"
                    value={patientPhone}
                    onChange={(e) => setPatientPhone(e.target.value)}
                    required
                    className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                <button
                  type="submit"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold flex items-center gap-3 shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 transform hover:-translate-y-0.5"
                >
                  <Search className="h-5 w-5" />
                  Find My Appointments
                </button>
                
                <button
                  type="button"
                  onClick={() => {
                    setUseMockData(true);
                    setPatientEmail('john@example.com');
                    setPatientPhone('+91 98765 43210');
                    fetchAppointments('john@example.com', '+91 98765 43210');
                  }}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl hover:from-purple-700 hover:to-pink-700 transition-all duration-200 font-semibold flex items-center gap-3 shadow-lg shadow-purple-200 hover:shadow-xl hover:shadow-purple-300 transform hover:-translate-y-0.5"
                >
                  <Eye className="h-5 w-5" />
                  View Demo Data
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 mb-6">
            <div className="flex items-center">
              <AlertCircle className="h-5 w-5 text-red-400 mr-3" />
              <div>
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* No Appointments Found */}
        {hasSearched && appointments.length === 0 && !loading && (
          <div className="bg-white rounded-3xl shadow-xl border p-12 text-center max-w-2xl mx-auto">
            <div className="bg-gradient-to-r from-gray-100 to-blue-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
              <Frown className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No Appointments Found</h3>
            <p className="text-gray-600 mb-2 text-lg">
              We couldn't find any appointments for the provided email and phone number.
            </p>
            <p className="text-gray-500 mb-8">
              Please check your details or book a new appointment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={resetSearch}
                className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold flex items-center gap-3 shadow-lg"
              >
                <Search className="h-5 w-5" />
                Search Again
              </button>
              <Link
                to="/book-appointment"
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-200 font-semibold flex items-center gap-3 shadow-lg"
              >
                <Calendar className="h-5 w-5" />
                Book First Appointment
              </Link>
            </div>
          </div>
        )}

        {/* Appointments Dashboard */}
        {appointments.length > 0 && (
          <>
            {/* Stats and Filters */}
            <div className="bg-white rounded-3xl shadow-xl border p-6 mb-6">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                {/* Patient Info */}
                <div className="flex items-center gap-4">
                  <div className="bg-gradient-to-r from-blue-100 to-indigo-100 p-3 rounded-2xl shadow-sm">
                    <User className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-xl text-gray-900">
                      {appointments[0]?.patient.name || 'Patient'}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-gray-600 mt-1">
                      <span className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-lg">
                        <Mail className="h-3 w-3 text-blue-600" />
                        {appointments[0]?.patient.email || 'No email'}
                      </span>
                      <span className="flex items-center gap-2 bg-green-50 px-3 py-1 rounded-lg">
                        <Phone className="h-3 w-3 text-green-600" />
                        {appointments[0]?.patient.phone || 'No phone'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex gap-4">
                  {[
                    { count: appointments.length, label: 'Total', color: 'text-blue-600', bg: 'bg-blue-100' },
                    { count: appointments.filter(a => a.status === 'confirmed').length, label: 'Confirmed', color: 'text-green-600', bg: 'bg-green-100' },
                    { count: appointments.filter(a => a.status === 'pending').length, label: 'Pending', color: 'text-yellow-600', bg: 'bg-yellow-100' },
                    { count: appointments.filter(a => a.status === 'completed').length, label: 'Completed', color: 'text-blue-600', bg: 'bg-blue-100' },
                    { count: appointments.filter(a => a.status === 'cancelled').length, label: 'Cancelled', color: 'text-red-600', bg: 'bg-red-100' }
                  ].map((stat, index) => (
                    <div key={index} className="text-center">
                      <div className={`w-12 h-12 rounded-xl ${stat.bg} flex items-center justify-center mx-auto mb-1 shadow-sm`}>
                        <div className={`text-lg font-bold ${stat.color}`}>{stat.count}</div>
                      </div>
                      <div className="text-xs font-medium text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Search and Filter */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <input
                    type="text"
                    placeholder="Search by doctor, hospital, department..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white text-sm"
                  />
                </div>
                
                <div className="flex gap-4">
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 bg-white text-sm"
                  >
                    <option value="all">All Appointments</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                    <option value="no-show">No Show</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Compact Appointments Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAppointments.length === 0 ? (
                <div className="col-span-full bg-white rounded-3xl shadow-xl border p-12 text-center">
                  <Filter className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-semibold text-gray-900 mb-3">No matching appointments</h3>
                  <p className="text-gray-600 mb-6 text-lg">
                    No appointments match your current search criteria
                  </p>
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('all');
                    }}
                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-200 font-semibold"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                filteredAppointments.map((appointment) => (
                  <div
                    key={appointment._id}
                    className="bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    {/* Appointment Header */}
                    <div className="p-5">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold border ${getStatusColor(appointment.status)}`}>
                            {getStatusIcon(appointment.status)}
                            {(appointment.status || 'pending').charAt(0).toUpperCase() + (appointment.status || 'pending').slice(1)}
                          </div>
                          <span className="text-xs text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded">
                            {appointment.appointmentId || 'No ID'}
                          </span>
                        </div>
                      </div>

                      {/* Doctor Info */}
                      <div className="mb-4">
                        <h3 className="font-bold text-lg text-gray-900 mb-1">
                          {getDoctorName(appointment.doctor)}
                        </h3>
                        <div className="flex items-center gap-2 text-gray-700 mb-2">
                          <Stethoscope className="h-3 w-3 text-blue-600" />
                          <span className="font-medium text-sm">{appointment.doctor.specialization || 'General'}</span>
                        </div>
                        
                        {/* Hospital Info */}
                        <div className="flex items-start gap-2 text-gray-600 mb-3">
                          <Hospital className="h-3 w-3 text-green-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm font-medium leading-tight">
                            {getHospitalName(appointment.hospital)}
                          </span>
                        </div>

                        {/* Qualifications */}
                        <div className="text-xs text-gray-500 mb-2">
                          {getQualifications(appointment.doctor)}
                        </div>
                      </div>

                      {/* Date and Time */}
                      <div className="flex items-center gap-4 mb-4">
                        <div className="flex items-center gap-2 text-blue-700">
                          <Calendar className="h-4 w-4" />
                          <span className="font-semibold text-sm">{formatDate(appointment.date)}</span>
                        </div>
                        <div className="flex items-center gap-2 text-green-700">
                          <Clock className="h-4 w-4" />
                          <span className="font-semibold text-sm">{formatTime(appointment.time)}</span>
                        </div>
                      </div>

                      {/* Payment and Consultation */}
                      <div className="flex items-center justify-between">
                        <div className="flex gap-2">
                          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium border ${getPaymentColor(appointment.payment.method)}`}>
                            {getPaymentIcon(appointment.payment.method)}
                            <span className="capitalize">{appointment.payment.method || 'cash'}</span>
                          </div>
                          <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium border ${getConsultationColor(appointment.consultationType)}`}>
                            <Zap className="h-3 w-3" />
                            <span className="capitalize">{(appointment.consultationType || 'in-person').replace('-', ' ')}</span>
                          </div>
                        </div>
                        <div className="text-lg font-bold text-green-600">
                          ₹{appointment.payment.amount || 0}
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="border-t border-gray-200 bg-gray-50 p-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => toggleAppointmentDetails(appointment._id)}
                          className="flex-1 flex items-center justify-center gap-1 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-all duration-200 font-medium text-sm shadow-sm"
                        >
                          {expandedAppointments.has(appointment._id) ? (
                            <ChevronUp className="h-3 w-3" />
                          ) : (
                            <ChevronDown className="h-3 w-3" />
                          )}
                          Details
                        </button>
                        
                        <button
                          onClick={() => downloadAppointmentDetails(appointment)}
                          className="flex items-center gap-1 px-3 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-all duration-200 font-medium text-sm shadow-sm border border-blue-100"
                        >
                          <Download className="h-3 w-3" />
                        </button>

                        {((appointment.status === 'pending' || appointment.status === 'confirmed') && 
                         isUpcomingAppointment(appointment.date, appointment.time)) && (
                          <button
                            onClick={() => cancelAppointment(appointment._id)}
                            disabled={cancellingAppointment === appointment._id}
                            className="flex items-center gap-1 px-3 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-all duration-200 font-medium text-sm shadow-sm border border-red-100 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            {cancellingAppointment === appointment._id ? (
                              <div className="animate-spin h-3 w-3 border-2 border-red-700 border-t-transparent rounded-full" />
                            ) : (
                              <Trash2 className="h-3 w-3" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedAppointments.has(appointment._id) && (
                      <div className="border-t border-gray-200 bg-gradient-to-r from-gray-50 to-blue-50/30 p-4">
                        <div className="space-y-3">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2 text-sm">
                              <FileText className="h-3 w-3 text-blue-600" />
                              Appointment Details
                            </h4>
                            <div className="bg-white rounded-lg p-3 space-y-2 shadow-sm border text-xs">
                              <div className="flex justify-between">
                                <span className="text-gray-600">Department:</span>
                                <span className="font-semibold">{appointment.department || 'General'}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Consultation:</span>
                                <span className="font-semibold capitalize">{appointment.consultationType || 'in-person'}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Payment Status:</span>
                                <span className="font-semibold capitalize">{appointment.payment.status || 'pending'}</span>
                              </div>
                              <div className="flex justify-between">
                                <span className="text-gray-600">Booked On:</span>
                                <span className="font-semibold">{appointment.createdAt ? new Date(appointment.createdAt).toLocaleDateString() : 'N/A'}</span>
                              </div>
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2 text-sm">
                              <MapPin className="h-3 w-3 text-green-600" />
                              Hospital Info
                            </h4>
                            <div className="bg-white rounded-lg p-3 shadow-sm border text-xs">
                              <div className="mb-2">
                                <div className="text-gray-600 mb-1">Address</div>
                                <p className="font-semibold text-gray-900">
                                  {appointment.hospital.address || 'N/A'}, {appointment.hospital.city || ''}
                                </p>
                              </div>
                            </div>
                          </div>

                          {appointment.symptoms && appointment.symptoms !== 'Not specified' && (
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2 text-sm">
                                <Shield className="h-3 w-3 text-purple-600" />
                                Symptoms
                              </h4>
                              <p className="text-gray-700 bg-white p-3 rounded-lg border shadow-sm text-xs leading-relaxed">
                                {appointment.symptoms}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;