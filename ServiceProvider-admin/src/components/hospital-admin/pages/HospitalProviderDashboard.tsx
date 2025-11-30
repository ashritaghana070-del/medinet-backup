import React, { useState, useEffect } from "react";
import { useServiceAuth } from "../../../pages/ServiceAuthProvider.tsx"; 
import { useNavigate, NavLink } from "react-router-dom";
import { 
  Home, 
  CalendarDays, 
  Building2, 
  Settings, 
  LogOut, 
  Users, 
  DollarSign, 
  Activity,
  User,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Eye
} from "lucide-react";

interface Appointment {
  _id: string;
  patient: {
    name: string;
    email: string;
    phone: string;
  };
  doctor: {
    name: string;
    specialization: string;
  };
  hospital: {
    name: string;
  };
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  payment: {
    amount: number;
    status: string;
  };
  symptoms: string;
  department: string;
}

const HospitalProviderDashboard = () => {
  const { provider, logout } = useServiceAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [dashboardStats, setDashboardStats] = useState({
    totalAppointments: 0,
    pendingAppointments: 0,
    completedAppointments: 0,
    confirmedAppointments: 0,
    cancelledAppointments: 0,
    totalRevenue: 0,
    todayAppointments: 0
  });
  const [recentAppointments, setRecentAppointments] = useState<Appointment[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const navigate = useNavigate();

  // Fetch appointments from database filtered by hospital name
  const fetchHospitalAppointments = async () => {
    try {
      if (!provider?.organizationName) {
        console.error("No hospital name found");
        return;
      }

      console.log(`🔄 Fetching appointments for hospital: ${provider.organizationName}`);
      
      const response = await fetch(`http://localhost:4000/api/appointments/hospital/${encodeURIComponent(provider.organizationName)}`);
      
      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const result = await response.json();
      
      if (result.success) {
        console.log('✅ Hospital appointments fetched successfully:', result.data?.length || 0);
        const appointments = result.data || [];
        
        // Calculate statistics
        const stats = {
          totalAppointments: appointments.length,
          pendingAppointments: appointments.filter((apt: Appointment) => apt.status === 'pending').length,
          completedAppointments: appointments.filter((apt: Appointment) => apt.status === 'completed').length,
          confirmedAppointments: appointments.filter((apt: Appointment) => apt.status === 'confirmed').length,
          cancelledAppointments: appointments.filter((apt: Appointment) => apt.status === 'cancelled').length,
          totalRevenue: appointments.reduce((sum: number, apt: Appointment) => sum + (apt.payment?.amount || 0), 0),
          todayAppointments: appointments.filter((apt: Appointment) => {
            const today = new Date().toDateString();
            const appointmentDate = new Date(apt.date).toDateString();
            return appointmentDate === today;
          }).length
        };

        setDashboardStats(stats);
        
        // Get recent appointments (last 5)
        const recent = appointments
          .sort((a: Appointment, b: Appointment) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .slice(0, 5);
        
        setRecentAppointments(recent);
      } else {
        throw new Error(result.message || 'Failed to fetch appointments');
      }
    } catch (err: any) {
      console.error('❌ Error fetching hospital appointments:', err);
    } finally {
      setIsLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (provider?.organizationName) {
      fetchHospitalAppointments();
    }
  }, [provider?.organizationName]);

  // Set up real-time updates every 30 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      if (provider?.organizationName) {
        fetchHospitalAppointments();
      }
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, [provider?.organizationName]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchHospitalAppointments();
  };

  const handleLogout = () => {
    logout();
    navigate("/service-provider-login");
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-blue-400 bg-blue-500/20';
      case 'pending':
        return 'text-yellow-400 bg-yellow-500/20';
      case 'completed':
        return 'text-green-400 bg-green-500/20';
      case 'cancelled':
        return 'text-red-400 bg-red-500/20';
      default:
        return 'text-gray-400 bg-gray-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed':
        return <CheckCircle className="h-4 w-4" />;
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'completed':
        return <CheckCircle className="h-4 w-4" />;
      case 'cancelled':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Clock className="h-4 w-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      });
    } catch {
      return 'Invalid Date';
    }
  };

  const formatTime = (timeString: string) => {
    try {
      const [hours, minutes] = timeString.split(':');
      const hour = parseInt(hours);
      const ampm = hour >= 12 ? 'PM' : 'AM';
      const displayHour = hour % 12 || 12;
      return `${displayHour}:${minutes} ${ampm}`;
    } catch {
      return timeString;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900 flex items-center justify-center text-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-400 border-t-transparent mx-auto mb-4"></div>
          <p className="text-slate-300">Loading {provider?.organizationName} dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-black/40 backdrop-blur-xl border-r border-slate-800 flex flex-col transition-all duration-300`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center px-4 border-b border-slate-800 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 font-bold">
              {provider?.organizationName?.slice(0, 2).toUpperCase() || "H"}
            </div>
            {sidebarOpen && (
              <p className="text-sm font-medium truncate text-slate-200">
                {provider?.organizationName || "Hospital"}
              </p>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-400 hover:text-white p-1 rounded"
          >
            {sidebarOpen ? "⟨" : "⟩"}
          </button>
        </div>

        {/* Sidebar Nav */}
        <nav className="p-2 space-y-1 text-slate-300 flex-1">
          <NavLink
            to="/service-provider-dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <Home className="h-5 w-5" />
            {sidebarOpen && "Dashboard"}
          </NavLink>

          <NavLink
            to={`/service-provider/${provider?.id}/appointments`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <CalendarDays className="h-5 w-5" />
            {sidebarOpen && "Appointments"}
          </NavLink>

          <NavLink
            to={`/service-provider/${provider?.id}/departments`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <Building2 className="h-5 w-5" />
            {sidebarOpen && "Departments"}
          </NavLink>
          
          <NavLink
            to={`/service-provider/${provider?.id}/queue-system`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <Activity className="h-5 w-5" />
            {sidebarOpen && "Queue System"}
          </NavLink>

          <NavLink
            to={`/service-provider/${provider?.id}/accounts`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <Users className="h-5 w-5" />
            {sidebarOpen && "Accounts"}
          </NavLink>
        </nav>

        {/* Sidebar Footer */}
        <div className="p-2 border-t border-slate-800">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-rose-600/20 text-rose-400 transition"
          >
            <LogOut className="h-5 w-5" />
            {sidebarOpen && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              {provider?.organizationName} Dashboard
            </h1>
            <p className="text-slate-400 mt-1">Welcome, {provider?.email}</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-slate-400 text-sm">Hospital ID</p>
              <p className="text-emerald-400 font-mono text-sm">{provider?.id}</p>
            </div>
            <button
              onClick={handleRefresh}
              disabled={refreshing}
              className="flex items-center gap-2 px-4 py-2 bg-slate-800/60 rounded-lg hover:bg-slate-700/60 transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="p-6 bg-slate-800/60 backdrop-blur-xl rounded-2xl shadow hover:scale-105 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Total Appointments</p>
                <h2 className="text-2xl font-bold text-white mt-1">{dashboardStats.totalAppointments}</h2>
              </div>
              <div className="bg-blue-500/20 p-3 rounded-xl">
                <CalendarDays className="h-6 w-6 text-blue-400" />
              </div>
            </div>
          </div>

          <div className="p-6 bg-yellow-500/20 text-yellow-400 rounded-2xl shadow hover:scale-105 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">Pending</p>
                <h2 className="text-2xl font-bold">{dashboardStats.pendingAppointments}</h2>
              </div>
              <div className="bg-yellow-500/20 p-3 rounded-xl">
                <Clock className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="p-6 bg-emerald-500/20 text-emerald-400 rounded-2xl shadow hover:scale-105 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">Completed</p>
                <h2 className="text-2xl font-bold">{dashboardStats.completedAppointments}</h2>
              </div>
              <div className="bg-emerald-500/20 p-3 rounded-xl">
                <CheckCircle className="h-6 w-6" />
              </div>
            </div>
          </div>

          <div className="p-6 bg-blue-500/20 text-blue-400 rounded-2xl shadow hover:scale-105 transition">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm">Today's Revenue</p>
                <h2 className="text-2xl font-bold">${dashboardStats.totalRevenue}</h2>
              </div>
              <div className="bg-blue-500/20 p-3 rounded-xl">
                <DollarSign className="h-6 w-6" />
              </div>
            </div>
          </div>
        </div>

        {/* Charts & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Appointments */}
          <div className="p-6 bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Recent Appointments</h2>
              <NavLink 
                to={`/service-provider/${provider?.id}/appointments`}
                className="text-emerald-400 hover:text-emerald-300 text-sm flex items-center gap-1"
              >
                <Eye className="h-4 w-4" />
                View All
              </NavLink>
            </div>
            
            {recentAppointments.length === 0 ? (
              <div className="text-center py-8">
                <CalendarDays className="h-12 w-12 text-slate-600 mx-auto mb-3" />
                <p className="text-slate-400">No appointments found</p>
                <p className="text-slate-500 text-sm mt-1">Appointments will appear here when booked</p>
              </div>
            ) : (
              <div className="space-y-3">
                {recentAppointments.map((appointment) => (
                  <div key={appointment._id} className="p-3 bg-slate-700/30 rounded-lg hover:bg-slate-700/50 transition">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="bg-slate-600 p-2 rounded-lg">
                          <User className="h-4 w-4 text-slate-300" />
                        </div>
                        <div>
                          <p className="font-medium text-white">{appointment.patient.name}</p>
                          <p className="text-slate-400 text-sm">{appointment.doctor.name}</p>
                        </div>
                      </div>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(appointment.status)}
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2 text-sm text-slate-400">
                      <span>{formatDate(appointment.date)}</span>
                      <span>{formatTime(appointment.time)}</span>
                    </div>
                    {appointment.symptoms && (
                      <p className="text-slate-500 text-sm mt-2 truncate">
                        {appointment.symptoms}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Hospital Information & Quick Actions */}
          <div className="space-y-6">
            {/* Hospital Information */}
            <div className="p-6 bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow">
              <h2 className="text-lg font-semibold mb-4">Hospital Information</h2>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-400">Organization Type:</span>
                  <span className="text-slate-200 capitalize">{provider?.organizationType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Address:</span>
                  <span className="text-slate-200 text-right">{provider?.address}, {provider?.city}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Phone:</span>
                  <span className="text-slate-200">{provider?.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Registered Since:</span>
                  <span className="text-slate-200">
                    {provider?.createdAt ? new Date(provider.createdAt).toLocaleDateString() : 'N/A'}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="p-6 bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow">
              <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-4">
                <NavLink
                  to={`/service-provider/${provider?.id}/appointments`}
                  className="p-4 bg-indigo-600/20 hover:bg-indigo-600/30 rounded-lg text-center transition group"
                >
                  <CalendarDays className="h-6 w-6 mx-auto mb-2 text-indigo-400 group-hover:text-indigo-300" />
                  <p className="text-sm">Manage Appointments</p>
                </NavLink>
                <NavLink
                  to={`/service-provider/${provider?.id}/queue-system`}
                  className="p-4 bg-emerald-600/20 hover:bg-emerald-600/30 rounded-lg text-center transition group"
                >
                  <Activity className="h-6 w-6 mx-auto mb-2 text-emerald-400 group-hover:text-emerald-300" />
                  <p className="text-sm">Queue System</p>
                </NavLink>
              </div>
            </div>
          </div>
        </div>

        {/* Real-time indicator */}
        <div className="mt-6 flex items-center justify-center text-xs text-slate-500">
          <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
          Real-time data updates every 30 seconds
        </div>
      </div>
    </div>
  );
};

export default HospitalProviderDashboard;