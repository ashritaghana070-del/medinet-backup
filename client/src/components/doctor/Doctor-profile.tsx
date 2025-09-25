
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import VoiceAssistant from '../patient/chatbot/VoiceAssistant';
import { 
  ChevronDownIcon, 
  UserCircleIcon, 
  Cog6ToothIcon, 
  ArrowRightOnRectangleIcon,
  CalendarIcon,
  CurrencyDollarIcon,
  UserGroupIcon,
  ChartBarIcon,
  BellIcon,
  ClipboardDocumentCheckIcon
} from '@heroicons/react/24/outline';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  BarChart, 
  Bar,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import axios from 'axios';
import { toast } from 'sonner';

// Interfaces for type safety
interface AppointmentStat {
  total: number;
  completed: number;
  consultations: number;
  operations: number;
  earnings: number;
}

interface MenuItem {
  name: string;
  path: string;
  icon?: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
}

interface Tab {
  id: string;
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
}

interface Patient {
  id: number;
  name: string;
  lastVisit: string;
  status: 'Waiting' | 'In Progress' | 'Completed';
}

interface Alert {
  id: number;
  type: string;
  message: string;
  priority: 'Low' | 'Medium' | 'High';
}

interface Task {
  id: number;
  description: string;
  due: string;
  status: 'Pending' | 'In Progress' | 'Completed';
}

interface EarningData {
  month: string;
  earnings: number;
}

interface AppointmentTrend {
  date: string;
  appointments: number;
}

interface Review {
  id: number;
  patient: string;
  rating: number;
  comment: string;
  date: string;
}

const DoctorProfilePage = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [appointmentStats, setAppointmentStats] = useState({
    total: 65,
    completed: 30,
    consultations: 39,
    operations: 12,
    earnings: 530,
  });
  const [doctorData, setDoctorData] = useState({
    name: '',
    specialization: '',
    experience: '',
    availability: '',
    consultationFee: 0,
    specialties: [],
    rating: 4.8,
    reviews: 142,
  });
  const [isEditingSettings, setIsEditingSettings] = useState(false);

  const baseURL = import.meta.env.VITE_API_URL || "http://localhost:4000";

  const api = axios.create({
    baseURL,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem('doctorToken')}`,
    },
  });

  useEffect(() => {
    const fetchDoctorData = async () => {
      try {
        const response = await api.get('/api/doctors/me');
        const doctor = response.data;
        setDoctorData({
          name: `${doctor.firstName} ${doctor.lastName}`,
          specialization: doctor.specialization,
          experience: `${doctor.yearsOfExperience}+ years`,
          availability: doctor.isVerified && doctor.isApproved ? 'Online' : 'Pending Approval',
          consultationFee: 150,
          specialties: doctor.qualifications,
          rating: doctor.rating || 4.8,
          reviews: doctor.reviews || 142,
        });
        setIsLoading(false);
      } catch (error) {
        console.error('Error fetching doctor data:', error);
        toast.error('Failed to load profile', {
          description: 'Please try logging in again.',
        });
        localStorage.removeItem('doctorToken');
        navigate('/doctor/login');
      }
    };

    fetchDoctorData();
  }, [navigate]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  const handleLogout = () => {
    localStorage.removeItem('doctorToken');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const handleLanding = () => {
    toast.success('Home Page');
    navigate('/doctor-landing')
  }

  const menuItems = [
    { name: 'Home', path: '#', icon: UserCircleIcon, onClick: handleLanding },
    { name: 'Logout', path: '#', icon: ArrowRightOnRectangleIcon, onClick: handleLogout },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: ChartBarIcon },
    { id: 'queue', label: 'Patient Queue', icon: UserGroupIcon },
    { id: 'tasks', label: 'Tasks', icon: ClipboardDocumentCheckIcon },
    { id: 'analytics', label: 'Analytics', icon: ChartBarIcon },
    { id: 'settings', label: 'Settings', icon: Cog6ToothIcon },
  ];

  // Mock data
  const patientQueue = [
    { id: 1, name: 'Eleanor Pena', lastVisit: '2025-08-29', status: 'Waiting' },
    { id: 2, name: 'John Doe', lastVisit: '2025-08-29', status: 'In Progress' },
    { id: 3, name: 'Sarah Lee', lastVisit: '2025-08-28', status: 'Waiting' },
  ];

  const recentPatients = [
    { id: 4, name: 'Mike Johnson', lastVisit: '2025-08-27', status: 'Completed' },
    { id: 5, name: 'Anna Smith', lastVisit: '2025-08-26', status: 'Completed' },
  ];

  const healthAlerts = [
    { id: 1, type: 'Lab Result', message: 'Pending review for Eleanor Pena', priority: 'High' },
    { id: 2, type: 'Urgent Follow-up', message: 'John Doe needs immediate check-in', priority: 'Medium' },
  ];

  const tasks = [
    { id: 1, description: 'Review lab results for Patient #123', due: '2025-08-30', status: 'Pending' },
    { id: 2, description: 'Schedule follow-up with Sarah Lee', due: '2025-09-01', status: 'In Progress' },
  ];

  const earningData = [
    { month: 'Jan', earnings: 1200 },
    { month: 'Feb', earnings: 1500 },
    { month: 'Mar', earnings: 1800 },
    { month: 'Apr', earnings: 2000 },
    { month: 'May', earnings: 2200 },
    { month: 'Jun', earnings: 2500 },
  ];

  const appointmentTrends = [
    { date: 'Aug 24', appointments: 5 },
    { date: 'Aug 25', appointments: 8 },
    { date: 'Aug 26', appointments: 12 },
    { date: 'Aug 27', appointments: 10 },
    { date: 'Aug 28', appointments: 15 },
    { date: 'Aug 29', appointments: 18 },
  ];

  const feedbackData = [
    { name: '5 Stars', value: 75 },
    { name: '4 Stars', value: 15 },
    { name: '3 Stars', value: 5 },
    { name: '2 Stars', value: 3 },
    { name: '1 Star', value: 2 },
  ];

  const COLORS = ['#10B981', '#60A5FA', '#FBBF24', '#F59E0B', '#EF4444'];

  const patientReviews: Review[] = [
    { id: 1, patient: 'Robert Fox', rating: 5, comment: 'Dr. Smith provided excellent care and explained everything clearly.', date: '2025-08-20' },
    { id: 2, patient: 'Jenny Wilson', rating: 4, comment: 'Good experience overall, but had to wait a bit longer than expected.', date: '2025-08-15' },
    { id: 3, patient: 'Jacob Jones', rating: 5, comment: 'Highly recommend! The doctor was very knowledgeable and caring.', date: '2025-08-10' },
  ];

  const handleSettingsChange = (field, value) => {
    setDoctorData((prev) => ({ ...prev, [field]: value }));
  };

  const saveSettings = async () => {
    try {
      await api.put('/api/doctors/me', {
        firstName: doctorData.name.split(' ')[0],
        lastName: doctorData.name.split(' ')[1] || '',
        specialization: doctorData.specialization,
        qualifications: doctorData.specialties,
      });
      setIsEditingSettings(false);
      toast.success('Settings saved successfully');
    } catch (error) {
      console.error('Error saving settings:', error);
      toast.error('Failed to save settings');
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, index) => (
      <svg
        key={index}
        className={`w-4 h-4 ${index < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      <VoiceAssistant />
      
      {/* Header */}
    <header className="bg-white shadow-sm relative z-10 border-b border-gray-200/70">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Doctor avatar + info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center space-x-4"
        >
          <div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center shadow-md">
            <span className="text-white font-semibold text-lg">
              {doctorData.name
                ? doctorData.name.split(" ").map((n) => n[0]).join("")
                : "DR"}
            </span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">
              Welcome back, Dr. {doctorData.name.split(" ")[0]}
            </h1>
            <p className="text-sm text-gray-600">{doctorData.specialization}</p>
          </div>
        </motion.div>

        {/* Right side controls */}
        <div className="flex items-center space-x-4">
          {/* Notification Icon */}
          <button
            onClick={() => navigate("/doctor-notify")}
            className="relative p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 focus:outline-none transition-colors"
          >
            <BellIcon className="h-5 w-5" />
            {/* Optional badge for unread count */}
            {/* <span className="absolute top-1 right-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">3</span> */}
          </button>

          {/* Menu */}
          <div className="relative">
            <button
              onClick={toggleMenu}
              aria-haspopup="true"
              aria-expanded={isMenuOpen}
              className="flex items-center space-x-2 p-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 focus:outline-none transition-colors"
            >
              <span className="hidden sm:block">Menu</span>
              <ChevronDownIcon
                className={`h-4 w-4 transition-transform ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown menu */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-1 z-50 border border-gray-100"
                >
                  {menuItems.map((item) => (
                    <button
                      key={item.name}
                      onClick={item.onClick || (() => {})}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                    >
                      {item.icon && <item.icon className="h-4 w-4 mr-2" />}
                      {item.name}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        {/* Tabs Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="flex overflow-x-auto pb-1 space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium relative whitespace-nowrap flex items-center ${
                  activeTab === tab.id 
                    ? 'text-blue-600' 
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.icon && <tab.icon className="h-4 w-4 mr-2" />}
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div 
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"
                    layoutId="activeTab"
                  />
                )}
              </button>
            ))}
          </nav>
        </div>

        {/* Content based on active tab */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
                  {!isLoading ? (
                    <>
                      <StatCard 
                        title="Appointments" 
                        value={`${appointmentStats.completed}/${appointmentStats.total}`} 
                        percentage="49%" 
                        icon={<CalendarIcon className="h-6 w-6 text-blue-500" />} 
                        color="bg-blue-50" 
                        textColor="text-blue-700" 
                        trend="up" 
                      />
                      <StatCard 
                        title="Consultations" 
                        value={appointmentStats.consultations.toString()} 
                        percentage="39%" 
                        icon={<UserGroupIcon className="h-6 w-6 text-green-500" />} 
                        color="bg-green-50" 
                        textColor="text-green-700" 
                        trend="up" 
                      />
                      <StatCard 
                        title="Operations" 
                        value={`${appointmentStats.operations}/30`} 
                        percentage="3%" 
                        icon={<ClipboardDocumentCheckIcon className="h-6 w-6 text-purple-500" />} 
                        color="bg-purple-50" 
                        textColor="text-purple-700" 
                        trend="down" 
                      />
                      <StatCard 
                        title="Earnings" 
                        value={`$${appointmentStats.earnings}`} 
                        percentage="4.99%" 
                        icon={<CurrencyDollarIcon className="h-6 w-6 text-yellow-500" />} 
                        color="bg-yellow-50" 
                        textColor="text-yellow-700" 
                        trend="up" 
                      />
                      <StatCard 
                        title="Income" 
                        value="$20,560" 
                        percentage="40% vs last month" 
                        icon={<ChartBarIcon className="h-6 w-6 text-pink-500" />} 
                        color="bg-pink-50" 
                        textColor="text-pink-700" 
                        trend="up" 
                      />
                    </>
                  ) : (
                    [...Array(5)].map((_, i) => (
                      <div key={i} className="h-32 bg-gray-200 rounded-xl animate-pulse"></div>
                    ))
                  )}
                </div>
                
                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Earnings Chart */}
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Earnings Overview</h3>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={earningData}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="month" stroke="#6b7280" />
                          <YAxis stroke="#6b7280" />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#fff', 
                              border: '1px solid #e5e7eb', 
                              borderRadius: '0.5rem' 
                            }} 
                          />
                          <Bar dataKey="earnings" fill="#4F46E5" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                  
                  {/* Appointment Trends */}
                  <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                    <h3 className="text-lg font-semibold text-gray-800 mb-4">Appointment Trends</h3>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={appointmentTrends}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                          <XAxis dataKey="date" stroke="#6b7280" />
                          <YAxis stroke="#6b7280" />
                          <Tooltip 
                            contentStyle={{ 
                              backgroundColor: '#fff', 
                              border: '1px solid #e5e7eb', 
                              borderRadius: '0.5rem' 
                            }} 
                          />
                          <Line 
                            type="monotone" 
                            dataKey="appointments" 
                            stroke="#10B981" 
                            strokeWidth={2} 
                            dot={{ r: 4, fill: '#10B981' }} 
                            activeDot={{ r: 6, fill: '#10B981' }} 
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
                
                {/* Reviews & Ratings */}
                <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-semibold text-gray-800">Patient Reviews</h3>
                    <button className="text-sm text-blue-600 font-medium hover:text-blue-800">
                      View All
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Rating Summary */}
                    <div className="bg-blue-50 p-5 rounded-lg flex flex-col items-center justify-center">
                      <div className="text-4xl font-bold text-gray-800 mb-2">{doctorData.rating}</div>
                      <div className="flex mb-2">
                        {renderStars(doctorData.rating)}
                      </div>
                      <div className="text-sm text-gray-600">{doctorData.reviews} reviews</div>
                    </div>
                    
                    {/* Rating Distribution */}
                    <div className="flex flex-col justify-center">
                      {feedbackData.map((entry, index) => (
                        <div key={index} className="flex items-center mb-2">
                          <div className="w-10 text-sm text-gray-600">{entry.name}</div>
                          <div className="flex-1 h-2 bg-gray-200 rounded-full mx-2">
                            <div 
                              className="h-2 rounded-full" 
                              style={{ 
                                width: `${entry.value}%`, 
                                backgroundColor: COLORS[index % COLORS.length] 
                              }}
                            ></div>
                          </div>
                          <div className="w-10 text-sm text-gray-600">{entry.value}%</div>
                        </div>
                      ))}
                    </div>
                    
                    {/* Recent Reviews */}
                    <div className="space-y-4">
                      {patientReviews.slice(0, 2).map((review) => (
                        <div key={review.id} className="border border-gray-100 rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <h4 className="font-medium text-gray-800">{review.patient}</h4>
                            <div className="flex">
                              {renderStars(review.rating)}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{review.comment}</p>
                          <div className="text-xs text-gray-500">{review.date}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Other tabs remain similar but with improved UI */}
            {activeTab === 'queue' && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h2 className="text-xl font-bold mb-6 text-gray-800">Patient Queue / Ongoing Consultations</h2>
                <div className="space-y-3">
                  {patientQueue.map((patient) => (
                    <motion.div 
                      key={patient.id} 
                      whileHover={{ y: -2 }}
                      className="p-4 border border-gray-100 rounded-lg bg-white hover:shadow-md transition-all"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <h3 className="font-medium text-gray-900">{patient.name}</h3>
                          <p className="text-sm text-gray-500">Last Visit: {patient.lastVisit}</p>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-medium ${
                            patient.status === 'Waiting'
                              ? 'bg-yellow-100 text-yellow-800'
                              : patient.status === 'In Progress'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-green-100 text-green-800'
                          }`}
                        >
                          {patient.status}
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Other tabs implementation would follow similar pattern with enhanced UI */}

            {activeTab === 'settings' && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h2 className="text-xl font-bold mb-6 text-gray-800">Profile Settings</h2>
                {isEditingSettings ? (
                  <div className="space-y-4 max-w-2xl">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                      <input
                        type="text"
                        value={doctorData.name}
                        onChange={(e) => handleSettingsChange('name', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Specialization</label>
                      <input
                        type="text"
                        value={doctorData.specialization}
                        onChange={(e) => handleSettingsChange('specialization', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Availability</label>
                      <select
                        value={doctorData.availability}
                        onChange={(e) => handleSettingsChange('availability', e.target.value)}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      >
                        <option>Online</option>
                        <option>Offline</option>
                        <option>In-Clinic Only</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Consultation Fee ($)</label>
                      <input
                        type="number"
                        value={doctorData.consultationFee}
                        onChange={(e) => handleSettingsChange('consultationFee', parseInt(e.target.value))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Specialties (comma-separated)</label>
                      <input
                        type="text"
                        value={doctorData.specialties.join(', ')}
                        onChange={(e) => handleSettingsChange('specialties', e.target.value.split(', '))}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div className="flex space-x-3 pt-4">
                      <button 
                        onClick={saveSettings} 
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Save Changes
                      </button>
                      <button 
                        onClick={() => setIsEditingSettings(false)} 
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 max-w-2xl">
                    <InfoRow label="Name" value={doctorData.name} />
                    <InfoRow label="Specialization" value={doctorData.specialization} />
                    <InfoRow label="Experience" value={doctorData.experience} />
                    <InfoRow label="Availability" value={doctorData.availability} />
                    <InfoRow label="Consultation Fee" value={`$${doctorData.consultationFee}`} />
                    <div>
                      <p className="font-medium text-gray-700 mb-2">Specialties:</p>
                      <ul className="list-disc pl-5 space-y-1">
                        {doctorData.specialties.map((spec, i) => (
                          <li key={i} className="text-gray-600">{spec}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="pt-4">
                      <p className="font-medium text-gray-700 mb-2">Professional Rating:</p>
                      <div className="flex items-center">
                        <div className="flex mr-2">
                          {renderStars(doctorData.rating)}
                        </div>
                        <span className="text-gray-600">{doctorData.rating} ({doctorData.reviews} reviews)</span>
                      </div>
                    </div>
                    <button 
                      onClick={() => setIsEditingSettings(true)} 
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors mt-4"
                    >
                      Edit Profile
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
};

// Enhanced StatCard component with trend indicator
const StatCard = ({ title, value, percentage, icon, color, textColor, trend }) => (
  <motion.div 
    whileHover={{ y: -5 }} 
    className={`${color} p-5 rounded-xl shadow-sm border border-transparent hover:border-gray-200 transition-all`}
  >
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs font-medium text-gray-600 mb-1">{title}</p>
        <p className={`text-2xl font-bold ${textColor} mb-1`}>{value}</p>
        <div className="flex items-center">
          <span className={`text-xs ${trend === 'up' ? 'text-green-600' : 'text-red-600'} mr-1`}>
            {trend === 'up' ? '↑' : '↓'}
          </span>
          <p className="text-xs text-gray-500">{percentage}</p>
        </div>
      </div>
      <div className="p-2 bg-white rounded-lg shadow-sm">
        {icon}
      </div>
    </div>
  </motion.div>
);

const InfoRow = ({ label, value }) => (
  <div className="flex border-b border-gray-100 py-3">
    <p className="w-1/3 text-sm text-gray-500 font-medium">{label}</p>
    <p className="w-2/3 text-sm text-gray-800">{value}</p>
  </div>
);

export default DoctorProfilePage;