
import { useState } from "react";
import { FaStar, FaClock, FaCreditCard, FaPaypal, FaApple, FaMoneyBillWave, FaCheck, FaMapMarkerAlt, FaArrowLeft, FaArrowRight } from "react-icons/fa";

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  rating: number;
  reviews: number;
  fee: number;
  availability: string;
}

interface PatientDetails {
  name: string;
  phone: string;
  address: string;
  notes: string;
}

const doctors: Doctor[] = [
  {
    id: "1",
    name: "John Doe",
    specialization: "Cardiologist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    rating: 4.8,
    reviews: 124,
    fee: 120,
    availability: "today",
  },
  {
    id: "2",
    name: "Jane Smith",
    specialization: "Dermatologist",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    rating: 4.6,
    reviews: 89,
    fee: 95,
    availability: "tomorrow",
  },
];

const paymentMethods = [
  { id: "card", name: "Credit/Debit Card", icon: FaCreditCard, description: "Pay securely with credit card" },
  { id: "paypal", name: "PayPal", icon: FaPaypal, description: "Pay with your PayPal account" },
  { id: "apple", name: "Apple Pay", icon: FaApple, description: "Pay with Apple Pay" },
  { id: "cash", name: "Cash on Visit", icon: FaMoneyBillWave, description: "Pay with cash when doctor arrives" },
];

const HomeVisitBooking: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [patientDetails, setPatientDetails] = useState<PatientDetails>({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const timeSlots = [
    "9:00 AM",
    "10:00 AM",
    "11:00 AM",
    "12:00 PM",
    "1:00 PM",
    "2:00 PM",
    "3:00 PM",
    "4:00 PM",
  ];

  const handleDoctorSelect = (doctor: Doctor) => {
    setSelectedDoctor(doctor);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setPatientDetails((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (step: number) => {
    if (step === 2 && !selectedDoctor) {
      alert("Please select a doctor");
      return;
    }
    if (step === 3 && (!selectedDate || !selectedTime)) {
      alert("Please select both date and time");
      return;
    }
    if (step === 4 && (!patientDetails.name || !patientDetails.phone || !patientDetails.address)) {
      alert("Please fill all required patient details");
      return;
    }
    setCurrentStep(step);
  };

  const handlePrevStep = (step: number) => {
    setCurrentStep(step);
  };

  const handleConfirmBooking = async () => {
    if (!selectedPaymentMethod) {
      alert("Please select a payment method");
      return;
    }
    if (selectedPaymentMethod === "card" && !patientDetails.name) {
      alert("Please enter cardholder name");
      return;
    }
    setIsProcessing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setIsConfirmed(true);
  };

  const handleGoToDashboard = () => {
    alert("Redirecting to dashboard...");
    // In a real app, use react-router-dom to navigate
  };

  const progressWidth = ((currentStep - 1) / 4) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] py-8 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        {/* Header */}
        <header className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white p-6 text-center">
          <h1 className="text-3xl font-bold mb-2">Home Visit Doctor Appointment</h1>
          <p className="text-blue-100">Book a doctor for a visit at your home with just a few clicks</p>
        </header>

        {/* Main Content */}
        <main className="p-6">
          {/* Progress Bar */}
          <div className="step-progress relative flex justify-between mb-8">
            <div className="step-progress-bar absolute top-1/2 left-0 transform -translate-y-1/2 h-1 bg-blue-500 z-10 transition-all duration-500" style={{ width: `${progressWidth}%` }}></div>
            <div className="absolute top-1/2 left-0 transform -translate-y-1/2 h-1 w-full bg-gray-200 z-0"></div>
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="relative z-20">
                <div
                  className={`step w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm ${
                    currentStep > step ? "bg-green-500 text-white" : currentStep === step ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {currentStep > step ? <FaCheck /> : step}
                </div>
                <span
                  className={`step-label absolute top-full left-1/2 transform -translate-x-1/2 mt-2 text-sm ${
                    currentStep === step ? "text-blue-500 font-medium" : "text-gray-500"
                  }`}
                >
                  {["Doctor", "Time", "Details", "Payment"][step - 1]}
                </span>
              </div>
            ))}
          </div>

          {/* Step 1: Doctor Selection */}
          {currentStep === 1 && !isConfirmed && (
            <div className="step-content">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Select a Doctor for Home Visit</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {doctors.map((doctor) => (
                  <div
                    key={doctor.id}
                    className={`doctor-card bg-white border rounded-xl p-6 cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${
                      selectedDoctor?.id === doctor.id ? "border-indigo-500 bg-indigo-50" : "border-gray-200"
                    }`}
                    onClick={() => handleDoctorSelect(doctor)}
                  >
                    <div className="flex items-center mb-4">
                      <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-full object-cover mr-4" />
                      <div>
                        <h3 className="font-bold text-lg">Dr. {doctor.name}</h3>
                        <p className="text-indigo-600">{doctor.specialization}</p>
                      </div>
                    </div>
                    <div className="flex items-center mb-3">
                      <FaStar className="text-yellow-500 mr-1" />
                      <span className="text-gray-700">{doctor.rating} ({doctor.reviews} reviews)</span>
                    </div>
                    <p className="text-gray-600 mb-4">
                      Experienced {doctor.specialization.toLowerCase()} with 10 years in practice. Available for home visits in the City area.
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-indigo-700">${doctor.fee}</span>
                      <span className="text-sm text-green-600 flex items-center">
                        <FaClock className="mr-1" /> Available {doctor.availability}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <button
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md flex items-center"
                  onClick={() => handleNextStep(2)}
                >
                  Next <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Date and Time Selection */}
          {currentStep === 2 && !isConfirmed && (
            <div className="step-content">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Select Date and Time</h2>
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-center">
                  <img src={selectedDoctor?.image} alt={selectedDoctor?.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                  <div>
                    <h3 className="font-bold">Dr. {selectedDoctor?.name}</h3>
                    <p className="text-gray-600">{selectedDoctor?.specialization} · ${selectedDoctor?.fee} home visit fee</p>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Select Date</label>
                  <input
                    type="date"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Select Time</label>
                  <select
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                  >
                    <option value="" disabled>Select time</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="flex justify-between mt-8">
                <button
                  className="text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors flex items-center"
                  onClick={() => handlePrevStep(1)}
                >
                  <FaArrowLeft className="mr-2" /> Back
                </button>
                <button
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md flex items-center"
                  onClick={() => handleNextStep(3)}
                >
                  Next <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Patient Details and Location */}
          {currentStep === 3 && !isConfirmed && (
            <div className="step-content">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Patient Details and Location</h2>
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img src={selectedDoctor?.image} alt={selectedDoctor?.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                    <div>
                      <h3 className="font-bold">Dr. {selectedDoctor?.name}</h3>
                      <p className="text-gray-600">{selectedDate} · {selectedTime}</p>
                    </div>
                  </div>
                  <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">Home Visit</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="John Doe"
                    value={patientDetails.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="+1 (555) 123-4567"
                    value={patientDetails.phone}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-gray-700 font-medium mb-2">Home Address</label>
                  <input
                    type="text"
                    name="address"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                    placeholder="123 Main Street, City, State"
                    value={patientDetails.address}
                    onChange={handleInputChange}
                  />
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Share Your Location</label>
                <div className="map-container h-64 bg-gray-200 rounded-lg flex items-center justify-center text-gray-600">
                  <div className="text-center">
                    <FaMapMarkerAlt className="text-4xl mb-2 text-indigo-600" />
                    <p>Click to share your location for the home visit</p>
                    <button className="mt-4 bg-indigo-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors">
                      Share Location
                    </button>
                  </div>
                </div>
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">Additional Notes</label>
                <textarea
                  name="notes"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  rows={3}
                  placeholder="Any special instructions for the doctor..."
                  value={patientDetails.notes}
                  onChange={handleInputChange}
                />
              </div>
              <div className="flex justify-between mt-8">
                <button
                  className="text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors flex items-center"
                  onClick={() => handlePrevStep(2)}
                >
                  <FaArrowLeft className="mr-2" /> Back
                </button>
                <button
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md flex items-center"
                  onClick={() => handleNextStep(4)}
                >
                  Next <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Payment */}
          {currentStep === 4 && !isConfirmed && (
            <div className="step-content">
              <h2 className="text-2xl font-semibold text-gray-800 mb-6">Payment Method</h2>
              <div className="bg-blue-50 p-4 rounded-lg mb-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <img src={selectedDoctor?.image} alt={selectedDoctor?.name} className="w-12 h-12 rounded-full object-cover mr-4" />
                    <div>
                      <h3 className="font-bold">Dr. {selectedDoctor?.name}</h3>
                      <p className="text-gray-600">{selectedDate} · {selectedTime} · Home Visit</p>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-indigo-700">${selectedDoctor?.fee}</span>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <div
                      key={method.id}
                      className={`payment-card bg-white border-2 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:scale-102 ${
                        selectedPaymentMethod === method.id ? "border-indigo-500 bg-indigo-50" : "border-gray-200"
                      }`}
                      onClick={() => setSelectedPaymentMethod(method.id)}
                    >
                      <div className="flex items-center">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${method.id === "apple" ? "bg-black" : method.id === "cash" ? "bg-green-100" : method.id === "paypal" ? "bg-blue-100" : "bg-indigo-100"}`}>
                          <Icon className={`text-xl ${method.id === "apple" ? "text-white" : method.id === "cash" ? "text-green-600" : method.id === "paypal" ? "text-blue-600" : "text-indigo-600"}`} />
                        </div>
                        <div>
                          <h3 className="font-bold">{method.name}</h3>
                          <p className="text-gray-600">{method.description}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              {selectedPaymentMethod === "card" && (
                <div className="bg-gray-50 p-6 rounded-lg mb-6">
                  <h3 className="font-bold text-gray-800 mb-4">Enter Card Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2">
                      <label className="block text-gray-700 font-medium mb-2">Card Number</label>
                      <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="1234 5678 9012 3456"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">Expiry Date</label>
                      <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="MM/YY"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 font-medium mb-2">CVV</label>
                      <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="123"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-gray-700 font-medium mb-2">Cardholder Name</label>
                      <input
                        type="text"
                        name="name"
                        className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                        placeholder="John Doe"
                        value={patientDetails.name}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                </div>
              )}
              <div className="flex justify-between mt-8">
                <button
                  className="text-indigo-600 px-6 py-3 rounded-lg font-medium hover:bg-indigo-50 transition-colors flex items-center"
                  onClick={() => handlePrevStep(3)}
                >
                  <FaArrowLeft className="mr-2" /> Back
                </button>
                <button
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md"
                  onClick={handleConfirmBooking}
                  disabled={isProcessing}
                >
                  {isProcessing ? "Processing..." : "Confirm Booking"}
                </button>
              </div>
            </div>
          )}

          {/* Confirmation Screen */}
          {isConfirmed && (
            <div className="step-content text-center py-12">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <FaCheck className="text-green-600 text-3xl" />
              </div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Appointment Confirmed!</h2>
              <p className="text-gray-600 mb-8">
                Your home visit appointment with Dr. {selectedDoctor?.name} has been confirmed for {selectedDate} at {selectedTime}.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg max-w-md mx-auto mb-8">
                <h3 className="font-bold text-gray-800 mb-4">Appointment Details</h3>
                <div className="text-left space-y-2">
                  <p>
                    <span className="font-medium">Doctor:</span> Dr. {selectedDoctor?.name}
                  </p>
                  <p>
                    <span className="font-medium">Date & Time:</span> {selectedDate} at {selectedTime}
                  </p>
                  <p>
                    <span className="font-medium">Type:</span> Home Visit
                  </p>
                  <p>
                    <span className="font-medium">Address:</span> {patientDetails.address}
                  </p>
                  <p>
                    <span className="font-medium">Fee:</span> ${selectedDoctor?.fee} (
                    {paymentMethods.find((m) => m.id === selectedPaymentMethod)?.name})
                  </p>
                </div>
              </div>
              <button
                className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition-colors shadow-md"
                onClick={handleGoToDashboard}
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default HomeVisitBooking;
