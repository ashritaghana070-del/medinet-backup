// PatientQueueMonitoring.tsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Reusing the same types from the doctor system
interface Patient {
  id: string;
  name: string;
  contact: string;
  tokenNumber: number;
  status: 'waiting' | 'in-consultation' | 'completed';
  bookedAt: Date;
  consultationStartTime?: Date;
  consultationEndTime?: Date;
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  consultationTime: number;
  currentToken: number;
  nextAvailableToken: number;
  isAvailable: boolean;
  patients: Patient[];
  currentPatientId?: string;
  breakStatus: 'active' | 'break' | 'emergency';
  breakStartTime?: Date;
  breakEndTime?: Date;
  breakReason?: string;
}

interface Department {
  id: string;
  name: string;
  doctors: Doctor[];
}

interface Hospital {
  id: string;
  name: string;
  departments: Department[];
}

// Mock data - same as doctor system
const MOCK_HOSPITAL: Hospital = {
  id: '1',
  name: 'City General Hospital',
  departments: [
    {
      id: 'dept-1',
      name: 'Cardiology',
      doctors: [
        {
          id: 'doc-1',
          name: 'Dr. Sharma',
          specialization: 'Senior Cardiologist',
          consultationTime: 15,
          currentToken: 4,
          nextAvailableToken: 6,
          isAvailable: true,
          breakStatus: 'active',
          currentPatientId: 'patient-4',
          patients: [
            {
              id: 'patient-1',
              name: 'Rahul Kumar',
              contact: '+91 9876510001',
              tokenNumber: 1,
              status: 'completed',
              bookedAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
              consultationEndTime: new Date(Date.now() - 3 * 60 * 60 * 1000)
            },
            {
              id: 'patient-2',
              name: 'Priya Singh',
              contact: '+91 9876510002',
              tokenNumber: 2,
              status: 'completed',
              bookedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
              consultationEndTime: new Date(Date.now() - 2 * 60 * 60 * 1000)
            },
            {
              id: 'patient-3',
              name: 'Amit Patel',
              contact: '+91 9876510003',
              tokenNumber: 3,
              status: 'completed',
              bookedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
              consultationEndTime: new Date(Date.now() - 60 * 60 * 1000)
            },
            {
              id: 'patient-4',
              name: 'Sneha Reddy',
              contact: '+91 9876510004',
              tokenNumber: 4,
              status: 'in-consultation',
              bookedAt: new Date(Date.now() - 60 * 60 * 1000),
              consultationStartTime: new Date(Date.now() - 10 * 60 * 1000)
            },
            {
              id: 'patient-5',
              name: 'Vikram Joshi',
              contact: '+91 9876510005',
              tokenNumber: 5,
              status: 'waiting',
              bookedAt: new Date(Date.now() - 45 * 60 * 1000)
            }
          ]
        },
        {
          id: 'doc-2',
          name: 'Dr. Mehta',
          specialization: 'Cardiac Surgeon',
          consultationTime: 20,
          currentToken: 2,
          nextAvailableToken: 4,
          isAvailable: true,
          breakStatus: 'active',
          patients: [
            {
              id: 'patient-6',
              name: 'Anjali Desai',
              contact: '+91 9876510006',
              tokenNumber: 1,
              status: 'completed',
              bookedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
              consultationEndTime: new Date(Date.now() - 60 * 60 * 1000)
            },
            {
              id: 'patient-7',
              name: 'Rajesh Nair',
              contact: '+91 9876510007',
              tokenNumber: 2,
              status: 'in-consultation',
              bookedAt: new Date(Date.now() - 30 * 60 * 1000),
              consultationStartTime: new Date(Date.now() - 5 * 60 * 1000)
            },
            {
              id: 'patient-8',
              name: 'Pooja Menon',
              contact: '+91 9876510008',
              tokenNumber: 3,
              status: 'waiting',
              bookedAt: new Date(Date.now() - 15 * 60 * 1000)
            }
          ]
        }
      ]
    },
    {
      id: 'dept-2',
      name: 'Neurology',
      doctors: [
        {
          id: 'doc-3',
          name: 'Dr. Gupta',
          specialization: 'Neurologist',
          consultationTime: 25,
          currentToken: 3,
          nextAvailableToken: 5,
          isAvailable: true,
          breakStatus: 'active',
          currentPatientId: 'patient-10',
          patients: [
            {
              id: 'patient-9',
              name: 'Sanjay Verma',
              contact: '+91 9876510009',
              tokenNumber: 1,
              status: 'completed',
              bookedAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
              consultationEndTime: new Date(Date.now() - 2 * 60 * 60 * 1000)
            },
            {
              id: 'patient-10',
              name: 'Meera Iyer',
              contact: '+91 9876510010',
              tokenNumber: 2,
              status: 'in-consultation',
              bookedAt: new Date(Date.now() - 90 * 60 * 1000),
              consultationStartTime: new Date(Date.now() - 15 * 60 * 1000)
            },
            {
              id: 'patient-11',
              name: 'Karthik Rao',
              contact: '+91 9876510011',
              tokenNumber: 3,
              status: 'waiting',
              bookedAt: new Date(Date.now() - 60 * 60 * 1000)
            },
            {
              id: 'patient-12',
              name: 'Divya Choudhary',
              contact: '+91 9876510012',
              tokenNumber: 4,
              status: 'waiting',
              bookedAt: new Date(Date.now() - 30 * 60 * 1000)
            }
          ]
        }
      ]
    },
    {
      id: 'dept-3',
      name: 'Pediatrics',
      doctors: [
        {
          id: 'doc-4',
          name: 'Dr. Kapoor',
          specialization: 'Pediatrician',
          consultationTime: 20,
          currentToken: 1,
          nextAvailableToken: 3,
          isAvailable: false,
          breakStatus: 'break',
          breakStartTime: new Date(Date.now() - 15 * 60 * 1000),
          breakReason: 'Lunch break',
          patients: [
            {
              id: 'patient-13',
              name: 'Aarav Singh',
              contact: '+91 9876510013',
              tokenNumber: 1,
              status: 'completed',
              bookedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
              consultationEndTime: new Date(Date.now() - 90 * 60 * 1000)
            },
            {
              id: 'patient-14',
              name: 'Isha Patel',
              contact: '+91 9876510014',
              tokenNumber: 2,
              status: 'waiting',
              bookedAt: new Date(Date.now() - 45 * 60 * 1000)
            }
          ]
        }
      ]
    }
  ]
};

// Hook for live consultation timer
const useConsultationTimer = (doctor: Doctor) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (doctor.breakStatus !== 'active') {
      setIsActive(false);
      return;
    }

    const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);
    
    if (currentPatient && currentPatient.status === 'in-consultation' && currentPatient.consultationStartTime) {
      const startTime = new Date(currentPatient.consultationStartTime).getTime();
      const now = Date.now();
      const elapsed = Math.floor((now - startTime) / 1000);
      const remaining = Math.max(0, doctor.consultationTime * 60 - elapsed);
      
      setTimeLeft(remaining);
      setIsActive(true);
    } else {
      setIsActive(false);
      setTimeLeft(0);
    }
  }, [doctor]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0 && doctor.breakStatus === 'active') {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, doctor.breakStatus]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    timeLeft,
    isActive,
    formattedTime: formatTime(timeLeft)
  };
};

// Hook for break timer
const useBreakTimer = (breakStartTime?: Date) => {
  const [breakElapsed, setBreakElapsed] = useState<number>(0);

  useEffect(() => {
    if (!breakStartTime) {
      setBreakElapsed(0);
      return;
    }

    const interval = setInterval(() => {
      const start = new Date(breakStartTime).getTime();
      const now = Date.now();
      const elapsed = Math.floor((now - start) / 1000);
      setBreakElapsed(elapsed);
    }, 1000);

    return () => clearInterval(interval);
  }, [breakStartTime]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    breakElapsed,
    formattedBreakTime: formatTime(breakElapsed)
  };
};

// Token Entry Modal
const TokenEntryModal: React.FC<{
  onTokenSubmit: (tokenNumber: number, departmentId: string, doctorId: string) => void;
  onCancel: () => void;
  hospital: Hospital;
}> = ({ onTokenSubmit, onCancel, hospital }) => {
  const [tokenNumber, setTokenNumber] = useState<string>('');
  const [selectedDepartment, setSelectedDepartment] = useState<string>('');
  const [selectedDoctor, setSelectedDoctor] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const tokenNum = parseInt(tokenNumber);
    if (tokenNum && selectedDepartment && selectedDoctor) {
      onTokenSubmit(tokenNum, selectedDepartment, selectedDoctor);
    }
  };

  const selectedDept = hospital.departments.find(dept => dept.id === selectedDepartment);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md">
        <div className="flex justify-between items-center p-6 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-800">Enter Your Token Details</h3>
          <button 
            onClick={onCancel}
            className="w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <span className="text-gray-500 text-lg">×</span>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Token Number
              </label>
              <input
                type="number"
                value={tokenNumber}
                onChange={(e) => setTokenNumber(e.target.value)}
                placeholder="Enter your token number"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-lg font-medium"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Department
              </label>
              <select
                value={selectedDepartment}
                onChange={(e) => {
                  setSelectedDepartment(e.target.value);
                  setSelectedDoctor('');
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              >
                <option value="">Select Department</option>
                {hospital.departments.map(dept => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Doctor
              </label>
              <select
                value={selectedDoctor}
                onChange={(e) => setSelectedDoctor(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
                disabled={!selectedDepartment}
              >
                <option value="">Select Doctor</option>
                {selectedDept?.doctors.map(doctor => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} - {doctor.specialization}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex space-x-3 mt-6">
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 px-4 py-3 bg-gray-500 text-white rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              Track My Token
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Status Alert Component
const StatusAlert: React.FC<{
  doctor: Doctor;
  patientToken: number;
}> = ({ doctor, patientToken }) => {
  const { formattedBreakTime } = useBreakTimer(doctor.breakStartTime);
  
  if (doctor.breakStatus === 'active') {
    return null;
  }

  const getAlertConfig = () => {
    switch (doctor.breakStatus) {
      case 'break':
        return {
          bgColor: 'bg-amber-50 border-amber-200',
          textColor: 'text-amber-800',
          icon: '☕',
          title: 'Doctor On Break',
          message: `Queue is paused. Doctor will resume shortly.`
        };
      case 'emergency':
        return {
          bgColor: 'bg-red-50 border-red-200',
          textColor: 'text-red-800',
          icon: '⚠️',
          title: 'Emergency Situation',
          message: `Queue delayed due to emergency. Please wait for updates.`
        };
      default:
        return null;
    }
  };

  const config = getAlertConfig();
  if (!config) return null;

  return (
    <div className={`border-l-4 ${config.bgColor} ${config.textColor} p-4 mb-6 rounded-r-lg`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <span className="text-lg">{config.icon}</span>
        </div>
        <div className="ml-3">
          <h3 className={`text-sm font-semibold ${config.textColor}`}>
            {config.title}
          </h3>
          <div className={`mt-1 text-sm ${config.textColor}`}>
            <p>{config.message}</p>
            {doctor.breakReason && (
              <p className="mt-1 font-medium">Reason: {doctor.breakReason}</p>
            )}
            <p className="mt-1">Break Duration: {formattedBreakTime}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Current Consultation Display
const CurrentConsultation: React.FC<{
  doctor: Doctor;
}> = ({ doctor }) => {
  const { formattedTime: timeLeft } = useConsultationTimer(doctor);
  const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);

  if (!currentPatient || doctor.breakStatus !== 'active') {
    return null;
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6 mb-6 shadow-lg">
      <div className="text-center">
        <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto mb-4">
          <span className="text-white text-2xl">👨‍⚕️</span>
        </div>
        <h3 className="text-xl font-semibold mb-2">Now Consulting</h3>
        <div className="text-3xl font-bold mb-2">Token #{currentPatient.tokenNumber}</div>
        <p className="text-blue-100 mb-3">with {doctor.name}</p>
        <div className="bg-white bg-opacity-20 rounded-lg px-4 py-2 inline-block">
          <span className="font-mono">{timeLeft} remaining</span>
        </div>
      </div>
    </div>
  );
};

// Patient Position and Wait Time
const PatientPosition: React.FC<{
  doctor: Doctor;
  patientToken: number;
}> = ({ doctor, patientToken }) => {
  const waitingPatients = doctor.patients.filter(p => p.status === 'waiting');
  const patientIndex = waitingPatients.findIndex(p => p.tokenNumber === patientToken);
  const position = patientIndex + 1;
  const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);

  // Fix: Define timeLeft before using it
  const { formattedTime: timeLeft } = useConsultationTimer(doctor);

  const calculateWaitTime = () => {
    if (doctor.breakStatus !== 'active') {
      return 'Waiting for doctor to resume';
    }

    if (position === 1 && !currentPatient) {
      return 'You are next in line';
    }

    if (position === 1 && currentPatient) {
      const timeLeftMinutes = Math.ceil(parseInt(timeLeft.split(':')[0]));
      return `Approx ${timeLeftMinutes} minutes`;
    }

    const patientsAhead = position - 1;
    const baseWaitTime = patientsAhead * doctor.consultationTime;
    
    return `Approx ${baseWaitTime} minutes`;
  };

  if (patientIndex === -1) {
    return (
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-center mb-6">
        <span className="text-green-500 text-4xl mb-3">✅</span>
        <h3 className="text-lg font-semibold text-gray-800 mb-2">Consultation Complete</h3>
        <p className="text-gray-600">Your consultation has been completed. Thank you!</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
      <div className="text-center mb-4">
        <div className="text-5xl font-bold text-blue-600 mb-2">{position}</div>
        <p className="text-gray-600">Patients ahead of you</p>
      </div>
      
      <div className="grid grid-cols-2 gap-4 text-center">
        <div className="bg-blue-50 rounded-lg p-3">
          <div className="text-sm text-blue-600 font-medium mb-1">Your Token</div>
          <div className="text-xl font-bold text-blue-700">#{patientToken}</div>
        </div>
        <div className="bg-green-50 rounded-lg p-3">
          <div className="text-sm text-green-600 font-medium mb-1">Est. Wait Time</div>
          <div className="text-xl font-bold text-green-700">
            {calculateWaitTime()}
          </div>
        </div>
      </div>

      {position === 1 && doctor.breakStatus === 'active' && (
        <div className="mt-4 bg-amber-50 border border-amber-200 rounded-lg p-3 text-center">
          <span className="text-amber-700 font-medium">🔔 You are next! Please be ready.</span>
        </div>
      )}
    </div>
  );
};

// Queue Progress Visualization
const QueueProgress: React.FC<{
  doctor: Doctor;
  patientToken: number;
}> = ({ doctor, patientToken }) => {
  const completedPatients = doctor.patients.filter(p => p.status === 'completed');
  const waitingPatients = doctor.patients.filter(p => p.status === 'waiting');
  const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);
  
  const patientIndex = waitingPatients.findIndex(p => p.tokenNumber === patientToken);
  const totalInQueue = completedPatients.length + waitingPatients.length + (currentPatient ? 1 : 0);
  const completedCount = completedPatients.length + (currentPatient ? 1 : 0);
  const progress = totalInQueue > 0 ? (completedCount / totalInQueue) * 100 : 0;

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Queue Progress</h3>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>Progress</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div 
            className="bg-green-500 h-3 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 text-center text-sm">
        <div>
          <div className="text-2xl font-bold text-blue-600">{completedPatients.length}</div>
          <div className="text-gray-600">Completed</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-amber-600">{currentPatient ? 1 : 0}</div>
          <div className="text-gray-600">Current</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-red-600">{waitingPatients.length}</div>
          <div className="text-gray-600">Waiting</div>
        </div>
      </div>
    </div>
  );
};

// Doctor Status Card
const DoctorStatusCard: React.FC<{
  doctor: Doctor;
}> = ({ doctor }) => {
  const { formattedBreakTime } = useBreakTimer(doctor.breakStartTime);
  const { formattedTime: consultationTimeLeft } = useConsultationTimer(doctor);

  const getStatusConfig = () => {
    switch (doctor.breakStatus) {
      case 'active':
        return {
          color: 'bg-green-100 text-green-800 border-green-300',
          icon: '🟢',
          status: 'Active',
          description: 'Consultations in progress'
        };
      case 'break':
        return {
          color: 'bg-amber-100 text-amber-800 border-amber-300',
          icon: '☕',
          status: 'On Break',
          description: `Break time: ${formattedBreakTime}`
        };
      case 'emergency':
        return {
          color: 'bg-red-100 text-red-800 border-red-300',
          icon: '⚠️',
          status: 'Emergency',
          description: `Emergency: ${formattedBreakTime}`
        };
      default:
        return {
          color: 'bg-gray-100 text-gray-800 border-gray-300',
          icon: '❓',
          status: 'Unknown',
          description: 'Status unavailable'
        };
    }
  };

  const status = getStatusConfig();
  const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-semibold text-gray-800">{doctor.name}</h3>
          <p className="text-gray-600">{doctor.specialization}</p>
        </div>
        <div className={`px-3 py-1 rounded-full border text-sm font-medium ${status.color}`}>
          <span className="mr-1">{status.icon}</span>
          {status.status}
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Current Token:</span>
          <span className="font-semibold">
            {currentPatient ? `#${currentPatient.tokenNumber}` : 'None'}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Consultation Time:</span>
          <span className="font-semibold">{doctor.consultationTime} min</span>
        </div>
        {doctor.breakStatus === 'active' && currentPatient && (
          <div className="flex justify-between">
            <span className="text-gray-600">Time Left:</span>
            <span className="font-semibold text-green-600">{consultationTimeLeft}</span>
          </div>
        )}
        {doctor.breakStatus !== 'active' && doctor.breakReason && (
          <div className="bg-gray-50 rounded-lg p-3 mt-2">
            <div className="text-xs text-gray-600">
              <span className="mr-1">ℹ️</span>
              {doctor.breakReason}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main Patient Queue Monitoring Component
const PatientQueueMonitoring: React.FC = () => {
  const navigate = useNavigate();
  const [hospital] = useState<Hospital>(MOCK_HOSPITAL);
  const [showTokenEntry, setShowTokenEntry] = useState(true);
  const [patientToken, setPatientToken] = useState<number | null>(null);
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);

  // Simulate real-time updates
  useEffect(() => {
    if (!selectedDoctor) return;

    const interval = setInterval(() => {
      // In a real app, this would fetch updated data from the server
      console.log('Checking for queue updates...');
    }, 5000); // Check every 5 seconds

    return () => clearInterval(interval);
  }, [selectedDoctor]);

  const handleTokenSubmit = (tokenNum: number, departmentId: string, doctorId: string) => {
    const department = hospital.departments.find(dept => dept.id === departmentId);
    const doctor = department?.doctors.find(doc => doc.id === doctorId);
    
    if (department && doctor) {
      setPatientToken(tokenNum);
      setSelectedDepartment(department);
      setSelectedDoctor(doctor);
      setShowTokenEntry(false);
    }
  };

  const handleBackToHome = () => {
    navigate('/patient-dashboard');
  };

  const handleNewToken = () => {
    setShowTokenEntry(true);
    setPatientToken(null);
    setSelectedDepartment(null);
    setSelectedDoctor(null);
  };

  if (showTokenEntry) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <button
              onClick={handleBackToHome}
              className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-800 mb-8 px-4 py-2 rounded-lg border border-gray-300 hover:bg-white transition-colors"
            >
              <span>←</span>
              <span>Back to Home</span>
            </button>
            
            <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-white text-3xl">🏥</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-800 mb-4">
              Queue Monitoring
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Enter your token details to track your position in the queue and get real-time updates
            </p>
          </div>

          {/* Hospital Info */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="text-center">
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                {hospital.name}
              </h2>
              <p className="text-gray-600 mb-6">
                Real-time queue monitoring system
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600">🏢</span>
                  </div>
                  <div className="text-lg font-semibold text-gray-800">
                    {hospital.departments.length}
                  </div>
                  <div className="text-sm text-gray-600">Departments</div>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-green-600">👨‍⚕️</span>
                  </div>
                  <div className="text-lg font-semibold text-gray-800">
                    {hospital.departments.reduce((acc, dept) => acc + dept.doctors.length, 0)}
                  </div>
                  <div className="text-sm text-gray-600">Doctors</div>
                </div>
                
                <div className="text-center">
                  <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-amber-600">👥</span>
                  </div>
                  <div className="text-lg font-semibold text-gray-800">
                    {hospital.departments.reduce((acc, dept) => 
                      acc + dept.doctors.reduce((docAcc, doc) => docAcc + doc.patients.length, 0), 0
                    )}
                  </div>
                  <div className="text-sm text-gray-600">Patients Today</div>
                </div>
              </div>
            </div>
          </div>

          {/* Token Entry CTA */}
          <div className="text-center">
            <button
              onClick={() => setShowTokenEntry(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-xl text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
            >
              <span className="mr-3">🎫</span>
              Enter Token Details
            </button>
          </div>
        </div>

        <TokenEntryModal
          onTokenSubmit={handleTokenSubmit}
          onCancel={() => setShowTokenEntry(false)}
          hospital={hospital}
        />
      </div>
    );
  }

  if (!selectedDoctor || patientToken === null) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <button
              onClick={handleNewToken}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <span>←</span>
              <span>New Token</span>
            </button>
            
            <div className="text-center">
              <h1 className="text-xl font-semibold text-gray-800">
                Queue Monitoring
              </h1>
              <p className="text-gray-600 text-sm">
                {selectedDepartment?.name} - {selectedDoctor.name}
              </p>
            </div>
            
            <button
              onClick={handleBackToHome}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
            >
              <span>🏠</span>
              <span>Home</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* Status Alert */}
        <StatusAlert doctor={selectedDoctor} patientToken={patientToken} />

        {/* Current Consultation */}
        <CurrentConsultation doctor={selectedDoctor} />

        {/* Patient Position */}
        <PatientPosition doctor={selectedDoctor} patientToken={patientToken} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Queue Progress */}
          <div className="lg:col-span-2">
            <QueueProgress doctor={selectedDoctor} patientToken={patientToken} />
          </div>

          {/* Right Column - Doctor Status */}
          <div>
            <DoctorStatusCard doctor={selectedDoctor} />
          </div>
        </div>

        {/* Live Updates Notice */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-6 text-center">
          <div className="flex items-center justify-center space-x-2 text-blue-700">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium">Live Updates Active</span>
          </div>
          <p className="text-blue-600 text-xs mt-1">
            This page updates automatically every 5 seconds
          </p>
        </div>
      </main>
    </div>
  );
};

export default PatientQueueMonitoring;