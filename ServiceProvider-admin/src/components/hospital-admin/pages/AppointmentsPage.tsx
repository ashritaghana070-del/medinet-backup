import React, { useState, useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useServiceAuth } from "../../../pages/ServiceAuthProvider";
import { 
  Search, 
  Download, 
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Building,
  Stethoscope,
  CheckCircle,
  XCircle,
  ClockIcon,
  AlertCircle,
  ArrowLeft,
  RefreshCw,
  ChevronDown,
  ChevronUp,
  Filter,
  Database
} from "lucide-react";

// Types
interface Patient {
  name: string;
  email: string;
  phone: string;
  age: number;
  gender: string;
}

interface Doctor {
  id: number;
  name: string;
  specialization: string;
  qualifications: string[];
  consultationFee: number;
}

interface Hospital {
  name: string;
  address: string;
  city: string;
}

interface Payment {
  method: 'card' | 'upi' | 'cash';
  amount: number;
  status: string;
}

interface Appointment {
  _id: string;
  patient: Patient;
  doctor: Doctor;
  hospital: Hospital;
  department: string;
  date: string;
  time: string;
  consultationType: 'in-person' | 'video' | 'audio';
  symptoms: string;
  payment: Payment;
  appointmentId: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled' | 'no-show';
  createdAt: string;
  updatedAt: string;
}

const HospitalAppointmentsPage: React.FC = () => {
  const { adminId } = useParams<{ adminId: string }>();
  const { provider } = useServiceAuth();
  const navigate = useNavigate();
  
  // State
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>("");
  const [refreshing, setRefreshing] = useState(false);
  const [expandedAppointments, setExpandedAppointments] = useState<Set<string>>(new Set());

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [departmentFilter, setDepartmentFilter] = useState<string>("all");

  // ✅ FIXED: Fetch appointments by hospital name instead of provider ID
  const fetchHospitalAppointments = async () => {
    try {
      setLoading(true);
      setError("");
      
      if (!provider?.organizationName) {
        throw new Error("Hospital name not found");
      }

      console.log(`🔄 Fetching appointments for hospital: ${provider.organizationName}`);
      
      // ✅ CORRECTED: Use hospital name instead of provider ID
      const response = await fetch(
        `http://localhost:4000/api/appointments/hospital/${encodeURIComponent(provider.organizationName)}`
      );
      
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        console.log('✅ Hospital appointments fetched successfully:', result.data?.length || 0);
        setAppointments(result.data || []);
      } else {
        throw new Error(result.message || 'Failed to fetch appointments');
      }
    } catch (err: any) {
      console.error('❌ Error fetching hospital appointments:', err);
      setError(`Failed to load appointments: ${err.message}`);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Load appointments on component mount
  useEffect(() => {
    if (provider?.organizationName) {
      fetchHospitalAppointments();
    }
  }, [provider?.organizationName]);

  // Refresh appointments
  const handleRefresh = () => {
    setRefreshing(true);
    fetchHospitalAppointments();
  };

  // Filter appointments
  const filteredAppointments = useMemo(() => {
    let filtered = appointments;

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(apt =>
        apt.patient?.name?.toLowerCase().includes(term) ||
        apt.patient?.email?.toLowerCase().includes(term) ||
        apt.patient?.phone?.toLowerCase().includes(term) ||
        apt.doctor?.name?.toLowerCase().includes(term) ||
        apt.hospital?.name?.toLowerCase().includes(term) ||
        apt.appointmentId?.toLowerCase().includes(term) ||
        apt.department?.toLowerCase().includes(term)
      );
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(apt => apt.status === statusFilter);
    }

    // Department filter
    if (departmentFilter !== "all") {
      filtered = filtered.filter(apt => apt.department === departmentFilter);
    }

    return filtered;
  }, [appointments, searchTerm, statusFilter, departmentFilter]);

  // Get unique departments for filter
  const departments = useMemo(() => {
    const depts = [...new Set(appointments.map(apt => apt.department))];
    return depts.sort();
  }, [appointments]);

  // Toggle appointment details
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

  // Update appointment status
  const updateAppointmentStatus = async (appointmentId: string, newStatus: Appointment['status']) => {
    try {
      console.log(`🔄 Updating appointment ${appointmentId} to ${newStatus}`);
      
      const response = await fetch(`http://localhost:4000/api/appointments/${appointmentId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          status: newStatus,
          updatedBy: 'hospital_provider'
        })
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        console.log('✅ Appointment status updated successfully');
        // Update local state
        setAppointments(prev => prev.map(apt => 
          apt._id === appointmentId 
            ? { ...apt, status: newStatus }
            : apt
        ));
      } else {
        throw new Error(result.message || 'Failed to update appointment');
      }
    } catch (err: any) {
      console.error('❌ Error updating appointment:', err);
      setError(`Failed to update appointment status: ${err.message}`);
    }
  };

  // Export to CSV
  const exportToCSV = () => {
    if (filteredAppointments.length === 0) return;

    const headers = [
      'Appointment ID',
      'Patient Name',
      'Patient Email',
      'Patient Phone',
      'Patient Age',
      'Patient Gender',
      'Doctor',
      'Specialization',
      'Department',
      'Hospital',
      'Date',
      'Time',
      'Consultation Type',
      'Symptoms',
      'Payment Method',
      'Amount',
      'Payment Status',
      'Appointment Status',
      'Created Date'
    ];

    const csvData = filteredAppointments.map(apt => [
      apt.appointmentId,
      apt.patient.name,
      apt.patient.email,
      apt.patient.phone,
      apt.patient.age.toString(),
      apt.patient.gender,
      apt.doctor.name,
      apt.doctor.specialization,
      apt.department,
      apt.hospital.name,
      new Date(apt.date).toLocaleDateString(),
      apt.time,
      apt.consultationType,
      `"${apt.symptoms.replace(/"/g, '""')}"`,
      apt.payment.method,
      `₹${apt.payment.amount}`,
      apt.payment.status,
      apt.status,
      new Date(apt.createdAt).toLocaleString()
    ]);

    const csvContent = [
      headers.join(','),
      ...csvData.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${provider?.organizationName}-appointments-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Clear all filters
  const clearFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setDepartmentFilter("all");
  };

  // Get status badge color
  const getStatusColor = (status: string) => {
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
        return 'bg-orange-100 text-orange-800 border-orange-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  // Get status icon
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <ClockIcon className="h-4 w-4" />;
      case 'cancelled':
        return <XCircle className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'no-show':
        return <XCircle className="h-4 w-4" />;
      default:
        return <ClockIcon className="h-4 w-4" />;
    }
  };

  // Format date
  const formatDate = (dateString: string) => {
    try {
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

  // Active filters count
  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (searchTerm) count++;
    if (statusFilter !== "all") count++;
    if (departmentFilter !== "all") count++;
    return count;
  }, [searchTerm, statusFilter, departmentFilter]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-700 text-lg font-medium">Loading appointments...</p>
          <p className="text-gray-500">Fetching data for {provider?.organizationName}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                Back
              </button>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  {provider?.organizationName} - Appointments
                </h1>
                <p className="text-gray-600 mt-1">View and manage hospital appointments</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleRefresh}
                disabled={refreshing}
                className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
                {refreshing ? 'Refreshing...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <div>
                <h3 className="text-sm font-medium text-red-800">Error</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Database Status */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <Database className="h-5 w-5 text-blue-600" />
            <div>
              <h3 className="text-sm font-medium text-blue-800">Hospital Data</h3>
              <p className="text-sm text-blue-700">
                {appointments.length} appointment(s) loaded for {provider?.organizationName} • 
                Showing {filteredAppointments.length} after filtering
              </p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Appointments</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{appointments.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Confirmed</p>
                <p className="text-2xl font-bold text-green-600 mt-1">
                  {appointments.filter(a => a.status === 'confirmed').length}
                </p>
              </div>
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending</p>
                <p className="text-2xl font-bold text-yellow-600 mt-1">
                  {appointments.filter(a => a.status === 'pending').length}
                </p>
              </div>
              <div className="bg-yellow-100 p-3 rounded-lg">
                <ClockIcon className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-blue-600 mt-1">
                  {appointments.filter(a => a.status === 'completed').length}
                </p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <CheckCircle className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Cancelled</p>
                <p className="text-2xl font-bold text-red-600 mt-1">
                  {appointments.filter(a => a.status === 'cancelled').length}
                </p>
              </div>
              <div className="bg-red-100 p-3 rounded-lg">
                <XCircle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-sm border p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Appointments</h2>
            <div className="flex gap-3">
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="flex items-center gap-2 px-4 py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                >
                  <Filter className="h-4 w-4" />
                  Clear Filters ({activeFiltersCount})
                </button>
              )}
              <button
                onClick={exportToCSV}
                disabled={appointments.length === 0}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Download className="h-4 w-4" />
                Export CSV
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Search appointments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="no-show">No Show</option>
            </select>

            {/* Department Filter */}
            <select
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Appointments List */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          {filteredAppointments.length === 0 ? (
            <div className="text-center py-12">
              <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {appointments.length === 0 ? "No appointments found" : "No appointments match your filters"}
              </h3>
              <p className="text-gray-500">
                {appointments.length === 0 
                  ? `No appointments have been booked for ${provider?.organizationName} yet.` 
                  : "Try changing your search or filter criteria."}
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {filteredAppointments.map((appointment) => (
                <div key={appointment._id} className="p-6 hover:bg-gray-50 transition-colors">
                  {/* Main Appointment Info */}
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(appointment.status)}`}>
                          {getStatusIcon(appointment.status)}
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </div>
                        <span className="text-sm text-gray-500 font-mono bg-gray-100 px-2 py-1 rounded">
                          {appointment.appointmentId}
                        </span>
                        <span className="text-sm text-gray-500">
                          {formatDate(appointment.createdAt)}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Patient Info */}
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <User className="h-4 w-4 text-blue-600" />
                            Patient Information
                          </h3>
                          <div className="space-y-1 text-sm">
                            <p className="font-medium text-gray-900">{appointment.patient.name}</p>
                            <p className="text-gray-600 flex items-center gap-2">
                              <Mail className="h-3 w-3" />
                              {appointment.patient.email}
                            </p>
                            <p className="text-gray-600 flex items-center gap-2">
                              <Phone className="h-3 w-3" />
                              {appointment.patient.phone}
                            </p>
                            <p className="text-gray-600">
                              {appointment.patient.age} years, {appointment.patient.gender}
                            </p>
                          </div>
                        </div>

                        {/* Doctor & Hospital Info */}
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <Stethoscope className="h-4 w-4 text-green-600" />
                            Medical Information
                          </h3>
                          <div className="space-y-2 text-sm">
                            <div>
                              <p className="font-medium text-gray-900">{appointment.doctor.name}</p>
                              <p className="text-gray-600">{appointment.doctor.specialization}</p>
                              <p className="text-gray-500 text-xs">{appointment.department}</p>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Building className="h-3 w-3" />
                              <span>{appointment.hospital.name}</span>
                            </div>
                          </div>
                        </div>

                        {/* Appointment Details */}
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-purple-600" />
                            Appointment Details
                          </h3>
                          <div className="space-y-1 text-sm">
                            <p className="text-gray-900 font-medium">
                              {formatDate(appointment.date)} at {appointment.time}
                            </p>
                            <p className="text-gray-600 capitalize">
                              {appointment.consultationType} Consultation
                            </p>
                            <p className="text-gray-600">
                              Payment: <span className="capitalize">{appointment.payment.method}</span> • ₹{appointment.payment.amount}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-2 ml-4">
                      <button
                        onClick={() => toggleAppointmentDetails(appointment._id)}
                        className="flex items-center gap-1 px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        {expandedAppointments.has(appointment._id) ? (
                          <ChevronUp className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                        Details
                      </button>

                      {/* Status Actions */}
                      <div className="flex gap-1">
                        {appointment.status === 'pending' && (
                          <>
                            <button
                              onClick={() => updateAppointmentStatus(appointment._id, 'confirmed')}
                              className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                            >
                              Confirm
                            </button>
                            <button
                              onClick={() => updateAppointmentStatus(appointment._id, 'cancelled')}
                              className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                        {appointment.status === 'confirmed' && (
                          <>
                            <button
                              onClick={() => updateAppointmentStatus(appointment._id, 'completed')}
                              className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
                            >
                              Complete
                            </button>
                            <button
                              onClick={() => updateAppointmentStatus(appointment._id, 'cancelled')}
                              className="px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
                            >
                              Cancel
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Details */}
                  {expandedAppointments.has(appointment._id) && (
                    <div className="mt-6 pt-6 border-t border-gray-200">
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Symptoms */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">Symptoms & Notes</h4>
                          <div className="bg-gray-50 rounded-lg p-4">
                            <p className="text-sm text-gray-700 leading-relaxed">
                              {appointment.symptoms || "No symptoms provided"}
                            </p>
                          </div>
                        </div>

                        {/* Additional Details */}
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-3">Additional Information</h4>
                          <div className="grid grid-cols-1 gap-3 text-sm">
                            <div>
                              <span className="text-gray-600">Doctor Qualifications:</span>
                              <p className="font-medium">{appointment.doctor.qualifications.join(', ')}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Hospital Address:</span>
                              <p className="font-medium">{appointment.hospital.address}, {appointment.hospital.city}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Payment Status:</span>
                              <p className="font-medium capitalize">{appointment.payment.status}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Results Count */}
        {filteredAppointments.length > 0 && (
          <div className="mt-4 text-center text-sm text-gray-500">
            Showing {filteredAppointments.length} of {appointments.length} appointments for {provider?.organizationName}
          </div>
        )}
      </div>
    </div>
  );
};

export default HospitalAppointmentsPage;