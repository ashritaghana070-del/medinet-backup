// components/patient/appointment/AppointmentBooking.tsx
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Stethoscope,
  MapPin,
  Building,
  CheckCircle,
  ChevronRight,
  Star,
  Award,
  Users,
  Video,
  Monitor,
  Home,
  CreditCard,
  Wallet,
  QrCode,
  Loader
} from "lucide-react";

// Remove mockDoctors - we'll fetch from backend
const consultationTypeDetails = {
  "in-person": {
    label: "In-Person Visit",
    description: "Visit the hospital for physical consultation",
    icon: Home,
    color: "blue"
  },
  "video": {
    label: "Video Consultation",
    description: "Video call with the doctor",
    icon: Video,
    color: "green"
  },
  "audio": {
    label: "Audio Consultation", 
    description: "Phone call with the doctor",
    icon: Monitor,
    color: "purple"
  }
};

const paymentMethods = {
  cash: {
    label: "Cash Payment",
    description: "Pay in cash at the hospital",
    icon: Wallet,
    color: "green"
  },
  card: {
    label: "Credit/Debit Card",
    description: "Pay securely with your card",
    icon: CreditCard,
    color: "blue"
  },
  upi: {
    label: "UPI Payment",
    description: "Pay using UPI apps",
    icon: QrCode,
    color: "purple"
  }
};

const AppointmentBooking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hospital = location.state?.hospital;

  // Form state - UPDATED to match backend
  const [formData, setFormData] = useState({
    patientName: "",
    patientPhone: "",
    patientEmail: "",
    patientAge: "",
    patientGender: "",
    appointmentDate: "",
    appointmentTime: "",
    department: "",
    doctorId: "", // Changed from 'doctor' to 'doctorId'
    consultationType: "",
    symptoms: "",
    paymentMethod: "cash" // Default to cash
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  // Fetch available doctors from backend
  const fetchAvailableDoctors = async (specialization = "") => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (specialization) params.append('specialization', specialization);
      
      const response = await fetch(`http://localhost:4000/api/appointments/doctors/available?${params}`);
      const result = await response.json();
      
      if (result.success) {
        setAvailableDoctors(result.data);
      } else {
        console.error('Failed to fetch doctors:', result.message);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch available time slots from backend
  const fetchAvailableSlots = async (doctorId, date) => {
    try {
      if (!doctorId || !date) return;
      
      const response = await fetch(
        `http://localhost:4000/api/appointments/slots/available?doctorId=${doctorId}&date=${date}`
      );
      const result = await response.json();
      
      if (result.success) {
        setAvailableTimeSlots(result.data.availableSlots || []);
      } else {
        console.error('Failed to fetch slots:', result.message);
        setAvailableTimeSlots([]);
      }
    } catch (error) {
      console.error('Error fetching slots:', error);
      setAvailableTimeSlots([]);
    }
  };

  // Fetch doctors when department changes
  useEffect(() => {
    if (formData.department) {
      fetchAvailableDoctors(formData.department);
    } else {
      setAvailableDoctors([]);
    }
  }, [formData.department]);

  // Fetch slots when doctor or date changes
  useEffect(() => {
    if (formData.doctorId && formData.appointmentDate) {
      fetchAvailableSlots(formData.doctorId, formData.appointmentDate);
    } else {
      setAvailableTimeSlots([]);
    }
  }, [formData.doctorId, formData.appointmentDate]);

  // Update selected doctor when doctorId changes
  useEffect(() => {
    if (formData.doctorId) {
      const doctor = availableDoctors.find(doc => doc.id === parseInt(formData.doctorId));
      setSelectedDoctor(doctor);
    } else {
      setSelectedDoctor(null);
    }
  }, [formData.doctorId, availableDoctors]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Reset dependent fields when department changes
    if (name === "department") {
      setFormData(prev => ({
        ...prev,
        department: value,
        doctorId: "",
        consultationType: "",
        appointmentTime: ""
      }));
    }

    // Reset consultation type and time when doctor changes
    if (name === "doctorId") {
      setFormData(prev => ({
        ...prev,
        doctorId: value,
        consultationType: "",
        appointmentTime: ""
      }));
    }
  };

  const handleConsultationTypeSelect = (type) => {
    setFormData(prev => ({
      ...prev,
      consultationType: type
    }));
  };

  const handlePaymentMethodSelect = (method) => {
    setFormData(prev => ({
      ...prev,
      paymentMethod: method
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Prepare data for backend - UPDATED to match backend expectations
      const appointmentData = {
        patient: {
          name: formData.patientName,
          email: formData.patientEmail,
          phone: formData.patientPhone,
          age: parseInt(formData.patientAge),
          gender: formData.patientGender
        },
        doctorId: parseInt(formData.doctorId), // Send numeric ID
        date: formData.appointmentDate,
        time: formData.appointmentTime,
        consultationType: formData.consultationType,
        symptoms: formData.symptoms,
        paymentMethod: formData.paymentMethod
      };

      console.log('📤 Sending appointment data to backend:', appointmentData);

      const response = await fetch('http://localhost:4000/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData)
      });

      const result = await response.json();
      
      if (response.ok && result.success) {
        console.log('✅ SUCCESS: Appointment booked!', result);
        
        // Navigate to confirmation page with backend data
        navigate("/appointment-confirmation", { 
          state: { 
            hospital,
            doctor: selectedDoctor,
            appointmentData: result.data,
            appointmentId: result.appointmentId || result.data?.appointmentId
          } 
        });
      } else {
        console.error('❌ Booking error:', result);
        alert(`Booking failed: ${result.message || result.error || 'Unknown error'}`);
      }

    } catch (error) {
      console.error('❌ Network error:', error);
      alert('Network error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const steps = [
    { number: 1, title: "Patient Details", active: currentStep === 1 },
    { number: 2, title: "Select Doctor", active: currentStep === 2 },
    { number: 3, title: "Consultation Type", active: currentStep === 3 },
    { number: 4, title: "Appointment Time", active: currentStep === 4 },
    { number: 5, title: "Payment Method", active: currentStep === 5 },
    { number: 6, title: "Confirmation", active: currentStep === 6 }
  ];

  const getConsultationFee = () => {
    return selectedDoctor?.consultationFee || 0;
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1:
        if (!formData.patientName || !formData.patientPhone || !formData.patientAge || !formData.patientGender) {
          alert("Please fill all required patient details");
          return false;
        }
        break;
      case 2:
        if (!formData.doctorId) {
          alert("Please select a doctor");
          return false;
        }
        break;
      case 3:
        if (!formData.consultationType) {
          alert("Please select a consultation type");
          return false;
        }
        break;
      case 4:
        if (!formData.appointmentDate || !formData.appointmentTime) {
          alert("Please select date and time");
          return false;
        }
        break;
      case 5:
        if (!formData.paymentMethod) {
          alert("Please select a payment method");
          return false;
        }
        break;
    }
    return true;
  };

  // If no hospital data, redirect back
  if (!hospital) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Hospital Selected</h1>
          <p className="text-gray-600 mb-6">Please select a hospital first to book an appointment.</p>
          <Link 
            to="/hospital-info"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Hospitals
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Hospital
            </button>
            
            <div className="flex items-center gap-2">
              <Building className="h-6 w-6 text-blue-600" />
              <span className="font-semibold text-gray-700">Book Appointment</span>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Hospital Info Card */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-200">
          <div className="flex items-start gap-4">
            <img
              src={hospital.imageUrl}
              alt={hospital.name}
              className="w-20 h-20 rounded-xl object-cover"
            />
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-2">{hospital.name}</h1>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-blue-600" />
                  <span>{hospital.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-green-600" />
                  <span>{hospital.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Stethoscope className="h-4 w-4 text-purple-600" />
                  <span>{hospital.specialty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building className="h-4 w-4 text-orange-600" />
                  <span>{hospital.type} Hospital</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center mb-8 overflow-x-auto">
          {steps.map((step, index) => (
            <React.Fragment key={step.number}>
              <div className="flex items-center flex-shrink-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-semibold text-sm ${
                  step.active 
                    ? 'bg-blue-600 border-blue-600 text-white' 
                    : 'border-gray-300 text-gray-500'
                }`}>
                  {step.active ? <CheckCircle className="h-4 w-4" /> : step.number}
                </div>
                <span className={`ml-2 font-medium whitespace-nowrap text-sm ${
                  step.active ? 'text-blue-600' : 'text-gray-500'
                }`}>
                  {step.title}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div className="w-6 h-0.5 bg-gray-300 mx-2 flex-shrink-0"></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Appointment Form */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-200">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Patient Information - UPDATED with age and gender */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Patient Information</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="text"
                        name="patientName"
                        value={formData.patientName}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your full name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="tel"
                        name="patientPhone"
                        value={formData.patientPhone}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your phone number"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="email"
                        name="patientEmail"
                        value={formData.patientEmail}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Age *
                    </label>
                    <input
                      type="number"
                      name="patientAge"
                      value={formData.patientAge}
                      onChange={handleInputChange}
                      required
                      min="1"
                      max="120"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your age"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gender *
                    </label>
                    <select
                      name="patientGender"
                      value={formData.patientGender}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Department *
                    </label>
                    <select
                      name="department"
                      value={formData.department}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="">Select Department</option>
                      <option value="Cardiology">Cardiology</option>
                      <option value="Neurology">Neurology</option>
                      <option value="Orthopedics">Orthopedics</option>
                      <option value="Gynecology">Gynecology</option>
                      <option value="Pediatrics">Pediatrics</option>
                      <option value="Dermatology">Dermatology</option>
                      <option value="Gastroenterology">Gastroenterology</option>
                      <option value="Psychiatry">Psychiatry</option>
                      <option value="General Surgery">General Surgery</option>
                      <option value="Ophthalmology">Ophthalmology</option>
                      <option value="ENT">ENT</option>
                      <option value="Dentistry">Dentistry</option>
                      <option value="Urology">Urology</option>
                      <option value="Oncology">Oncology</option>
                      <option value="Pulmonology">Pulmonology</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Symptoms / Reason for Visit
                  </label>
                  <textarea
                    name="symptoms"
                    value={formData.symptoms}
                    onChange={handleInputChange}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Describe your symptoms or reason for visit"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Select Doctor - UPDATED to use backend data */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Select Doctor</h2>
                <p className="text-gray-600 mb-6">
                  Choose a doctor from the {formData.department} department
                </p>
                
                {loading ? (
                  <div className="text-center py-8">
                    <Loader className="h-8 w-8 text-blue-600 animate-spin mx-auto mb-4" />
                    <p className="text-gray-600">Loading available doctors...</p>
                  </div>
                ) : availableDoctors.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">
                      {formData.department 
                        ? `No doctors found for ${formData.department}. Please try another department.`
                        : "Please select a department first to see available doctors."
                      }
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {availableDoctors.map((doctor) => (
                      <div
                        key={doctor.id}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                          formData.doctorId === doctor.id.toString()
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => handleInputChange({
                          target: { name: "doctorId", value: doctor.id.toString() }
                        })}
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={doctor.image || "/api/placeholder/100/100"}
                            alt={doctor.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h3 className="font-semibold text-gray-900">{doctor.name}</h3>
                              <div className="flex items-center gap-1">
                                <Star className="h-4 w-4 text-yellow-400 fill-current" />
                                <span className="text-sm font-medium">{doctor.rating}</span>
                              </div>
                            </div>
                            <p className="text-blue-600 font-medium">{doctor.specialization}</p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Award className="h-4 w-4" />
                                <span>{doctor.yearsOfExperience} years experience</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Building className="h-4 w-4" />
                                <span>{doctor.hospital}</span>
                              </div>
                            </div>
                            <div className="mt-2">
                              <span className="text-lg font-bold text-green-600">
                                ₹{doctor.consultationFee}
                              </span>
                              <span className="text-gray-500 text-sm ml-2">consultation fee</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Consultation Type */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Select Consultation Type</h2>
                
                {selectedDoctor && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={selectedDoctor.image || "/api/placeholder/100/100"}
                        alt={selectedDoctor.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-blue-900">{selectedDoctor.name}</h3>
                        <p className="text-blue-700 text-sm">{selectedDoctor.specialization}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {Object.entries(consultationTypeDetails).map(([type, details]) => {
                    const Icon = details.icon;
                    
                    return (
                      <div
                        key={type}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                          formData.consultationType === type
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => handleConsultationTypeSelect(type)}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${
                            details.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                            details.color === 'green' ? 'bg-green-100 text-green-600' :
                            'bg-purple-100 text-purple-600'
                          }`}>
                            {Icon && <Icon className="h-5 w-5" />}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{details.label}</h3>
                            <p className="text-gray-600 text-sm mt-1">{details.description}</p>
                            {formData.consultationType === type && (
                              <CheckCircle className="h-5 w-5 text-green-500 mt-2" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!selectedDoctor && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-700 text-sm">
                      Please select a doctor first to choose consultation type.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Appointment Time - UPDATED to use backend slots */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Select Appointment Time</h2>
                
                {selectedDoctor && formData.consultationType && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={selectedDoctor.image || "/api/placeholder/100/100"}
                          alt={selectedDoctor.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-semibold text-blue-900">{selectedDoctor.name}</h3>
                          <p className="text-blue-700 text-sm">{selectedDoctor.specialization}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600">Consultation Type</p>
                        <p className="font-semibold text-blue-900">
                          {consultationTypeDetails[formData.consultationType]?.label}
                        </p>
                        <p className="text-sm font-bold text-gray-900">₹{getConsultationFee()}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="date"
                        name="appointmentDate"
                        value={formData.appointmentDate}
                        onChange={handleInputChange}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Time *
                    </label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <select
                        name="appointmentTime"
                        value={formData.appointmentTime}
                        onChange={handleInputChange}
                        required
                        disabled={!availableTimeSlots.length}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                      >
                        <option value="">Select Time Slot</option>
                        {availableTimeSlots.map((time, index) => (
                          <option key={index} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                    {formData.doctorId && formData.appointmentDate && availableTimeSlots.length === 0 && (
                      <p className="text-sm text-gray-500 mt-2">
                        No available slots for this date. Please try another date.
                      </p>
                    )}
                  </div>
                </div>

                {(!formData.doctorId || !formData.consultationType) && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-700 text-sm">
                      {!formData.doctorId ? "Please select a doctor first." : "Please select a consultation type first."}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 5: Payment Method - SIMPLIFIED for backend */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Select Payment Method</h2>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-blue-900">Appointment Summary</h3>
                      <p className="text-blue-700 text-sm">
                        {selectedDoctor?.name} - {consultationTypeDetails[formData.consultationType]?.label}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Total Amount</p>
                      <p className="text-xl font-bold text-gray-900">₹{getConsultationFee()}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {Object.entries(paymentMethods).map(([method, details]) => {
                    const Icon = details.icon;
                    return (
                      <div
                        key={method}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                          formData.paymentMethod === method
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => handlePaymentMethodSelect(method)}
                      >
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${
                            details.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                            details.color === 'green' ? 'bg-green-100 text-green-600' :
                            'bg-purple-100 text-purple-600'
                          }`}>
                            {Icon && <Icon className="h-5 w-5" />}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900">{details.label}</h3>
                            <p className="text-gray-600 text-sm mt-1">{details.description}</p>
                            {formData.paymentMethod === method && (
                              <CheckCircle className="h-5 w-5 text-green-500 mt-2" />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {!formData.paymentMethod && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-700 text-sm">
                      Please select a payment method to continue
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 6: Confirmation - UPDATED to show backend-compatible data */}
            {currentStep === 6 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Confirm Appointment</h2>
                
                <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                  <h3 className="font-semibold text-gray-900">Appointment Summary</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Patient Name:</span>
                      <p className="font-medium">{formData.patientName}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Phone:</span>
                      <p className="font-medium">{formData.patientPhone}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Email:</span>
                      <p className="font-medium">{formData.patientEmail}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Age & Gender:</span>
                      <p className="font-medium">{formData.patientAge} years, {formData.patientGender}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Department:</span>
                      <p className="font-medium">{formData.department}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Doctor:</span>
                      <p className="font-medium">{selectedDoctor?.name}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Consultation Type:</span>
                      <p className="font-medium">
                        {consultationTypeDetails[formData.consultationType]?.label}
                      </p>
                    </div>
                    <div>
                      <span className="text-gray-600">Consultation Fee:</span>
                      <p className="font-medium text-green-600">₹{getConsultationFee()}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Date & Time:</span>
                      <p className="font-medium">{formData.appointmentDate} at {formData.appointmentTime}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Hospital:</span>
                      <p className="font-medium">{hospital.name}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Payment Method:</span>
                      <p className="font-medium capitalize">{formData.paymentMethod}</p>
                    </div>
                    {formData.symptoms && (
                      <div className="md:col-span-2">
                        <span className="text-gray-600">Symptoms:</span>
                        <p className="font-medium">{formData.symptoms}</p>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <div>
                      <h4 className="font-semibold text-green-900">Ready to Book</h4>
                      <p className="text-green-700 text-sm">
                        Your appointment will be confirmed once you click "Book Appointment"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  disabled={loading}
                >
                  Previous
                </button>
              ) : (
                <div></div>
              )}

              {currentStep < 6 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (validateCurrentStep()) {
                      setCurrentStep(currentStep + 1);
                    }
                  }}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-50"
                  disabled={loading}
                >
                  Next Step
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2 disabled:opacity-50"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <Loader className="h-4 w-4 animate-spin" />
                      Booking...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="h-4 w-4" />
                      Confirm Appointment
                    </>
                  )}
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AppointmentBooking;