import React, { useState, useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  type: 'message' | 'comment' | 'connect' | 'registration' | 'appointment' | 'medication' | 'lab_test' | 'vaccination' | 'blood_request' | 'donor_match';
  user?: {
    name: string;
    avatar?: string;
  };
  action?: {
    label: string;
    onClick: () => void;
  };
  priority?: 'low' | 'medium' | 'high';
  appointmentDate?: Date;
  donorMatchTime?: Date;
}

const NotificationPage: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isConnected, setIsConnected] = useState(false);
  const [filter, setFilter] = useState<'all' | 'today' | 'yesterday' | 'weekly' | 'monthly'>('all');
  const [showAppointmentModal, setShowAppointmentModal] = useState(false);
  const [appointmentData, setAppointmentData] = useState({
    date: '',
    time: '',
    doctor: '',
    reason: ''
  });
  const socketRef = useRef<Socket | null>(null);
  const notificationsEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const socketUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:3000';
    socketRef.current = io(socketUrl, {
      transports: ['websocket'],
      withCredentials: true,
    });

    socketRef.current.on('connect', () => {
      setIsConnected(true);
      console.log('Connected to notification server');
    });

    socketRef.current.on('disconnect', () => {
      setIsConnected(false);
      console.log('Disconnected from notification server');
    });

    socketRef.current.on('new-notification', (newNotification: Omit<Notification, 'id'>) => {
      const notificationWithId: Notification = {
        ...newNotification,
        id: Math.random().toString(36).substring(2, 9),
        timestamp: new Date(newNotification.timestamp),
        priority: newNotification.priority || 'medium',
      };
      setNotifications(prev => [notificationWithId, ...prev]);
      setUnreadCount(prev => prev + 1);
      playNotificationSound();
    });

    // Simulate donor match notifications
    socketRef.current.on('donor-match', (data: { requestId: string; donorName: string; matchTime: Date }) => {
      const donorNotification: Notification = {
        id: Math.random().toString(36).substring(2, 9),
        title: 'Donor Match Found!',
        message: `Blood donor ${data.donorName} has been matched with your request. Time difference: ${getTimeDifference(new Date(data.matchTime))}`,
        timestamp: new Date(),
        isRead: false,
        type: 'donor_match',
        priority: 'high',
        donorMatchTime: new Date(data.matchTime),
        action: {
          label: 'View Match Details',
          onClick: () => console.log('View donor match details')
        }
      };
      setNotifications(prev => [donorNotification, ...prev]);
      setUnreadCount(prev => prev + 1);
      playNotificationSound();
    });

    fetchInitialNotifications();

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
      }
    };
  }, []);

  // Scroll to bottom when new notifications arrive
  useEffect(() => {
    notificationsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [notifications]);

  const fetchInitialNotifications = async () => {
    try {
      const now = new Date();
      const mockNotifications: Notification[] = [
        {
          id: '1',
          title: 'Doctor Appointment Tomorrow',
          message: 'You have an appointment with Dr. Smith at 10:00 AM.',
          timestamp: new Date(now.getTime() + 24 * 60 * 60 * 1000),
          isRead: false,
          type: 'appointment',
          priority: 'high',
          appointmentDate: new Date(now.getTime() + 24 * 60 * 60 * 1000),
          action: {
            label: 'View Details',
            onClick: () => console.log('View appointment details')
          }
        },
        {
          id: '2',
          title: 'Medication Reminder',
          message: 'Time to take your morning dose of Metformin.',
          timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000),
          isRead: false,
          type: 'medication',
          priority: 'high',
          action: {
            label: 'Confirm Taken',
            onClick: () => console.log('Medication taken')
          }
        },
        {
          id: '3',
          title: 'Lab Test Due',
          message: 'Your annual blood work is scheduled for next week.',
          timestamp: new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000),
          isRead: false,
          type: 'lab_test',
          priority: 'medium'
        },
        {
          id: '4',
          title: 'Vaccination Reminder',
          message: 'Your flu shot is due this month.',
          timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000),
          isRead: false,
          type: 'vaccination',
          priority: 'medium',
          action: {
            label: 'Schedule',
            onClick: () => console.log('Schedule vaccination')
          }
        },
        {
          id: '5',
          title: 'Blood Request Submitted',
          message: 'Your blood donation request has been submitted successfully.',
          timestamp: new Date(now.getTime() - 30 * 60 * 1000),
          isRead: false,
          type: 'blood_request',
          priority: 'high',
          action: {
            label: 'Track Request',
            onClick: () => console.log('Track blood request')
          }
        },
        {
          id: '6',
          title: 'Donor Match Found',
          message: 'Blood donor John Doe has been matched with your request.',
          timestamp: new Date(now.getTime() - 15 * 60 * 1000),
          isRead: false,
          type: 'donor_match',
          priority: 'high',
          donorMatchTime: new Date(now.getTime() - 20 * 60 * 1000),
          action: {
            label: 'View Match',
            onClick: () => console.log('View donor match')
          }
        }
      ];

      setNotifications(mockNotifications);
      setUnreadCount(mockNotifications.filter(notif => !notif.isRead).length);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
    }
  };

  const playNotificationSound = () => {
    const audio = new Audio('/sounds/notification.mp3');
    audio.play().catch(e => console.log('Audio play failed:', e));
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, isRead: true } : notif
      )
    );
    setUnreadCount(prev => (prev > 0 ? prev - 1 : 0));
    socketRef.current?.emit('mark-read', id);
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, isRead: true }))
    );
    setUnreadCount(0);
    const unreadIds = notifications
      .filter(notif => !notif.isRead)
      .map(notif => notif.id);
    if (unreadIds.length > 0) {
      socketRef.current?.emit('mark-all-read', unreadIds);
    }
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
    socketRef.current?.emit('delete-notification', id);
  };

  const clearAllNotifications = () => {
    setNotifications([]);
    setUnreadCount(0);
    socketRef.current?.emit('clear-all-notifications');
  };

  const getTimeDifference = (matchTime: Date): string => {
    const now = new Date();
    const diffMs = now.getTime() - matchTime.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) {
      return `${diffMins} minutes ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else {
      return `${diffDays} days ago`;
    }
  };

  const filterNotifications = (notifications: Notification[]) => {
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterdayStart = new Date(todayStart.getTime() - 24 * 60 * 60 * 1000);
    const weekStart = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    switch (filter) {
      case 'today':
        return notifications.filter(notif => notif.timestamp >= todayStart);
      case 'yesterday':
        return notifications.filter(notif => 
          notif.timestamp >= yesterdayStart && notif.timestamp < todayStart
        );
      case 'weekly':
        return notifications.filter(notif => notif.timestamp >= weekStart);
      case 'monthly':
        return notifications.filter(notif => notif.timestamp >= monthStart);
      default:
        return notifications;
    }
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'message':
        return (
          <svg className="w-6 h-6 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
          </svg>
        );
      case 'comment':
        return (
          <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
          </svg>
        );
      case 'connect':
        return (
          <svg className="w-6 h-6 text-purple-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6z" />
          </svg>
        );
      case 'registration':
        return (
          <svg className="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
          </svg>
        );
      case 'appointment':
        return (
          <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
        );
      case 'medication':
        return (
          <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 2a1 1 0 011 1v1h3a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h3V3a1 1 0 011-1zm-1 8h2v2H9v-2z" />
          </svg>
        );
      case 'lab_test':
        return (
          <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm6 4a1 1 0 100-2 1 1 0 000 2zm0 4a1 1 0 100-2 1 1 0 000 2zm0 4a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
        );
      case 'vaccination':
        return (
          <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M7 3a1 1 0 011 1v1.586l7.293 7.293a1 1 0 010 1.414l-2.586 2.586a1 1 0 01-1.414 0L4 8.586V5a2 2 0 012-2h1z" />
          </svg>
        );
      case 'blood_request':
        return (
          <svg className="w-6 h-6 text-red-600" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 9a1 1 0 000 2h6a1 1 0 100-2H7z" />
          </svg>
        );
      case 'donor_match':
        return (
          <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 24) {
      return `Today at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffInHours < 48) {
      return `Yesterday at ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (diffInHours < 168) {
      return date.toLocaleDateString('en-US', { weekday: 'long', hour: '2-digit', minute: '2-digit' });
    }
    return date.toLocaleDateString('en-US', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleBookAppointment = () => {
    setShowAppointmentModal(true);
  };

  const handleSubmitAppointment = (e: React.FormEvent) => {
    e.preventDefault();
    const newAppointment: Notification = {
      id: Math.random().toString(36).substring(2, 9),
      title: 'Appointment Booked',
      message: `Appointment with ${appointmentData.doctor} on ${appointmentData.date} at ${appointmentData.time}`,
      timestamp: new Date(),
      isRead: false,
      type: 'appointment',
      priority: 'medium',
      appointmentDate: new Date(appointmentData.date + 'T' + appointmentData.time),
      action: {
        label: 'View Details',
        onClick: () => console.log('View appointment details')
      }
    };
    setNotifications(prev => [newAppointment, ...prev]);
    setUnreadCount(prev => prev + 1);
    setShowAppointmentModal(false);
    setAppointmentData({ date: '', time: '', doctor: '', reason: '' });
  };

  const filteredNotifications = filterNotifications(notifications);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
              </svg>
              <h1 className="text-2xl font-bold text-white">Health Notifications</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="bg-white text-blue-600 px-3 py-1 rounded-full text-sm font-semibold shadow-sm">
                {unreadCount} unread
              </span>
              <button
                onClick={markAllAsRead}
                className="text-white hover:text-blue-100 text-sm font-medium transition-colors"
              >
                Mark all as read
              </button>
              <button
                onClick={clearAllNotifications}
                className="text-white hover:text-blue-100 text-sm font-medium transition-colors"
              >
                Clear all
              </button>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="px-6 py-4 bg-gray-50 border-b">
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === 'all' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter('today')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === 'today' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Today
              </button>
              <button
                onClick={() => setFilter('yesterday')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === 'yesterday' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                Yesterday
              </button>
              <button
                onClick={() => setFilter('weekly')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === 'weekly' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                This Week
              </button>
              <button
                onClick={() => setFilter('monthly')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === 'monthly' 
                    ? 'bg-blue-600 text-white' 
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                This Month
              </button>
              <button
                onClick={handleBookAppointment}
                className="ml-auto px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-full hover:bg-green-700 transition-colors"
              >
                Book Appointment
              </button>
            </div>
          </div>

          {/* Notifications List with Scrollbar */}
          <div className="max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-300 scrollbar-track-blue-100">
            {filteredNotifications.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <svg
                  className="mx-auto h-16 w-16 text-gray-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                  />
                </svg>
                <h3 className="mt-3 text-lg font-medium text-gray-900">No notifications</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {filter === 'all' 
                    ? "You're all caught up with your health tasks!" 
                    : `No notifications found for ${filter}`
                  }
                </p>
              </div>
            ) : (
              filteredNotifications.map(notification => (
                <div
                  key={notification.id}
                  className={`px-6 py-5 hover:bg-gray-50 transition-colors duration-200 ${
                    !notification.isRead ? 'bg-blue-50' : 'bg-white'
                  } ${notification.priority === 'high' ? 'border-l-4 border-red-500' : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 pt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {notification.title}
                          </h3>
                          {notification.priority === 'high' && (
                            <span className="text-xs font-medium text-red-600 uppercase">Urgent</span>
                          )}
                        </div>
                        <div className="flex items-center space-x-3">
                          <span className="text-sm text-gray-500">{formatDate(notification.timestamp)}</span>
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              deleteNotification(notification.id);
                            }}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                          >
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path
                                fillRule="evenodd"
                                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                                clipRule="evenodd"
                              />
                            </svg>
                          </button>
                        </div>
                      </div>
                      {notification.message && (
                        <p className="mt-2 text-sm text-gray-600">{notification.message}</p>
                      )}
                      {notification.donorMatchTime && (
                        <p className="mt-1 text-sm text-green-600 font-medium">
                          Match found {getTimeDifference(notification.donorMatchTime)}
                        </p>
                      )}
                      {notification.appointmentDate && (
                        <p className="mt-1 text-sm text-blue-600 font-medium">
                          Scheduled for {notification.appointmentDate.toLocaleDateString()} at{' '}
                          {notification.appointmentDate.toLocaleTimeString([], { 
                            hour: '2-digit', 
                            minute: '2-digit' 
                          })}
                        </p>
                      )}
                      {notification.action && (
                        <div className="mt-3 flex items-center space-x-2">
                          <button
                            onClick={e => {
                              e.stopPropagation();
                              notification.action?.onClick();
                            }}
                            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                          >
                            {notification.action.label}
                          </button>
                          {notification.type === 'appointment' && (
                            <button
                              onClick={e => {
                                e.stopPropagation();
                                console.log('Join video consultation');
                              }}
                              className="inline-flex items-center px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors"
                            >
                              Join Video Call
                            </button>
                          )}
                          {notification.type === 'donor_match' && (
                            <button
                              onClick={e => {
                                e.stopPropagation();
                                console.log('Contact donor');
                              }}
                              className="inline-flex items-center px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
                            >
                              Contact Donor
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
            <div ref={notificationsEndRef} />
          </div>

          <div className="px-6 py-4 bg-gray-50 flex justify-between items-center">
            <div className="text-sm font-medium text-gray-600">
              Connection status:{' '}
              <span className={isConnected ? 'text-green-600' : 'text-red-600'}>
                {isConnected ? 'Connected' : 'Disconnected'}
              </span>
            </div>
            <button
              onClick={fetchInitialNotifications}
              className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
            >
              Refresh Notifications
            </button>
          </div>
        </div>
      </div>

      {/* Appointment Booking Modal */}
      {showAppointmentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
            <div className="flex justify-between items-center px-6 py-4 border-b">
              <h3 className="text-lg font-semibold text-gray-900">Book Appointment</h3>
              <button
                onClick={() => setShowAppointmentModal(false)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <form onSubmit={handleSubmitAppointment} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Doctor</label>
                <input
                  type="text"
                  required
                  value={appointmentData.doctor}
                  onChange={e => setAppointmentData({...appointmentData, doctor: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Dr. Smith"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                <input
                  type="date"
                  required
                  value={appointmentData.date}
                  onChange={e => setAppointmentData({...appointmentData, date: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                <input
                  type="time"
                  required
                  value={appointmentData.time}
                  onChange={e => setAppointmentData({...appointmentData, time: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
                <textarea
                  value={appointmentData.reason}
                  onChange={e => setAppointmentData({...appointmentData, reason: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Brief reason for appointment"
                  rows={3}
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAppointmentModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
                >
                  Book Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotificationPage;