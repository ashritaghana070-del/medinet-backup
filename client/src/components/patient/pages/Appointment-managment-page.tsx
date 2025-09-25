
import React, { useState, useEffect } from 'react';
import api from '../api'; // Import Axios instance
import { Calendar, Clock, MapPin, CheckCircle, MessageSquare, QrCode } from 'lucide-react';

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
  qrCode?: string; // Add QR code field
}

const AppointmentManagement: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'cancelled'>('upcoming');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [messageContent, setMessageContent] = useState('');
  const [userId] = useState('user123'); // Replace with actual user ID

  // Fetch appointments
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await api.get('/appointments');
        // Generate QR codes for appointments (in real app, this would come from backend)
        const appointmentsWithQR = response.data.map((appointment: Appointment) => ({
          ...appointment,
          qrCode: generateQRCodeData(appointment)
        }));
        setAppointments(appointmentsWithQR);
      } catch (error) {
        console.error('Error fetching appointments:', error);
        alert('Failed to fetch appointments. Please try again.');
      }
    };
    fetchAppointments();
  }, []);

  // Generate QR code data (simplified - in real app, use a QR code library)
  const generateQRCodeData = (appointment: Appointment): string => {
    const qrData = {
      appointmentId: appointment._id,
      doctorName: appointment.doctorName,
      patientName: appointment.patient.name,
      date: appointment.date,
      time: appointment.timePeriod,
      type: appointment.type
    };
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(qrData))}`;
  };

  // Filter appointments by tab
  const currentDate = new Date();
  const filteredAppointments = appointments.filter((appointment) => {
    const isUpcoming =
      activeTab === 'upcoming' &&
      appointment.status === 'confirmed' &&
      new Date(appointment.date) >= currentDate;
    const isPast =
      activeTab === 'past' &&
      (appointment.status === 'completed' || new Date(appointment.date) < currentDate);
    const isCancelled = activeTab === 'cancelled' && appointment.status === 'cancelled';
    return isUpcoming || isPast || isCancelled;
  });

  // Handle reschedule
  const handleReschedule = async (appointment: Appointment) => {
    alert(`Rescheduling appointment with ${appointment.doctorName}`);
  };

  // Handle cancel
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

  // Handle send message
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

  // Show QR code
  const handleShowQRCode = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowQRModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
  {/* Header */}
  <header className="bg-white shadow-md sticky top-0 z-10">
    <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
      {/* Back Button */}
      <button
        onClick={() => (window.location.href = "/patient-profile")}
        className="flex items-center text-pink-600 hover:text-pink-700 transition-colors"
      >
        <svg
          className="w-5 h-5 mr-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back 
      </button>

      {/* Title */}
      <h1 className="text-2xl font-bold text-gray-800">Appointments</h1>

      {/* Search + Button */}
      <div className="flex items-center space-x-4">
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
          />
          <svg
            className="absolute left-3 top-3 text-gray-400 h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-sm font-medium shadow"
          onClick={() => (window.location.href = "/appointment-booking")}
        >
          New Appointment
        </button>
      </div>
    </div>
  </header>


      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Tabs */}
        <div className="border-b border-gray-200 mb-6">
          <nav className="flex space-x-6">
            {['upcoming', 'past', 'cancelled'].map((tab) => (
              <button
                key={tab}
                className={`py-3 px-2 text-sm font-semibold transition-all duration-200 ${
                  activeTab === tab
                    ? 'border-b-2 border-blue-600 text-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                onClick={() => setActiveTab(tab as 'upcoming' | 'past' | 'cancelled')}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </div>

        {/* Appointment Cards */}
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
          {filteredAppointments.map((appointment) => (
            <div
              key={appointment._id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow p-6 border border-gray-100"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{appointment.doctorName}</h3>
                  <p className="text-sm text-gray-500">{appointment.specialty}</p>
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

              <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Type</p>
                  <p className="font-medium">{appointment.type}</p>
                </div>
                <div>
                  <p className="text-gray-500">Date & Time</p>
                  <p className="font-medium">{new Date(appointment.date).toLocaleDateString()} at {appointment.timePeriod}</p>
                </div>
                <div>
                  <p className="text-gray-500">Location</p>
                  <p className="font-medium">{appointment.type === 'in-person' ? 'Clinic' : 'Online'}</p>
                </div>
                <div>
                  <p className="text-gray-500">Patient</p>
                  <p className="font-medium">{appointment.patient.name}</p>
                </div>
              </div>

              <div className="mt-4 border-t pt-4">
                <p className="text-sm text-gray-500 mb-1">Payment</p>
                <div className="flex justify-between items-center text-sm">
                  <span>{appointment.payment.method}</span>
                  <span className="font-semibold">${appointment.payment.amount}</span>
                  <span
                    className={`px-2 py-1 rounded-full text-xs ${
                      appointment.payment.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : appointment.payment.status === 'pending'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {appointment.payment.status}
                  </span>
                </div>
              </div>

              {appointment.patient.notes && (
                <div className="mt-4 border-t pt-4">
                  <p className="text-sm text-gray-500 mb-1">Notes</p>
                  <p className="text-sm text-gray-700">{appointment.patient.notes}</p>
                </div>
              )}

              <div className="mt-6 flex space-x-3">
                {appointment.status === 'confirmed' && (
                  <>
                    <button
                      onClick={() => handleReschedule(appointment)}
                      className="flex-1 bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-xl hover:bg-gray-50 text-sm"
                    >
                      <Calendar className="inline w-4 h-4 mr-2" />
                      Reschedule
                    </button>
                    <button
                      onClick={() => handleCancel(appointment)}
                      className="flex-1 bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-xl hover:bg-gray-50 text-sm"
                    >
                      <CheckCircle className="inline w-4 h-4 mr-2" />
                      Cancel
                    </button>
                  </>
                )}
                <button
                  onClick={() => handleShowQRCode(appointment)}
                  className="flex-1 bg-green-600 text-white py-2 px-4 rounded-xl hover:bg-green-700 text-sm shadow"
                >
                  <QrCode className="inline w-4 h-4 mr-2" />
                  Show QR
                </button>
                <button
                  onClick={() => {
                    setSelectedAppointment(appointment);
                    setShowMessageModal(true);
                  }}
                  className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-xl hover:bg-blue-700 text-sm shadow"
                >
                  <MessageSquare className="inline w-4 h-4 mr-2" />
                  Message
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Message Modal */}
      {showMessageModal && selectedAppointment && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Message {selectedAppointment.doctorName}
              </h3>
              <textarea
                value={messageContent}
                onChange={(e) => setMessageContent(e.target.value)}
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-sm"
                placeholder="Type your message here..."
              />
              <div className="mt-4 flex justify-end space-x-3">
                <button
                  onClick={() => setShowMessageModal(false)}
                  className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSendMessage}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm shadow"
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && selectedAppointment && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-sm w-full">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                Appointment QR Code
              </h3>
              
              {/* QR Code Display */}
              <div className="flex justify-center mb-4">
                {selectedAppointment.qrCode ? (
                  <img 
                    src={selectedAppointment.qrCode} 
                    alt="Appointment QR Code" 
                    className="w-48 h-48 border-4 border-white rounded-lg shadow-md"
                  />
                ) : (
                  <div className="w-48 h-48 bg-gray-100 flex items-center justify-center rounded-lg">
                    <span className="text-gray-500">QR Code not available</span>
                  </div>
                )}
              </div>

              {/* Appointment Details */}
              <div className="bg-gray-50 rounded-lg p-4 mb-4">
                <div className="text-sm text-gray-600 space-y-2">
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

              <div className="flex justify-center">
                <button
                  onClick={() => setShowQRModal(false)}
                  className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm shadow"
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