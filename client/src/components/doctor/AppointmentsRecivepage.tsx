

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import io, { Socket } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Send, X, User, Loader2, Video, Check, AlertCircle, MessageSquare, Moon, Sun } from 'lucide-react';

import Footer from '../doctor/Doctor-footer';
import Navbar from '../doctor/doctor-navbar';
// Interfaces
interface PatientInfo {
  _id?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  age?: number;
  gender?: string;
  email?: string;
  phone?: string;
}

interface Appointment {
  _id: string;
  doctorId: string;
  patientId: string;
  patient?: PatientInfo;
  reasonForVisit: string;
  appointmentDate: string;
  type: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  paymentMethod: string;
  amount: number;
  createdAt: string;
  updatedAt: string;
}

interface ChatMessage {
  id: string;
  sender: string;
  body: string;
  timestamp: number;
}

// Socket.IO connection
const socket: Socket = io('http://localhost:4000', { autoConnect: false });

// WebRTC configuration
const pcConfig = {
  iceServers: [
    { urls: 'stun:stun.l.google.com:19302' },
    { urls: 'stun:stun1.l.google.com:19302' },
  ],
};

const AppointmentsRecive: React.FC<{ doctorId: string }> = ({ doctorId }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'confirmed' | 'cancelled'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showDetailModal, setShowDetailModal] = useState<boolean>(false);
  const [showVideoCallModal, setShowVideoCallModal] = useState<boolean>(false);
  const [showCancelModal, setShowCancelModal] = useState<boolean>(false);
  const [appointmentToCancel, setAppointmentToCancel] = useState<string | null>(null);
  const [cancelReason, setCancelReason] = useState<string>('');
  const [cameraAccess, setCameraAccess] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string>('');
  const [callStatus, setCallStatus] = useState<'connecting' | 'connected' | 'failed'>('connecting');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [newMessage, setNewMessage] = useState<string>('');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);
  const peerConnectionRef = useRef<RTCPeerConnection | null>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  // Fetch appointments with retry logic
  const fetchAppointments = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch(`http://localhost:4000/api/appointments?doctorId=${doctorId}`, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('Invalid data format received from server');

      setAppointments(data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
      setError('Failed to load appointments. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [doctorId]);

  // Socket.IO and WebRTC setup
  useEffect(() => {
    if (!window.RTCPeerConnection) {
      setError('WebRTC is not supported in this browser.');
      return;
    }

    socket.connect();
    socket.emit('joinRoom', doctorId);

    socket.on('connect_error', () => {
      setError('Failed to connect to real-time server. Please check your network.');
    });

    socket.on('appointmentConfirmed', (appointment: Appointment) => {
      if (appointment.doctorId === doctorId) {
        setAppointments((prev) =>
          prev.some((a) => a._id === appointment._id)
            ? prev.map((a) => (a._id === appointment._id ? appointment : a))
            : [...prev, appointment]
        );
        setMessage(`Appointment ${appointment._id} confirmed at ${new Date().toLocaleTimeString()}`);
      }
    });

    socket.on('appointmentDeleted', (data: { appointmentId: string; reason: string }) => {
      setAppointments((prev) => prev.filter((a) => a._id !== data.appointmentId));
      setMessage(`Appointment ${data.appointmentId} canceled: ${data.reason}`);
    });

    socket.on('chatMessage', (msg: ChatMessage) => {
      setChatMessages((prev) => [...prev, { ...msg, id: `${msg.timestamp}-${msg.sender}` }]);
    });

    socket.on('offer', async (data: { offer: RTCSessionDescriptionInit; appointmentId: string }) => {
      if (peerConnectionRef.current) {
        try {
          await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(data.offer));
          const answer = await peerConnectionRef.current.createAnswer();
          await peerConnectionRef.current.setLocalDescription(answer);
          socket.emit('answer', { answer, appointmentId: data.appointmentId });
        } catch (error) {
          console.error('Error handling offer:', error);
          setCameraError('Failed to establish video call connection.');
          setCallStatus('failed');
        }
      }
    });

    socket.on('answer', async (data: { answer: RTCSessionDescriptionInit }) => {
      if (peerConnectionRef.current) {
        try {
          await peerConnectionRef.current.setRemoteDescription(new RTCSessionDescription(data.answer));
        } catch (error) {
          console.error('Error handling answer:', error);
          setCameraError('Failed to establish video call connection.');
          setCallStatus('failed');
        }
      }
    });

    socket.on('ice-candidate', async (data: { candidate: RTCIceCandidateInit }) => {
      if (peerConnectionRef.current) {
        try {
          await peerConnectionRef.current.addIceCandidate(new RTCIceCandidate(data.candidate));
        } catch (error) {
          console.error('Error adding ICE candidate:', error);
        }
      }
    });

    // Initial fetch of appointments
    fetchAppointments();

    return () => {
      socket.emit('leaveRoom', doctorId);
      socket.removeAllListeners();
      socket.disconnect();

      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (peerConnectionRef.current) {
        peerConnectionRef.current.close();
      }
    };
  }, [doctorId, fetchAppointments]);

  // Helper functions for patient info
  const getPatientName = useCallback((appt: Appointment): string => {
    const patient = appt.patient;
    return patient
      ? patient.name || (patient.firstName && patient.lastName ? `${patient.firstName} ${patient.lastName}` : 'Not specified')
      : 'Not specified';
  }, []);

  const getPatientAge = useCallback((appt: Appointment): string => {
    return appt.patient?.age?.toString() ?? 'Not specified';
  }, []);

  const getPatientGender = useCallback((appt: Appointment): string => {
    return appt.patient?.gender ?? 'Not specified';
  }, []);

  const getPatientContact = useCallback((appt: Appointment): string => {
    const patient = appt.patient;
    return patient ? `${patient.email || 'No email'} / ${patient.phone || 'No phone'}` : 'Not specified';
  }, []);

  // Action handlers
  const handleConfirm = useCallback(async (appointmentId: string) => {
    try {
      setMessage('');
      const response = await fetch(`http://localhost:4000/api/appointments/${appointmentId}/confirm`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorId }),
      });

      if (!response.ok) throw new Error('Failed to confirm appointment');
      const updatedAppointment = await response.json();
      setAppointments((prev) =>
        prev.map((appt) => (appt._id === appointmentId ? updatedAppointment : appt))
      );
      setMessage('Appointment confirmed successfully');
    } catch (error) {
      console.error('Error confirming appointment:', error);
      setMessage('Failed to confirm appointment');
    }
  }, [doctorId]);

  const openCancelModal = useCallback((appointmentId: string) => {
    setAppointmentToCancel(appointmentId);
    setCancelReason('');
    setShowCancelModal(true);
  }, []);

  const handleCancel = useCallback(async () => {
    if (!appointmentToCancel) return;

    try {
      setMessage('');
      const response = await fetch(`http://localhost:4000/api/appointments/${appointmentToCancel}/cancel`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ doctorId, reason: cancelReason }),
      });

      if (!response.ok) throw new Error('Failed to cancel appointment');
      const updatedAppointment = await response.json();
      setAppointments((prev) =>
        prev.map((appt) => (appt._id === appointmentToCancel ? updatedAppointment : appt))
      );
      setMessage('Appointment cancelled successfully');
      setShowCancelModal(false);
      setAppointmentToCancel(null);
      setCancelReason('');
    } catch (error) {
      console.error('Error cancelling appointment:', error);
      setMessage('Failed to cancel appointment');
    }
  }, [appointmentToCancel, cancelReason, doctorId]);

  const initWebRTC = useCallback(async (appointmentId: string) => {
    try {
      setCameraError('');
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      localStreamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }

      setCameraAccess(true);
      peerConnectionRef.current = new RTCPeerConnection(pcConfig);

      stream.getTracks().forEach((track) => {
        peerConnectionRef.current!.addTrack(track, stream);
      });

      peerConnectionRef.current.ontrack = (event) => {
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = event.streams[0];
        }
        setCallStatus('connected');
      };

      peerConnectionRef.current.onicecandidate = (event) => {
        if (event.candidate) {
          socket.emit('ice-candidate', { candidate: event.candidate, appointmentId });
        }
      };

      peerConnectionRef.current.onconnectionstatechange = () => {
        if (peerConnectionRef.current?.connectionState === 'failed') {
          setCallStatus('failed');
          setCameraError('Video call connection failed. Please try again.');
        }
      };

      const offer = await peerConnectionRef.current.createOffer();
      await peerConnectionRef.current.setLocalDescription(offer);
      socket.emit('offer', { offer, appointmentId });
    } catch (error) {
      console.error('Error initializing WebRTC:', error);
      setCameraError('Could not initialize video call. Please check permissions.');
      setCameraAccess(false);
      setCallStatus('failed');
    }
  }, []);

  const handleVideoCall = useCallback(
    async (appointmentId: string, patientName: string) => {
      const appointment = appointments.find((appt) => appt._id === appointmentId);
      if (!appointment || appointment.status !== 'confirmed') {
        setMessage('Video calls are only available for confirmed appointments.');
        return;
      }

      setSelectedAppointment(appointment);
      setMessage(`Initiating video call with ${patientName} for appointment ${appointmentId}`);
      setShowVideoCallModal(true);
      setCallStatus('connecting');
      setChatMessages([]);

      socket.emit('joinChatRoom', { appointmentId, doctorId });
      await initWebRTC(appointmentId);
    },
    [appointments, initWebRTC, doctorId]
  );

  const sendMessage = useCallback(() => {
    if (!newMessage.trim() || !selectedAppointment) return;

    const message: ChatMessage = {
      id: `${Date.now()}-${doctorId}`,
      sender: `doctor_${doctorId}`,
      body: newMessage,
      timestamp: Date.now(),
    };

    socket.emit('chatMessage', { appointmentId: selectedAppointment._id, message });
    setChatMessages((prev) => [...prev, message]);
    setNewMessage('');
  }, [newMessage, selectedAppointment, doctorId]);

  const stopVideoCall = useCallback(() => {
    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((track) => track.stop());
      localStreamRef.current = null;
    }

    if (peerConnectionRef.current) {
      socket.emit('call-ended', { appointmentId: selectedAppointment?._id });
      peerConnectionRef.current.close();
      peerConnectionRef.current = null;
    }

    if (videoRef.current) videoRef.current.srcObject = null;
    if (remoteVideoRef.current) remoteVideoRef.current.srcObject = null;

    socket.emit('leaveChatRoom', { appointmentId: selectedAppointment?._id, doctorId });

    setCameraAccess(false);
    setShowVideoCallModal(false);
    setChatMessages([]);
    setSelectedAppointment(null);
    setMessage('Video call ended.');
  }, [selectedAppointment, doctorId]);

  const formatDate = useCallback((dateString: string): string => {
    try {
      const date = new Date(dateString);
      return isNaN(date.getTime()) ? 'Invalid Date' : date.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' });
    } catch {
      return 'Invalid Date';
    }
  }, []);

  const formatPayment = useCallback((paymentMethod: string, amount: number): string => {
    return paymentMethod && amount ? `${paymentMethod} $${amount.toFixed(2)}` : 'Not specified';
  }, []);

  const filteredAppointments = useMemo(() => {
    return filterStatus === 'all' ? appointments : appointments.filter((appt) => appt.status === filterStatus);
  }, [appointments, filterStatus]);

  const statusCounts = useMemo(() => ({
    all: appointments.length,
    pending: appointments.filter((a) => a.status === 'pending').length,
    confirmed: appointments.filter((a) => a.status === 'confirmed').length,
    cancelled: appointments.filter((a) => a.status === 'cancelled').length,
  }), [appointments]);

  const viewAppointmentDetails = useCallback((appt: Appointment) => {
    setSelectedAppointment(appt);
    setShowDetailModal(true);
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
    document.documentElement.classList.toggle('dark');
  };

  const modalVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: 'easeOut' } },
    exit: { opacity: 0, y: 50, transition: { duration: 0.2 } },
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 p-6 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-16 w-16 animate-spin text-blue-600 dark:text-blue-400 mx-auto" />
          <p className="mt-6 text-gray-700 dark:text-gray-300 text-lg font-medium">Loading appointments...</p>
          <p className="text-gray-500 dark:text-gray-400">Please wait while we fetch your schedule</p>
        </div>
      </div>
    );
  }

 return (
  <div>
    <Navbar />
    <div className={`min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900 p-4 md:p-6 ${isDarkMode ? 'dark' : ''}`}>
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 mb-6 mt-16">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Appointment Management</h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">Doctor ID: {doctorId}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={fetchAppointments}
                className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 flex items-center shadow-sm"
                aria-label="Refresh appointments"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
                Refresh
              </button>
              <button
                onClick={toggleDarkMode}
                className="px-4 py-2 bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-600 flex items-center shadow-sm"
                aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              >
                {isDarkMode ? <Sun className="w-5 h-5 mr-2" /> : <Moon className="w-5 h-5 mr-2" />}
                {isDarkMode ? 'Light Mode' : 'Dark Mode'}
              </button>
              <div className="flex bg-gray-100 dark:bg-gray-700 p-1 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-white dark:bg-gray-600 shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}
                  aria-label="Grid view"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"></path>
                  </svg>
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-white dark:bg-gray-600 shadow-sm' : 'text-gray-500 dark:text-gray-400'}`}
                  aria-label="List view"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Status Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-6">
            {(['all', 'pending', 'confirmed', 'cancelled'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  filterStatus === status
                    ? 'bg-blue-100 dark:bg-blue-600 text-blue-800 dark:text-blue-100 shadow-inner'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                }`}
                aria-label={`Filter by ${status} appointments`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
                <span className="ml-1 bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-200 rounded-full px-2 py-0.5 text-xs">
                  {statusCounts[status]}
                </span>
              </button>
            ))}
          </div>
        </div>

        {message && (
          <motion.div
            className="bg-blue-50 dark:bg-blue-900 text-blue-800 dark:text-blue-200 p-4 mb-6 rounded-xl border border-blue-200 dark:border-blue-700 flex justify-between items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <span>{message}</span>
            <button
              onClick={() => setMessage('')}
              className="text-blue-600 dark:text-blue-300 hover:text-blue-800 dark:hover:text-blue-100 font-bold text-lg"
              aria-label="Dismiss message"
            >
              ×
            </button>
          </motion.div>
        )}

        {error && (
          <motion.div
            className="bg-red-50 dark:bg-red-900 text-red-800 dark:text-red-200 p-4 mb-6 rounded-xl border border-red-200 dark:border-red-700"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {error}
            <button
              onClick={fetchAppointments}
              className="ml-4 px-3 py-1 bg-red-600 dark:bg-red-700 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-800 text-sm"
              aria-label="Retry loading appointments"
            >
              Retry
            </button>
          </motion.div>
        )}

        {/* Appointment Cards/List */}
        <AnimatePresence>
          {filteredAppointments.length === 0 ? (
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-8 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="mx-auto w-24 h-24 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
                </svg>
              </div>
              <h3 className="mt-6 text-lg font-medium text-gray-900 dark:text-gray-100">No appointments found</h3>
              <p className="mt-2 text-gray-500 dark:text-gray-400 max-w-md mx-auto">
                {filterStatus === 'all'
                  ? "You don't have any appointments yet. When appointments are booked, they will appear here."
                  : `You don't have any ${filterStatus} appointments.`}
              </p>
            </motion.div>
          ) : viewMode === 'grid' ? (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {filteredAppointments.map((appt) => (
                <motion.div
                  key={appt._id}
                  className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                >
                  <div
                    className={`p-4 border-b ${
                      appt.status === 'confirmed'
                        ? 'bg-green-50 dark:bg-green-900'
                        : appt.status === 'pending'
                        ? 'bg-yellow-50 dark:bg-yellow-900'
                        : 'bg-red-50 dark:bg-red-900'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            appt.status === 'confirmed'
                              ? 'bg-green-100 dark:bg-green-700 text-green-800 dark:text-green-200'
                              : appt.status === 'pending'
                              ? 'bg-yellow-100 dark:bg-yellow-700 text-yellow-800 dark:text-yellow-200'
                              : 'bg-red-100 dark:bg-red-700 text-red-800 dark:text-red-200'
                          }`}
                        >
                          {appt.status.toUpperCase()}
                        </span>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">ID: {appt._id.substring(0, 8)}...</p>
                      </div>
                      <button
                        onClick={() => viewAppointmentDetails(appt)}
                        className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                        aria-label="View appointment details"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                      </button>
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-700 rounded-full flex items-center justify-center mr-3">
                        <User className="w-6 h-6 text-blue-600 dark:text-blue-300" />
                      </div>
                      <div>
                        <h3 className="font-medium text-gray-900 dark:text-gray-100">{getPatientName(appt)}</h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{getPatientAge(appt)} years, {getPatientGender(appt)}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <svg className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                        </svg>
                        <span className="truncate">{appt.patient?.email || 'No email'}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <svg className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                        </svg>
                        <span>{appt.patient?.phone || 'No phone'}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <svg className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                        </svg>
                        <span>{formatDate(appt.appointmentDate)}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                        <svg className="w-4 h-4 mr-2 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
                        </svg>
                        <span className="truncate">{appt.reasonForVisit || 'Not specified'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="px-4 py-3 bg-gray-50 dark:bg-gray-700 border-t border-gray-100 dark:border-gray-600 flex justify-between items-center">
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{formatPayment(appt.paymentMethod, appt.amount)}</span>
                    <div className="flex space-x-2">
                      {appt.status !== 'confirmed' && (
                        <button
                          onClick={() => handleConfirm(appt._id)}
                          className="p-2 bg-green-500 dark:bg-green-600 text-white rounded-lg hover:bg-green-600 dark:hover:bg-green-700 transition-colors"
                          title="Confirm Appointment"
                          aria-label="Confirm appointment"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={() => openCancelModal(appt._id)}
                        className="p-2 bg-red-500 dark:bg-red-600 text-white rounded-lg hover:bg-red-600 dark:hover:bg-red-700 transition-colors"
                        title="Cancel Appointment"
                        aria-label="Cancel appointment"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleVideoCall(appt._id, getPatientName(appt))}
                        className="p-2 bg-blue-500 dark:bg-blue-600 text-white rounded-lg hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors"
                        title="Start Video Call"
                        aria-label="Start video call"
                      >
                        <Video className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-gray-50 dark:bg-gray-700">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Patient</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Appointment Time</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Reason</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Type</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Payment</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                  {filteredAppointments.map((appt) => (
                    <tr key={appt._id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10">
                            <div className="h-10 w-10 bg-blue-100 dark:bg-blue-700 rounded-full flex items-center justify-center">
                              <User className="h-6 w-6 text-blue-600 dark:text-blue-300" />
                            </div>
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900 dark:text-gray-100">{getPatientName(appt)}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400">{getPatientAge(appt)} years, {getPatientGender(appt)}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{formatDate(appt.appointmentDate)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100">{appt.reasonForVisit || 'Not specified'}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{appt.type || 'Not specified'}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            appt.status === 'confirmed'
                              ? 'bg-green-100 dark:bg-green-700 text-green-800 dark:text-green-200'
                              : appt.status === 'pending'
                              ? 'bg-yellow-100 dark:bg-yellow-700 text-yellow-800 dark:text-yellow-200'
                              : 'bg-red-100 dark:bg-red-700 text-red-800 dark:text-red-200'
                          }`}
                        >
                          {appt.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{formatPayment(appt.paymentMethod, appt.amount)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          {appt.status !== 'confirmed' && (
                            <button
                              onClick={() => handleConfirm(appt._id)}
                              className="text-green-600 dark:text-green-400 hover:text-green-900 dark:hover:text-green-300"
                              title="Confirm Appointment"
                              aria-label="Confirm appointment"
                            >
                              <Check className="w-5 h-5" />
                            </button>
                          )}
                          <button
                            onClick={() => openCancelModal(appt._id)}
                            className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300"
                            title="Cancel Appointment"
                            aria-label="Cancel appointment"
                          >
                            <X className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleVideoCall(appt._id, getPatientName(appt))}
                            className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300"
                            title="Start Video Call"
                            aria-label="Start video call"
                          >
                            <Video className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => viewAppointmentDetails(appt)}
                            className="text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300"
                            title="View Details"
                            aria-label="View appointment details"
                          >
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Appointment Detail Modal */}
        <AnimatePresence>
          {showDetailModal && selectedAppointment && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Appointment Details</h3>
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                    aria-label="Close details modal"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
                <div className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Patient Information</h4>
                      <div className="space-y-2">
                        <p className="text-sm">
                          <span className="font-medium">Name:</span> {getPatientName(selectedAppointment)}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Age:</span> {getPatientAge(selectedAppointment)}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Gender:</span> {getPatientGender(selectedAppointment)}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Email:</span> {selectedAppointment.patient?.email || 'Not specified'}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Phone:</span> {selectedAppointment.patient?.phone || 'Not specified'}
                        </p>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Appointment Details</h4>
                      <div className="space-y-2">
                        <p className="text-sm">
                          <span className="font-medium">Date & Time:</span> {formatDate(selectedAppointment.appointmentDate)}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Type:</span> {selectedAppointment.type || 'Not specified'}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Status:</span>
                          <span
                            className={`ml-1 px-2 py-0.5 rounded-full text-xs font-medium ${
                              selectedAppointment.status === 'confirmed'
                                ? 'bg-green-100 dark:bg-green-700 text-green-800 dark:text-green-200'
                                : selectedAppointment.status === 'pending'
                                ? 'bg-yellow-100 dark:bg-yellow-700 text-yellow-800 dark:text-yellow-200'
                                : 'bg-red-100 dark:bg-red-700 text-red-800 dark:text-red-200'
                            }`}
                          >
                            {selectedAppointment.status}
                          </span>
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Reason:</span> {selectedAppointment.reasonForVisit || 'Not specified'}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Payment:</span> {formatPayment(selectedAppointment.paymentMethod, selectedAppointment.amount)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 rounded-b-xl flex justify-end space-x-3">
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-500"
                    aria-label="Close details modal"
                  >
                    Close
                  </button>
                  {selectedAppointment.status !== 'confirmed' && (
                    <button
                      onClick={() => {
                        handleConfirm(selectedAppointment._id);
                        setShowDetailModal(false);
                      }}
                      className="px-4 py-2 bg-green-600 dark:bg-green-700 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-800"
                      aria-label="Confirm appointment"
                    >
                      Confirm Appointment
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cancel Appointment Modal */}
        <AnimatePresence>
          {showCancelModal && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg max-w-md w-full">
                <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Cancel Appointment</h3>
                </div>
                <div className="p-6">
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Are you sure you want to cancel this appointment? Please provide a reason:</p>
                  <textarea
                    value={cancelReason}
                    onChange={(e) => setCancelReason(e.target.value)}
                    placeholder="Reason for cancellation"
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-blue-500 dark:focus:border-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    rows={3}
                    aria-label="Cancellation reason"
                  />
                </div>
                <div className="p-6 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 rounded-b-xl flex justify-end space-x-3">
                  <button
                    onClick={() => {
                      setShowCancelModal(false);
                      setAppointmentToCancel(null);
                      setCancelReason('');
                    }}
                    className="px-4 py-2 bg-white dark:bg-gray-600 border border-gray-300 dark:border-gray-500 text-gray-700 dark:text-gray-200 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-500"
                    aria-label="Cancel cancellation"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleCancel}
                    disabled={!cancelReason.trim()}
                    className={`px-4 py-2 text-white rounded-lg ${
                      cancelReason.trim()
                        ? 'bg-red-600 dark:bg-red-700 hover:bg-red-700 dark:hover:bg-red-800'
                        : 'bg-red-400 dark:bg-red-500 cursor-not-allowed'
                    }`}
                    aria-label="Confirm cancellation"
                  >
                    Confirm Cancellation
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Video Call Modal */}
        <AnimatePresence>
          {showVideoCallModal && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50"
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg w-full max-w-6xl h-5/6 flex flex-col">
                <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100">Video Consultation</h3>
                  <div className="flex items-center">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium mr-2 ${
                        callStatus === 'connected'
                          ? 'bg-green-100 dark:bg-green-700 text-green-800 dark:text-green-200'
                          : callStatus === 'connecting'
                          ? 'bg-yellow-100 dark:bg-yellow-700 text-yellow-800 dark:text-yellow-200'
                          : 'bg-red-100 dark:bg-red-700 text-red-800 dark:text-red-200'
                      }`}
                    >
                      {callStatus.toUpperCase()}
                    </span>
                    <button
                      onClick={stopVideoCall}
                      className="text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300"
                      aria-label="End video call"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>
                </div>
                <div className="flex-1 flex flex-col md:flex-row p-4 gap-4">
                  {/* Video Section */}
                  <div className="flex-1 flex flex-col gap-4">
                    <div className="flex-1 bg-black rounded-lg overflow-hidden relative">
                      <video
                        ref={remoteVideoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                        aria-label="Remote video feed"
                      />
                      {callStatus === 'connecting' && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                          <div className="text-white text-center">
                            <Loader2 className="h-12 w-12 animate-spin mx-auto mb-2" />
                            <p>Connecting to patient...</p>
                          </div>
                        </div>
                      )}
                      {cameraError && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-50">
                          <div className="text-white text-center">
                            <AlertCircle className="h-12 w-12 mx-auto mb-2" />
                            <p>{cameraError}</p>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="h-32 bg-gray-800 rounded-lg overflow-hidden">
                      <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        muted
                        className="w-full h-full object-cover"
                        aria-label="Local video feed"
                      />
                    </div>
                    <div className="flex justify-center space-x-4">
                      <button
                        onClick={stopVideoCall}
                        className="p-3 bg-red-500 dark:bg-red-600 text-white rounded-full hover:bg-red-600 dark:hover:bg-red-700"
                        aria-label="End call"
                      >
                        <X className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                  {/* Chat Section */}
                  <div className="w-full md:w-80 bg-gray-50 dark:bg-gray-700 rounded-lg flex flex-col">
                    <div className="p-3 border-b border-gray-200 dark:border-gray-600">
                      <h4 className="font-medium text-gray-900 dark:text-gray-100">Chat</h4>
                    </div>
                    <div ref={chatContainerRef} className="flex-1 p-3 overflow-y-auto">
                      {chatMessages.length === 0 ? (
                        <p className="text-gray-500 dark:text-gray-400 text-center py-4">No messages yet</p>
                      ) : (
                        chatMessages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`mb-3 ${msg.sender === `doctor_${doctorId}` ? 'text-right' : ''}`}
                          >
                            <div
                              className={`inline-block p-2 rounded-lg ${
                                msg.sender === `doctor_${doctorId}`
                                  ? 'bg-blue-100 dark:bg-blue-600 text-blue-900 dark:text-blue-100'
                                  : 'bg-gray-100 dark:bg-gray-600 text-gray-900 dark:text-gray-100'
                              }`}
                            >
                              <p className="text-sm">{msg.body}</p>
                              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                {new Date(msg.timestamp).toLocaleTimeString()}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    <div className="p-3 border-t border-gray-200 dark:border-gray-600">
                      <div className="flex">
                        <input
                          type="text"
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                          placeholder="Type a message..."
                          className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded-l-lg focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 focus:border-blue-500 dark:focus:border-blue-400 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                          aria-label="Chat input"
                        />
                        <button
                          onClick={sendMessage}
                          className="px-4 bg-blue-600 dark:bg-blue-700 text-white rounded-r-lg hover:bg-blue-700 dark:hover:bg-blue-800"
                          aria-label="Send message"
                        >
                          <Send className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 rounded-b-xl flex justify-between">
                  <p className="text-sm text-gray-500 dark:text-gray-400">Secure video consultation</p>
                  <button
                    onClick={stopVideoCall}
                    className="px-4 py-2 bg-red-600 dark:bg-red-700 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-800"
                    aria-label="End video call"
                  >
                    End Call
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
    
  <Footer />
    </div>
    
  );
};

export default AppointmentsRecive;