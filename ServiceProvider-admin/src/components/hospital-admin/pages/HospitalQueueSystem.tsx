// DoctorQueueManagementSystem.tsx - Complete with Department & Doctor Selection
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Types remain the same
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

// Enhanced Mock Data with Multiple Departments and Doctors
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

// Timer Hooks remain the same
const useConsultationTimer = (doctor: Doctor, onConsultationComplete: () => void) => {
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isActive, setIsActive] = useState(false);
  const [elapsedTime, setElapsedTime] = useState<number>(0);

  useEffect(() => {
    if (doctor.breakStatus !== 'active') {
      setIsActive(false);
      return;
    }

    const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);
    
    if (currentPatient && currentPatient.status === 'in-consultation' && currentPatient.consultationStartTime && doctor.isAvailable) {
      const startTime = new Date(currentPatient.consultationStartTime).getTime();
      const now = Date.now();
      const elapsed = Math.floor((now - startTime) / 1000);
      const remaining = Math.max(0, doctor.consultationTime * 60 - elapsed);
      
      setTimeLeft(remaining);
      setElapsedTime(elapsed);
      setIsActive(true);
    } else {
      setIsActive(false);
      setTimeLeft(0);
      setElapsedTime(0);
    }
  }, [doctor, doctor.currentPatientId]);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isActive && timeLeft > 0 && doctor.breakStatus === 'active') {
      interval = setInterval(() => {
        setTimeLeft(time => {
          const newTime = time - 1;
          setElapsedTime(prev => prev + 1);
          return newTime;
        });
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      setIsActive(false);
      onConsultationComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, timeLeft, onConsultationComplete, doctor.breakStatus]);

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return {
    timeLeft,
    isActive,
    elapsedTime,
    formattedTime: formatTime(timeLeft),
    formattedElapsed: formatTime(elapsedTime)
  };
};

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

// Department Selection Component with Back Button
const DepartmentSelection: React.FC<{
  hospital: Hospital;
  onDepartmentSelect: (department: Department) => void;
}> = ({ hospital, onDepartmentSelect }) => {
  const navigate = useNavigate();

  const handleBackToHome = () => {
    navigate('/service-provider-dashboard');
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Header with Back Button */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={handleBackToHome}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
        >
          <i className="fas fa-arrow-left"></i>
          <span>Back to Home</span>
        </button>
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            <i className="fas fa-hospital mr-3 text-blue-500"></i>
            {hospital.name}
          </h1>
          <p className="text-gray-600">Select a department to continue</p>
        </div>
        <div className="w-24"></div> {/* Spacer for balance */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {hospital.departments.map((department) => (
          <div
            key={department.id}
            className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
            onClick={() => onDepartmentSelect(department)}
          >
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-stethoscope text-blue-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                {department.name}
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                {department.doctors.length} doctor{department.doctors.length !== 1 ? 's' : ''} available
              </p>
              <div className="flex justify-center space-x-2 text-xs">
                <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full">
                  {department.doctors.filter(d => d.breakStatus === 'active').length} Active
                </span>
                <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded-full">
                  {department.doctors.filter(d => d.breakStatus === 'break').length} On Break
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Doctor Selection Component
const DoctorSelection: React.FC<{
  department: Department;
  onDoctorSelect: (doctor: Doctor) => void;
  onBack: () => void;
}> = ({ department, onDoctorSelect, onBack }) => {
  const getDoctorStatus = (doctor: Doctor) => {
    switch (doctor.breakStatus) {
      case 'active':
        return { color: 'bg-green-100 text-green-800', text: 'Available', icon: 'fa-play' };
      case 'break':
        return { color: 'bg-amber-100 text-amber-800', text: 'On Break', icon: 'fa-coffee' };
      case 'emergency':
        return { color: 'bg-red-100 text-red-800', text: 'Emergency', icon: 'fa-exclamation-triangle' };
      default:
        return { color: 'bg-gray-100 text-gray-800', text: 'Unknown', icon: 'fa-question' };
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50"
        >
          <i className="fas fa-arrow-left"></i>
          <span>Back to Departments</span>
        </button>
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">{department.name}</h2>
          <p className="text-gray-600">Select a doctor</p>
        </div>
        <div className="w-24"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {department.doctors.map((doctor) => {
          const status = getDoctorStatus(doctor);
          const waitingPatients = doctor.patients.filter(p => p.status === 'waiting');
          const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);

          return (
            <div
              key={doctor.id}
              className="bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
              onClick={() => onDoctorSelect(doctor)}
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800">{doctor.name}</h3>
                  <p className="text-gray-600 text-sm">{doctor.specialization}</p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                  <i className={`fas ${status.icon} mr-1`}></i>
                  {status.text}
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Consultation:</span>
                  <span className="font-medium">{doctor.consultationTime} min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Token:</span>
                  <span className="font-medium">#{doctor.currentToken}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Waiting Patients:</span>
                  <span className="font-medium">{waitingPatients.length}</span>
                </div>
                {currentPatient && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Now Consulting:</span>
                    <span className="font-medium text-blue-600">Token #{currentPatient.tokenNumber}</span>
                  </div>
                )}
              </div>

              {doctor.breakReason && (
                <div className="mt-3 p-2 bg-gray-50 rounded text-xs text-gray-600">
                  <i className="fas fa-info-circle mr-1"></i>
                  {doctor.breakReason}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Minimalistic Break Control Modal
const BreakControlModal: React.FC<{
  doctor: Doctor;
  onStartBreak: (breakType: 'break' | 'emergency', reason?: string) => void;
  onResume: () => void;
  onCancel: () => void;
}> = ({ doctor, onStartBreak, onResume, onCancel }) => {
  const [breakReason, setBreakReason] = useState('');
  const [breakType, setBreakType] = useState<'break' | 'emergency'>('break');

  const { formattedBreakTime } = useBreakTimer(doctor.breakStartTime);

  if (doctor.breakStatus !== 'active') {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
        <div className="bg-white rounded-xl shadow-lg w-full max-w-sm">
          <div className="p-6 text-center">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${
              doctor.breakStatus === 'break' ? 'bg-amber-50' : 'bg-red-50'
            }`}>
              <i className={`fas ${
                doctor.breakStatus === 'break' ? 'fa-coffee text-amber-500' : 'fa-exclamation-triangle text-red-500'
              } text-lg`}></i>
            </div>
            
            <h3 className="text-lg font-medium text-gray-800 mb-2">
              {doctor.breakStatus === 'break' ? 'On Break' : 'Emergency'}
            </h3>
            
            <div className="bg-gray-50 rounded-lg p-3 mb-4">
              <div className="text-sm font-medium text-gray-700">
                Duration: {formattedBreakTime}
              </div>
              {doctor.breakReason && (
                <div className="text-xs text-gray-600 mt-1">
                  {doctor.breakReason}
                </div>
              )}
            </div>

            <div className="flex space-x-2">
              <button 
                className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
                onClick={onCancel}
              >
                Close
              </button>
              <button 
                className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors"
                onClick={onResume}
              >
                Resume
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm">
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h3 className="text-lg font-medium text-gray-800">Pause Queue</h3>
          <button 
            className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
            onClick={onCancel}
          >
            <i className="fas fa-times text-gray-400 text-sm"></i>
          </button>
        </div>
        
        <div className="p-4">
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Type</h4>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setBreakType('break')}
                className={`p-3 border rounded-lg transition-all text-sm ${
                  breakType === 'break'
                    ? 'border-amber-400 bg-amber-50 text-amber-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <i className="fas fa-coffee text-xs mb-1 block"></i>
                <div className="font-medium">Break</div>
              </button>
              
              <button
                onClick={() => setBreakType('emergency')}
                className={`p-3 border rounded-lg transition-all text-sm ${
                  breakType === 'emergency'
                    ? 'border-red-400 bg-red-50 text-red-700'
                    : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                <i className="fas fa-exclamation-triangle text-xs mb-1 block"></i>
                <div className="font-medium">Emergency</div>
              </button>
            </div>
          </div>

          <div className="mb-3">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Reason (Optional)
            </label>
            <input
              type="text"
              value={breakReason}
              onChange={(e) => setBreakReason(e.target.value)}
              placeholder="Brief reason..."
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
            />
          </div>
        </div>
        
        <div className="flex space-x-2 p-4 border-t border-gray-100">
          <button 
            className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button 
            className={`flex-1 px-3 py-2 text-white rounded-lg text-sm font-medium hover:opacity-90 transition-opacity ${
              breakType === 'break' ? 'bg-amber-500' : 'bg-red-500'
            }`}
            onClick={() => onStartBreak(breakType, breakReason)}
          >
            Start {breakType === 'break' ? 'Break' : 'Emergency'}
          </button>
        </div>
      </div>
    </div>
  );
};

// Minimalistic Consultation Control Panel
const ConsultationControlPanel: React.FC<{
  doctor: Doctor;
  onEndConsultation: () => void;
  onCallNextPatient: () => void;
  onBreakControl: () => void;
}> = ({ doctor, onEndConsultation, onCallNextPatient, onBreakControl }) => {
  const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);
  const waitingPatients = doctor.patients.filter(p => p.status === 'waiting');
  const nextPatient = waitingPatients[0];

  const { formattedTime: timeLeft, formattedElapsed: elapsedTime, isActive } = 
    useConsultationTimer(doctor, onEndConsultation);

  const { formattedBreakTime } = useBreakTimer(doctor.breakStartTime);

  const getBreakStatusColor = () => {
    switch (doctor.breakStatus) {
      case 'break': return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'emergency': return 'bg-red-100 text-red-800 border-red-300';
      default: return 'bg-green-100 text-green-800 border-green-300';
    }
  };

  const getBreakStatusIcon = () => {
    switch (doctor.breakStatus) {
      case 'break': return 'fa-coffee';
      case 'emergency': return 'fa-exclamation-triangle';
      default: return 'fa-play';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-4">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-2">
        <h3 className="text-lg font-medium text-gray-800">Consultation Control</h3>
        <div className={`px-3 py-1 rounded-full border text-sm font-medium ${getBreakStatusColor()}`}>
          <i className={`fas ${getBreakStatusIcon()} mr-1`}></i>
          {doctor.breakStatus === 'active' ? 'Active' : 
           doctor.breakStatus === 'break' ? `Break (${formattedBreakTime})` : 
           `Emergency (${formattedBreakTime})`}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
        {/* Current Consultation */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
          <h4 className="text-sm font-medium text-amber-800 mb-1">Current</h4>
          {currentPatient ? (
            <div className="space-y-1">
              <div className="text-base font-semibold text-amber-700">
                Token #{currentPatient.tokenNumber}
              </div>
              <div className="text-amber-600 text-sm">{currentPatient.name}</div>
              <div className="text-xs text-amber-500">
                {doctor.breakStatus === 'active' ? (
                  <>{elapsedTime} / {timeLeft}</>
                ) : (
                  <span className="text-orange-600">PAUSED</span>
                )}
              </div>
            </div>
          ) : (
            <div className="text-amber-600 text-sm">No consultation</div>
          )}
        </div>

        {/* Next Patient */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <h4 className="text-sm font-medium text-blue-800 mb-1">Next</h4>
          {nextPatient ? (
            <div className="space-y-1">
              <div className="text-base font-semibold text-blue-700">
                Token #{nextPatient.tokenNumber}
              </div>
              <div className="text-blue-600 text-sm">{nextPatient.name}</div>
              <div className="text-xs text-blue-500">
                {doctor.breakStatus === 'active' ? 'Ready' : 'Paused'}
              </div>
            </div>
          ) : (
            <div className="text-blue-600 text-sm">No patients</div>
          )}
        </div>

        {/* Stats */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
          <h4 className="text-sm font-medium text-gray-800 mb-1">Queue</h4>
          <div className="space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-gray-600">Completed:</span>
              <span className="font-medium">
                {doctor.patients.filter(p => p.status === 'completed').length}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Waiting:</span>
              <span className="font-medium">{waitingPatients.length}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Control Buttons */}
      <div className="flex flex-col sm:flex-row gap-2 justify-center">
        <button
          onClick={onBreakControl}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2 ${
            doctor.breakStatus === 'active'
              ? 'bg-gray-600 hover:bg-gray-700 text-white'
              : doctor.breakStatus === 'break'
              ? 'bg-amber-500 hover:bg-amber-600 text-white'
              : 'bg-red-500 hover:bg-red-600 text-white'
          }`}
        >
          <i className={`fas ${
            doctor.breakStatus === 'active' ? 'fa-pause' :
            doctor.breakStatus === 'break' ? 'fa-coffee' : 'fa-exclamation-triangle'
          } text-xs`}></i>
          <span>
            {doctor.breakStatus === 'active' ? 'Pause' :
             doctor.breakStatus === 'break' ? 'Break' : 'Emergency'}
          </span>
        </button>

        <div className="flex flex-col sm:flex-row gap-2">
          {currentPatient && (
            <button
              onClick={onEndConsultation}
              disabled={!isActive || doctor.breakStatus !== 'active'}
              className="px-4 py-2 bg-red-500 hover:bg-red-600 disabled:bg-gray-400 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2 disabled:cursor-not-allowed"
            >
              <i className="fas fa-stop text-xs"></i>
              <span>End</span>
            </button>
          )}
          
          {waitingPatients.length > 0 && (
            <button
              onClick={onCallNextPatient}
              disabled={doctor.breakStatus !== 'active'}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2 disabled:cursor-not-allowed"
            >
              <i className="fas fa-user-plus text-xs"></i>
              <span>Next</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// Minimalistic Add Patient Modal
const AddPatientModal: React.FC<{
  doctor: Doctor;
  onAddPatient: (patientData: { name: string; contact: string }) => void;
  onCancel: () => void;
}> = ({ doctor, onAddPatient, onCancel }) => {
  const [patientName, setPatientName] = useState('');
  const [patientContact, setPatientContact] = useState('');
  const waitingPatients = doctor.patients.filter(p => p.status === 'waiting');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (patientName && patientContact && doctor.breakStatus === 'active') {
      onAddPatient({ name: patientName, contact: patientContact });
      setPatientName('');
      setPatientContact('');
      onCancel();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-sm">
        <div className="flex justify-between items-center p-4 border-b border-gray-100">
          <h3 className="text-lg font-medium text-gray-800">Add Patient</h3>
          <button 
            className="w-6 h-6 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
            onClick={onCancel}
          >
            <i className="fas fa-times text-gray-400 text-sm"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4">
          <div className="bg-blue-50 rounded-lg p-3 mb-4">
            <div className="text-sm text-blue-800 space-y-1">
              <div className="flex justify-between">
                <span>Token:</span>
                <span className="font-semibold">#{doctor.nextAvailableToken}</span>
              </div>
              <div className="flex justify-between">
                <span>Wait Time:</span>
                <span className="font-semibold">{waitingPatients.length * doctor.consultationTime} min</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Patient Name
              </label>
              <input
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Full name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Contact Number
              </label>
              <input
                type="tel"
                value={patientContact}
                onChange={(e) => setPatientContact(e.target.value)}
                placeholder="Phone number"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-1 focus:ring-blue-500 focus:border-blue-500 text-sm"
                required
              />
            </div>
          </div>

          <div className="flex space-x-2 mt-4">
            <button 
              type="button"
              className="flex-1 px-3 py-2 bg-gray-500 text-white rounded-lg text-sm font-medium hover:bg-gray-600 transition-colors"
              onClick={onCancel}
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg text-sm font-medium hover:bg-green-600 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              disabled={!patientName || !patientContact || doctor.breakStatus !== 'active'}
            >
              Add to Queue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Enhanced Doctor Queue Management Component
const DoctorQueueManagement: React.FC<{
  doctor: Doctor;
  onBack: () => void;
  onAddToQueue: (patientData: { name: string; contact: string }) => void;
  onUpdateDoctor: (updatedDoctor: Doctor) => void;
}> = ({ doctor, onBack, onAddToQueue, onUpdateDoctor }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [showBreakModal, setShowBreakModal] = useState(false);

  const currentPatient = doctor.patients.find(p => p.id === doctor.currentPatientId);
  const waitingPatients = doctor.patients.filter(p => p.status === 'waiting');
  const completedPatients = doctor.patients.filter(p => p.status === 'completed');

  // Handle break controls
  const handleStartBreak = (breakType: 'break' | 'emergency', reason?: string) => {
    const updatedDoctor: Doctor = {
      ...doctor,
      breakStatus: breakType,
      breakStartTime: new Date(),
      breakReason: reason,
      isAvailable: false
    };
    onUpdateDoctor(updatedDoctor);
    setShowBreakModal(false);
  };

  const handleResumeQueue = () => {
    const updatedDoctor: Doctor = {
      ...doctor,
      breakStatus: 'active',
      breakEndTime: new Date(),
      isAvailable: true
    };
    onUpdateDoctor(updatedDoctor);
    setShowBreakModal(false);
  };

  // Handle consultation end
  const handleEndConsultation = () => {
    if (!currentPatient) return;

    const updatedPatients = doctor.patients.map(p => {
      if (p.id === currentPatient.id) {
        const updatedPatient: Patient = {
          ...p,
          status: 'completed' as const,
          consultationEndTime: new Date()
        };
        return updatedPatient;
      }
      return p;
    });

    const updatedDoctor: Doctor = {
      ...doctor,
      patients: updatedPatients,
      currentPatientId: undefined,
      currentToken: currentPatient.tokenNumber
    };

    onUpdateDoctor(updatedDoctor);
  };

  const handleCallNextPatient = () => {
    if (waitingPatients.length === 0) return;

    const nextPatient = waitingPatients[0];
    const updatedPatients = doctor.patients.map(p => {
      if (p.id === nextPatient.id) {
        const updatedPatient: Patient = {
          ...p,
          status: 'in-consultation' as const,
          consultationStartTime: new Date()
        };
        return updatedPatient;
      }
      return p;
    });

    const updatedDoctor: Doctor = {
      ...doctor,
      patients: updatedPatients,
      currentPatientId: nextPatient.id
    };

    onUpdateDoctor(updatedDoctor);
  };

  // Handle adding to queue
  const handleAddToQueue = (patientData: { name: string; contact: string }) => {
    const newPatient: Patient = {
      id: `patient-${Date.now()}`,
      name: patientData.name,
      contact: patientData.contact,
      tokenNumber: doctor.nextAvailableToken,
      status: 'waiting' as const,
      bookedAt: new Date()
    };

    const updatedDoctor: Doctor = {
      ...doctor,
      patients: [...doctor.patients, newPatient],
      nextAvailableToken: doctor.nextAvailableToken + 1
    };

    onUpdateDoctor(updatedDoctor);
    onAddToQueue(patientData);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      {/* Minimal Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 text-sm px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors"
        >
          <i className="fas fa-arrow-left"></i>
          <span>Back to Doctors</span>
        </button>
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800">{doctor.name}</h2>
          <p className="text-gray-600 text-sm">{doctor.specialization}</p>
        </div>
        <div className="w-16 text-right">
          <div className="bg-blue-500 text-white px-2 py-1 rounded text-sm font-medium">
            #{doctor.nextAvailableToken}
          </div>
        </div>
      </div>

      {/* Control Panel */}
      <ConsultationControlPanel
        doctor={doctor}
        onEndConsultation={handleEndConsultation}
        onCallNextPatient={handleCallNextPatient}
        onBreakControl={() => setShowBreakModal(true)}
      />

      {/* Add Patient Button */}
      <div className="text-center mb-6">
        <button
          onClick={() => setShowAddForm(true)}
          disabled={doctor.breakStatus !== 'active'}
          className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors disabled:cursor-not-allowed"
        >
          <i className="fas fa-plus mr-2"></i>
          {doctor.breakStatus === 'active' 
            ? `Add Patient - Token #${doctor.nextAvailableToken}`
            : 'Queue Paused'
          }
        </button>
      </div>

      {/* Queue Visualization */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <h3 className="text-lg font-medium text-gray-800 mb-4 text-center">Queue Status</h3>
        
        {/* Break Status */}
        {doctor.breakStatus !== 'active' && (
          <div className={`mb-4 p-3 rounded-lg text-center ${
            doctor.breakStatus === 'break' ? 'bg-amber-50 border border-amber-200' : 'bg-red-50 border border-red-200'
          }`}>
            <div className={`text-sm font-medium ${
              doctor.breakStatus === 'break' ? 'text-amber-800' : 'text-red-800'
            }`}>
              <i className={`fas ${
                doctor.breakStatus === 'break' ? 'fa-coffee' : 'fa-exclamation-triangle'
              } mr-2`}></i>
              Queue Paused - {doctor.breakStatus === 'break' ? 'Doctor Break' : 'Emergency'}
            </div>
          </div>
        )}
        
        {/* Current Consultation */}
        {currentPatient && (
          <div className="mb-4">
            <h4 className="text-sm font-medium text-gray-700 mb-2 text-center">Now Consulting</h4>
            <div className={`border rounded-lg p-3 text-center ${
              doctor.breakStatus === 'active' 
                ? 'bg-amber-50 border-amber-300' 
                : 'bg-gray-50 border-gray-300'
            }`}>
              <div className="text-lg font-semibold text-amber-700">Token #{currentPatient.tokenNumber}</div>
              <div className="text-amber-600 text-sm">{currentPatient.name}</div>
            </div>
          </div>
        )}

        {/* Waiting Queue */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-sm font-medium text-gray-700">Waiting Queue</h4>
            <span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs font-medium">
              {waitingPatients.length} patients
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {waitingPatients.map((patient, index) => (
              <div
                key={patient.id}
                className={`border rounded-lg p-2 text-center ${
                  doctor.breakStatus === 'active' 
                    ? 'bg-red-50 border-red-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className={`text-sm font-semibold ${
                  doctor.breakStatus === 'active' ? 'text-red-700' : 'text-gray-600'
                }`}>
                  Token #{patient.tokenNumber}
                </div>
                <div className={`text-xs ${
                  doctor.breakStatus === 'active' ? 'text-red-600' : 'text-gray-500'
                }`}>
                  {patient.name}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Pos: {index + 1} • Wait: {(index + 1) * doctor.consultationTime}min
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-2">Completed Today</h4>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1">
            {completedPatients.slice(-6).map((patient) => (
              <div
                key={patient.id}
                className="bg-green-50 border border-green-200 rounded p-1 text-center"
              >
                <div className="text-xs font-semibold text-green-700">#{patient.tokenNumber}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modals */}
      {showAddForm && (
        <AddPatientModal
          doctor={doctor}
          onAddPatient={handleAddToQueue}
          onCancel={() => setShowAddForm(false)}
        />
      )}

      {showBreakModal && (
        <BreakControlModal
          doctor={doctor}
          onStartBreak={handleStartBreak}
          onResume={handleResumeQueue}
          onCancel={() => setShowBreakModal(false)}
        />
      )}
    </div>
  );
};

// Main App Component with Complete Navigation Flow
const DoctorQueueManagementSystem: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<'department' | 'doctor' | 'queue'>('department');
  const [selectedDepartment, setSelectedDepartment] = useState<Department | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [hospital, setHospital] = useState<Hospital>(MOCK_HOSPITAL);

  // Update hospital data
  const updateHospital = (updatedDoctor: Doctor) => {
    const updatedDepartments = hospital.departments.map(dept => ({
      ...dept,
      doctors: dept.doctors.map(doc => 
        doc.id === updatedDoctor.id ? updatedDoctor : doc
      )
    }));

    setHospital({
      ...hospital,
      departments: updatedDepartments
    });

    if (selectedDoctor?.id === updatedDoctor.id) {
      setSelectedDoctor(updatedDoctor);
    }
  };

  // Handle adding to queue
  const handleAddToQueue = (patientData: { name: string; contact: string }) => {
    console.log('Patient added:', patientData);
  };

  // Navigation handlers
  const handleDepartmentSelect = (department: Department) => {
    setSelectedDepartment(department);
    setCurrentStep('doctor');
  };

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
    setCurrentStep('queue');
  };

  const handleBackToDepartments = () => {
    setSelectedDepartment(null);
    setCurrentStep('department');
  };

  const handleBackToDoctors = () => {
    setSelectedDoctor(null);
    setCurrentStep('doctor');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-gray-800">
              <i className="fas fa-user-md mr-3 text-blue-500"></i>
              Hospital Queue Management
            </h1>
            <p className="text-gray-600 text-sm mt-1">
              {currentStep === 'department' && 'Select a department to get started'}
              {currentStep === 'doctor' && `Doctors in ${selectedDepartment?.name}`}
              {currentStep === 'queue' && `${selectedDoctor?.name} - Queue Management`}
            </p>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto py-6">
        {currentStep === 'department' && (
          <DepartmentSelection
            hospital={hospital}
            onDepartmentSelect={handleDepartmentSelect}
          />
        )}

        {currentStep === 'doctor' && selectedDepartment && (
          <DoctorSelection
            department={selectedDepartment}
            onDoctorSelect={handleDoctorSelect}
            onBack={handleBackToDepartments}
          />
        )}

        {currentStep === 'queue' && selectedDoctor && (
          <DoctorQueueManagement
            doctor={selectedDoctor}
            onBack={handleBackToDoctors}
            onAddToQueue={handleAddToQueue}
            onUpdateDoctor={updateHospital}
          />
        )}
      </main>
    </div>
  );
};

export default DoctorQueueManagementSystem;