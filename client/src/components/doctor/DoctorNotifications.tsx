// DoctorNotifications.tsx
import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  CheckCircle2, 
  Loader, 
  Calendar, 
  MessageCircle, 
  AlertTriangle, 
  Stethoscope,
  Clock,
  User,
  X,
  Mail,
  Filter
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

// Types
interface Notification {
  id: string;
  type: 'appointment' | 'message' | 'reminder' | 'system' | 'urgent';
  title: string;
  message: string;
  timestamp: Date;
  isRead: boolean;
  priority: 'low' | 'medium' | 'high';
  sender?: string;
  patientId?: string;
  appointmentId?: string;
}

type NotificationFilter = 'all' | 'unread' | 'appointment' | 'urgent';

// Custom Hook
const useNotifications = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filter, setFilter] = useState<NotificationFilter>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const mockNotifications: Notification[] = [
      {
        id: '1',
        type: 'appointment',
        title: 'New Appointment Scheduled',
        message: 'Patient: John Smith - Today at 2:30 PM',
        timestamp: new Date(),
        isRead: false,
        priority: 'high',
        sender: 'Reception',
        patientId: 'p123',
        appointmentId: 'a456'
      },
      {
        id: '2',
        type: 'urgent',
        title: 'Emergency Case Arrived',
        message: 'Patient in critical condition in ER',
        timestamp: new Date(Date.now() - 15 * 60 * 1000),
        isRead: false,
        priority: 'high',
        sender: 'ER Department'
      },
      {
        id: '3',
        type: 'message',
        title: 'New Message from Patient',
        message: 'Sarah Johnson: "I have concerns about my medication"',
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        isRead: true,
        priority: 'medium',
        patientId: 'p789'
      },
      {
        id: '4',
        type: 'reminder',
        title: 'Round Reminder',
        message: 'Time for morning rounds in Ward B',
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        isRead: true,
        priority: 'medium'
      },
      {
        id: '5',
        type: 'system',
        title: 'System Maintenance',
        message: 'EMR system will be down tonight from 2-4 AM',
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        isRead: true,
        priority: 'low'
      }
    ];

    setNotifications(mockNotifications);
    setIsLoading(false);
  }, []);

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notification =>
        notification.id === id ? { ...notification, isRead: true } : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notification => ({ ...notification, isRead: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notification => notification.id !== id));
  };

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notification.isRead;
    if (filter === 'appointment') return notification.type === 'appointment';
    if (filter === 'urgent') return notification.type === 'urgent';
    return true;
  });

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return {
    notifications: filteredNotifications,
    filter,
    setFilter,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    unreadCount,
    isLoading
  };
};

// Notification Item Component
interface NotificationItemProps {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onMarkAsRead,
  onDelete
}) => {
  const getIcon = () => {
    switch (notification.type) {
      case 'appointment':
        return <Calendar className="w-5 h-5 text-blue-500" />;
      case 'message':
        return <MessageCircle className="w-5 h-5 text-green-500" />;
      case 'urgent':
        return <AlertTriangle className="w-5 h-5 text-red-500" />;
      case 'reminder':
        return <Bell className="w-5 h-5 text-yellow-500" />;
      default:
        return <Stethoscope className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = () => {
    switch (notification.priority) {
      case 'high':
        return 'border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-yellow-500 bg-yellow-50';
      case 'low':
        return 'border-l-gray-500 bg-gray-50';
      default:
        return 'border-l-gray-500 bg-white';
    }
  };

  return (
    <div
      className={`
        p-4 border-l-4 rounded-r-lg shadow-sm hover:shadow-md transition-shadow
        ${getPriorityColor()}
        ${notification.isRead ? 'opacity-75' : 'bg-white'}
      `}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <div className="mt-1">{getIcon()}</div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <h3 className={`font-semibold text-sm ${notification.isRead ? 'text-gray-700' : 'text-gray-900'}`}>
                {notification.title}
              </h3>
              {!notification.isRead && (
                <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
              )}
            </div>
            
            <p className="text-gray-600 text-sm mb-2">{notification.message}</p>
            
            <div className="flex items-center space-x-4 text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <Clock className="w-3 h-3" />
                <span>{formatDistanceToNow(notification.timestamp, { addSuffix: true })}</span>
              </div>
              
              {notification.sender && (
                <div className="flex items-center space-x-1">
                  <User className="w-3 h-3" />
                  <span>{notification.sender}</span>
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2 ml-3">
          {!notification.isRead && (
            <button
              onClick={() => onMarkAsRead(notification.id)}
              className="text-xs text-blue-600 hover:text-blue-800 px-2 py-1 rounded hover:bg-blue-50"
            >
              Mark Read
            </button>
          )}
          <button
            onClick={() => onDelete(notification.id)}
            className="text-gray-400 hover:text-red-500 p-1 rounded-full hover:bg-red-50"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

// Filter Tabs Component
interface FilterTabsProps {
  currentFilter: NotificationFilter;
  onFilterChange: (filter: NotificationFilter) => void;
  unreadCount: number;
}

const FilterTabs: React.FC<FilterTabsProps> = ({
  currentFilter,
  onFilterChange,
  unreadCount
}) => {
  const filters: { key: NotificationFilter; label: string; icon: React.ReactNode }[] = [
    { key: 'all', label: 'All Notifications', icon: <Bell className="w-4 h-4" /> },
    { key: 'unread', label: 'Unread', icon: <Mail className="w-4 h-4" /> },
    { key: 'appointment', label: 'Appointments', icon: <Calendar className="w-4 h-4" /> },
    { key: 'urgent', label: 'Urgent', icon: <AlertTriangle className="w-4 h-4" /> }
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm border p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center space-x-2">
          <Filter className="w-5 h-5" />
          <span>Filter Notifications</span>
        </h2>
        {unreadCount > 0 && (
          <span className="bg-red-500 text-white text-sm px-2 py-1 rounded-full">
            {unreadCount} unread
          </span>
        )}
      </div>
      
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
        {filters.map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => onFilterChange(key)}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors
              ${currentFilter === key 
                ? 'bg-white text-blue-600 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
              }
            `}
          >
            {icon}
            <span>{label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

// Main Doctor Notifications Page
const DoctorNotifications: React.FC = () => {
  const {
    notifications,
    filter,
    setFilter,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    unreadCount,
    isLoading
  } = useNotifications();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader className="w-8 h-8 animate-spin text-blue-500 mx-auto mb-4" />
          <p className="text-gray-600">Loading notifications...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Bell className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Notifications</h1>
                <p className="text-gray-600">Manage your medical alerts and updates</p>
              </div>
            </div>
            
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Mark All as Read</span>
              </button>
            )}
          </div>
        </div>

        {/* Filter Tabs */}
        <FilterTabs
          currentFilter={filter}
          onFilterChange={setFilter}
          unreadCount={unreadCount}
        />

        {/* Notifications List */}
        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-12">
              <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications</h3>
              <p className="text-gray-600">
                {filter === 'all' 
                  ? "You're all caught up! No notifications to display."
                  : `No ${filter} notifications found.`
                }
              </p>
            </div>
          ) : (
            notifications.map(notification => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={markAsRead}
                onDelete={deleteNotification}
              />
            ))
          )}
        </div>

        {/* Stats Footer */}
        <div className="mt-8 text-center text-sm text-gray-500">
          Showing {notifications.length} notification{notifications.length !== 1 ? 's' : ''}
          {unreadCount > 0 && ` • ${unreadCount} unread`}
        </div>
      </div>
    </div>
  );
};

export default DoctorNotifications;