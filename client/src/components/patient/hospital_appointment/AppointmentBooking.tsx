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
  QrCode
} from "lucide-react";

// Mock doctors data - In real app, this would come from backend
const mockDoctors = [
  {
    id: 1,
    name: "Dr. Rajesh Kumar",
    specialty: "Cardiology",
    department: "Cardiology",
    experience: "15 years",
    rating: 4.8,
    image: "/api/placeholder/100/100",
    availability: ["09:00 AM", "10:00 AM", "11:00 AM", "02:00 PM", "03:00 PM"],
    consultationTypes: ["in-person", "video", "audio"],
    fees: {
      "in-person": 500,
      "video": 400,
      "audio": 300
    }
  },
  {
    id: 2,
    name: "Dr. Priya Sharma",
    specialty: "Neurology",
    department: "Neurology", 
    experience: "12 years",
    rating: 4.9,
    image: "/api/placeholder/100/100",
    availability: ["10:00 AM", "11:00 AM", "04:00 PM", "05:00 PM"],
    consultationTypes: ["in-person", "video"],
    fees: {
      "in-person": 600,
      "video": 450
    }
  },
  {
    id: 3,
    name: "Dr. Amit Patel",
    specialty: "Orthopedics",
    department: "Orthopedics",
    experience: "10 years",
    rating: 4.7,
    image: "/api/placeholder/100/100",
    availability: ["09:00 AM", "12:00 PM", "03:00 PM", "04:00 PM"],
    consultationTypes: ["in-person"],
    fees: {
      "in-person": 400
    }
  }
];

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

  // Form state
  const [formData, setFormData] = useState({
    patientName: "",
    patientPhone: "",
    patientEmail: "",
    appointmentDate: "",
    appointmentTime: "",
    department: "",
    doctor: "",
    consultationType: "",
    symptoms: "",
    paymentMethod: "",
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: "",
    upiId: ""
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [availableDoctors, setAvailableDoctors] = useState([]);
  const [availableTimeSlots, setAvailableTimeSlots] = useState([]);
  const [availableConsultationTypes, setAvailableConsultationTypes] = useState([]);

  // Test backend connection function
  const testBackendConnection = async () => {
    try {
      const testData = {
        patientName: "Test Patient",
        patientPhone: "1234567890",
        test: true
      };

      console.log('🧪 Sending test data to backend...');
      
      const response = await fetch('http://localhost:4000/api/appointments/debug-test', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(testData)
      });

      const result = await response.json();
      console.log('✅ Backend response:', result);
      alert('Backend connection successful! Check console.');
      
    } catch (error) {
      console.error('❌ Backend connection failed:', error);
      alert('Backend connection failed! Check if backend is running on port 4000.');
    }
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

  // Filter doctors based on selected department
  useEffect(() => {
    if (formData.department) {
      const filteredDoctors = mockDoctors.filter(
        doctor => doctor.department === formData.department
      );
      setAvailableDoctors(filteredDoctors);
    } else {
      setAvailableDoctors([]);
    }
  }, [formData.department]);

  // Update time slots and consultation types when doctor is selected
  useEffect(() => {
    if (formData.doctor) {
      const selectedDoctor = mockDoctors.find(doc => doc.id === parseInt(formData.doctor));
      setAvailableTimeSlots(selectedDoctor?.availability || []);
      setAvailableConsultationTypes(selectedDoctor?.consultationTypes || []);
    } else {
      setAvailableTimeSlots([]);
      setAvailableConsultationTypes([]);
    }
  }, [formData.doctor]);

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
        doctor: "",
        consultationType: "",
        appointmentTime: ""
      }));
    }

    // Reset consultation type and time when doctor changes
    if (name === "doctor") {
      setFormData(prev => ({
        ...prev,
        doctor: value,
        consultationType: "",
        appointmentTime: ""
      }));
    }

    // Reset payment details when payment method changes
    if (name === "paymentMethod") {
      setFormData(prev => ({
        ...prev,
        paymentMethod: value,
        cardNumber: "",
        cardHolder: "",
        expiryDate: "",
        cvv: "",
        upiId: ""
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
    
    try {
      const selectedDoctor = mockDoctors.find(doc => doc.id === parseInt(formData.doctor));
      const consultationFee = selectedDoctor?.fees?.[formData.consultationType] || 0;
      
      const appointmentData = {
        patientName: formData.patientName,
        patientEmail: formData.patientEmail,
        patientPhone: formData.patientPhone,
        doctorName: selectedDoctor?.name || "Unknown Doctor",
        hospitalName: hospital.name,
        department: formData.department,
        appointmentDate: formData.appointmentDate,
        appointmentTime: formData.appointmentTime,
        consultationType: formData.consultationType,
        symptoms: formData.symptoms,
        consultationFee: consultationFee,
        paymentMethod: formData.paymentMethod,
        // Include payment details based on selected method
        ...(formData.paymentMethod === 'card' && {
          cardLastFour: formData.cardNumber.slice(-4),
          cardHolder: formData.cardHolder
        }),
        ...(formData.paymentMethod === 'upi' && {
          upiId: formData.upiId
        })
      };

      console.log('📤 Sending appointment data:', appointmentData);

      const response = await fetch('http://localhost:4000/api/appointments/simple-booking', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(appointmentData)
      });

      const result = await response.json();
      
      if (response.ok) {
        console.log('✅ SUCCESS: Appointment booked!', result);
        alert(`🎉 Appointment booked successfully! Your ID: ${result.appointmentId}`);
        
        navigate("/appointment-confirmation", { 
          state: { 
            hospital, 
            doctor: selectedDoctor,
            appointmentData: result.data,
            appointmentId: result.appointmentId
          } 
        });
      } else {
        console.error('❌ Booking error:', result);
        alert(`Failed: ${result.error || result.message || 'Unknown error'}`);
      }

    } catch (error) {
      console.error('❌ Network error:', error);
      alert('Network error: ' + error.message);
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

  const getSelectedDoctor = () => {
    return mockDoctors.find(doc => doc.id === parseInt(formData.doctor));
  };

  const getConsultationFee = () => {
    const doctor = getSelectedDoctor();
    return doctor?.fees?.[formData.consultationType] || 0;
  };

  const validatePaymentDetails = () => {
    if (!formData.paymentMethod) {
      alert("Please select a payment method");
      return false;
    }

    if (formData.paymentMethod === 'card') {
      if (!formData.cardNumber || !formData.cardHolder || !formData.expiryDate || !formData.cvv) {
        alert("Please fill all card details");
        return false;
      }
      if (formData.cardNumber.replace(/\s/g, '').length !== 16) {
        alert("Please enter a valid 16-digit card number");
        return false;
      }
      if (formData.cvv.length !== 3) {
        alert("Please enter a valid 3-digit CVV");
        return false;
      }
    }

    if (formData.paymentMethod === 'upi') {
      if (!formData.upiId || !formData.upiId.includes('@')) {
        alert("Please enter a valid UPI ID");
        return false;
      }
    }

    return true;
  };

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
            {/* Step 1: Patient Information */}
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
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                      <input
                        type="email"
                        name="patientEmail"
                        value={formData.patientEmail}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Enter your email"
                      />
                    </div>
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
                      {hospital.departments?.map((dept, index) => (
                        <option key={index} value={dept}>{dept}</option>
                      ))}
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

            {/* Step 2: Select Doctor */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Select Doctor</h2>
                <p className="text-gray-600 mb-6">
                  Choose a doctor from the {formData.department} department
                </p>
                
                {availableDoctors.length === 0 ? (
                  <div className="text-center py-8">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Please select a department first to see available doctors.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-4">
                    {availableDoctors.map((doctor) => (
                      <div
                        key={doctor.id}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all ${
                          formData.doctor === doctor.id.toString()
                            ? "border-blue-500 bg-blue-50"
                            : "border-gray-200 hover:border-blue-300"
                        }`}
                        onClick={() => handleInputChange({
                          target: { name: "doctor", value: doctor.id.toString() }
                        })}
                      >
                        <div className="flex items-center gap-4">
                          <img
                            src={doctor.image}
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
                            <p className="text-blue-600 font-medium">{doctor.specialty}</p>
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Award className="h-4 w-4" />
                                <span>{doctor.experience}</span>
                              </div>
                              <div className="flex flex-wrap gap-1">
                                {doctor.consultationTypes.map((type, index) => {
                                  const typeInfo = consultationTypeDetails[type];
                                  const Icon = typeInfo?.icon;
                                  return (
                                    <span key={index} className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
                                      typeInfo?.color === 'blue' ? 'bg-blue-100 text-blue-800' :
                                      typeInfo?.color === 'green' ? 'bg-green-100 text-green-800' :
                                      'bg-purple-100 text-purple-800'
                                    }`}>
                                      {Icon && <Icon className="h-3 w-3" />}
                                      {typeInfo?.label}
                                    </span>
                                  );
                                })}
                              </div>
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
                
                {formData.doctor && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center gap-3">
                      <img
                        src={getSelectedDoctor()?.image}
                        alt={getSelectedDoctor()?.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-blue-900">{getSelectedDoctor()?.name}</h3>
                        <p className="text-blue-700 text-sm">{getSelectedDoctor()?.specialty}</p>
                      </div>
                    </div>
                  </div>
                )}

                {availableConsultationTypes.length === 0 ? (
                  <div className="text-center py-8">
                    <Video className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">Please select a doctor first to see available consultation types.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {availableConsultationTypes.map((type) => {
                      const typeInfo = consultationTypeDetails[type];
                      const Icon = typeInfo?.icon;
                      const fee = getSelectedDoctor()?.fees?.[type] || 0;
                      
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
                              typeInfo?.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                              typeInfo?.color === 'green' ? 'bg-green-100 text-green-600' :
                              'bg-purple-100 text-purple-600'
                            }`}>
                              {Icon && <Icon className="h-5 w-5" />}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-900">{typeInfo?.label}</h3>
                              <p className="text-gray-600 text-sm mt-1">{typeInfo?.description}</p>
                              <div className="flex items-center justify-between mt-3">
                                <span className="text-lg font-bold text-gray-900">₹{fee}</span>
                                {formData.consultationType === type && (
                                  <CheckCircle className="h-5 w-5 text-green-500" />
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Step 4: Appointment Time */}
            {currentStep === 4 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Select Appointment Time</h2>
                
                {formData.doctor && formData.consultationType && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <img
                          src={getSelectedDoctor()?.image}
                          alt={getSelectedDoctor()?.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        <div>
                          <h3 className="font-semibold text-blue-900">{getSelectedDoctor()?.name}</h3>
                          <p className="text-blue-700 text-sm">{getSelectedDoctor()?.specialty}</p>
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
                        disabled={!formData.doctor || !formData.consultationType}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                      >
                        <option value="">Select Time Slot</option>
                        {availableTimeSlots.map((time, index) => (
                          <option key={index} value={time}>{time}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {(!formData.doctor || !formData.consultationType) && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-700 text-sm">
                      {!formData.doctor ? "Please select a doctor first." : "Please select a consultation type first."}
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 5: Payment Method */}
            {currentStep === 5 && (
              <div className="space-y-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Select Payment Method</h2>
                
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-blue-900">Appointment Summary</h3>
                      <p className="text-blue-700 text-sm">
                        {getSelectedDoctor()?.name} - {consultationTypeDetails[formData.consultationType]?.label}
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

                {/* Card Payment Details */}
                {formData.paymentMethod === 'card' && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Card Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Number *
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleInputChange}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Holder Name *
                        </label>
                        <input
                          type="text"
                          name="cardHolder"
                          value={formData.cardHolder}
                          onChange={handleInputChange}
                          placeholder="John Doe"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Expiry Date *
                        </label>
                        <input
                          type="month"
                          name="expiryDate"
                          value={formData.expiryDate}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          CVV *
                        </label>
                        <input
                          type="text"
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleInputChange}
                          placeholder="123"
                          maxLength={3}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI Payment Details */}
                {formData.paymentMethod === 'upi' && (
                  <div className="bg-gray-50 border border-gray-200 rounded-lg p-6 mt-6">
                    <h3 className="font-semibold text-gray-900 mb-4">UPI Details</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        UPI ID *
                      </label>
                      <input
                        type="text"
                        name="upiId"
                        value={formData.upiId}
                        onChange={handleInputChange}
                        placeholder="yourname@upi"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                      <p className="text-sm text-gray-500 mt-2">
                        Enter your UPI ID (e.g., yourname@oksbi, yourname@paytm)
                      </p>
                    </div>
                  </div>
                )}

                {!formData.paymentMethod && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-yellow-700 text-sm">
                      Please select a payment method to continue
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Step 6: Confirmation */}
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
                      <span className="text-gray-600">Department:</span>
                      <p className="font-medium">{formData.department}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Doctor:</span>
                      <p className="font-medium">{getSelectedDoctor()?.name}</p>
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
                    {formData.paymentMethod === 'card' && (
                      <div>
                        <span className="text-gray-600">Card Ending:</span>
                        <p className="font-medium">**** {formData.cardNumber.slice(-4)}</p>
                      </div>
                    )}
                    {formData.paymentMethod === 'upi' && (
                      <div>
                        <span className="text-gray-600">UPI ID:</span>
                        <p className="font-medium">{formData.upiId}</p>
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
                    // Validate current step before proceeding
                    if (currentStep === 1 && (!formData.patientName || !formData.patientPhone || !formData.department)) {
                      alert("Please fill all required fields");
                      return;
                    }
                    if (currentStep === 2 && !formData.doctor) {
                      alert("Please select a doctor");
                      return;
                    }
                    if (currentStep === 3 && !formData.consultationType) {
                      alert("Please select a consultation type");
                      return;
                    }
                    if (currentStep === 4 && (!formData.appointmentDate || !formData.appointmentTime)) {
                      alert("Please select date and time");
                      return;
                    }
                    if (currentStep === 5 && !validatePaymentDetails()) {
                      return;
                    }
                    setCurrentStep(currentStep + 1);
                  }}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
                >
                  Next Step
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
                >
                  <CheckCircle className="h-4 w-4" />
                  Confirm Appointment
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