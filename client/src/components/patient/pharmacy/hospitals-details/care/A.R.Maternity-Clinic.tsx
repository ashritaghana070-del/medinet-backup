import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Phone, User, ChevronDown, X, Star, Heart, Shield, Baby, Scissors, Stethoscope } from 'lucide-react';
import { Layout } from '../../../pages/Layout';


const ARMaternityClinic = () => {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientName, setPatientName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [bookingDetails, setBookingDetails] = useState(null);

  const availableDates = [
    '2025-07-16',
    '2025-07-17',
    '2025-07-18',
    '2025-07-19',
    '2025-07-20',
  ];

  const availableTimes = [
    '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM'
  ];

  const doctors = [
    {
      id: 1,
      name: "Dr. Anjali Rana",
      specialty: "Obstetrician & Gynecologist",
      experience: "15 years",
      education: "MD in Obstetrics & Gynecology",
      image: "https://randomuser.me/api/portraits/women/65.jpg",
      bio: "Specialized in high-risk pregnancies and fertility treatments. Provides compassionate care to expecting mothers."
    },
    {
      id: 2,
      name: "Dr. Rajesh Kumar",
      specialty: "Neonatologist",
      experience: "12 years",
      education: "MD in Pediatrics, Fellowship in Neonatology",
      image: "https://randomuser.me/api/portraits/men/42.jpg",
      bio: "Expert in newborn care, especially premature babies and those with medical complications."
    }
  ];

  const services = [
    { name: "Prenatal Care", icon: <Baby className="w-5 h-5" /> },
    { name: "Delivery Services", icon: <Scissors className="w-5 h-5" /> },
    { name: "Postnatal Care", icon: <Heart className="w-5 h-5" /> },
    { name: "Fertility Consultation", icon: <Stethoscope className="w-5 h-5" /> },
    { name: "Vaccinations", icon: <Shield className="w-5 h-5" /> }
  ];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    const details = {
      patientName,
      phoneNumber,
      date: selectedDate,
      time: selectedTime,
      paymentMethod,
      doctor: "Dr. Anjali Rana",
      fee: 300,
      clinic: "A.R Maternity Clinic"
    };
    setBookingDetails(details);
    setShowConfirmation(true);
  };

  const confirmPayment = () => {
    // In a real app, you would process payment here
    setShowConfirmation(false);
    setShowBookingModal(false);
    alert(`Booking confirmed!\n\nName: ${bookingDetails.patientName}\nDate: ${bookingDetails.date}\nTime: ${bookingDetails.time}\nPayment: ${bookingDetails.paymentMethod === 'cash' ? 'Pay at clinic' : 'Paid online'}`);
    // Reset form
    setPatientName('');
    setPhoneNumber('');
    setSelectedDate('');
    setSelectedTime('');
    setPaymentMethod('cash');
  };

  return (
    <Layout>
    <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden my-8  ">
      {/* Clinic Header */}
      <div className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start mt-10">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800">A.R Maternity Clinic</h1>
            <div className="flex items-center mt-1">
              <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">Verified</span>
              <span className="ml-2 bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">Open Now</span>
            </div>
            <p className="text-gray-600 mt-2">Comprehensive maternity care for mothers and babies</p>
            
            {/* Clinic Highlights */}
            <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-2">
              {services.map((service, index) => (
                <div key={index} className="flex items-center text-sm text-gray-700">
                  {service.icon}
                  <span className="ml-2">{service.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 md:mt-0 md:text-right">
            <div className="flex items-center justify-end">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="ml-1 text-gray-800 font-medium">4.8 (128 reviews)</span>
            </div>
            <button 
              onClick={() => setShowBookingModal(true)}
              className="mt-4 bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-6 rounded-lg transition-colors"
            >
              Book Appointment
            </button>
          </div>
        </div>

        {/* Clinic Details */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">About Our Clinic</h2>
            <p className="text-gray-700 mb-4">
              A.R Maternity Clinic has been providing exceptional maternity care since 2010. 
              Our state-of-the-art facility offers comprehensive services from prenatal to postnatal care, 
              ensuring the health and wellbeing of both mother and baby.
            </p>
            <div className="space-y-3">
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-gray-700">A.R Maternity Clinic, CRP Lines, Near City Hospital, New Delhi</span>
              </div>
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-gray-700">+91 98765 43210</span>
              </div>
              <div className="flex items-center">
                <Clock className="w-5 h-5 text-gray-500 mr-2" />
                <span className="text-gray-700">Monday-Saturday: 9:00 AM - 8:00 PM</span>
              </div>
              <div className="flex items-center">
                <span className="text-gray-700 font-medium">Consultation Fee: ₹300</span>
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Our Specialists</h2>
            <div className="space-y-4">
              {doctors.map(doctor => (
                <div key={doctor.id} className="flex items-start bg-gray-50 p-4 rounded-lg">
                  <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-full object-cover mr-4" />
                  <div>
                    <h3 className="font-semibold text-gray-800">{doctor.name}</h3>
                    <p className="text-sm text-pink-600">{doctor.specialty}</p>
                    <p className="text-xs text-gray-600 mt-1">{doctor.education}</p>
                    <p className="text-xs text-gray-600">{doctor.experience} experience</p>
                    <p className="text-sm text-gray-700 mt-2">{doctor.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Book Appointment</h2>
                <button 
                  onClick={() => {
                    setShowBookingModal(false);
                    setShowConfirmation(false);
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {!showConfirmation ? (
                <>
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-800 mb-1">A.R Maternity Clinic</h3>
                    <p className="text-gray-600">Maternity Care Consultation</p>
                    <p className="text-gray-700 font-medium mt-2">Fee: ₹300</p>
                  </div>

                  <form onSubmit={handleBookingSubmit}>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Patient Name</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="text"
                            value={patientName}
                            onChange={(e) => setPatientName(e.target.value)}
                            className="pl-10 w-full rounded-lg border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                            placeholder="Enter your name"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <input
                            type="tel"
                            value={phoneNumber}
                            onChange={(e) => setPhoneNumber(e.target.value)}
                            className="pl-10 w-full rounded-lg border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                            placeholder="Enter your phone number"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Doctor</label>
                        <select
                          className="w-full rounded-lg border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                        >
                          <option value="">Dr. Anjali Rana (Obstetrician)</option>
                          <option value="" disabled>Dr. Rajesh Kumar (Neonatologist) - Only for newborns</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Date</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <select
                            value={selectedDate}
                            onChange={(e) => setSelectedDate(e.target.value)}
                            className="pl-10 w-full rounded-lg border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent appearance-none"
                            required
                          >
                            <option value="">Select a date</option>
                            {availableDates.map((date) => (
                              <option key={date} value={date}>
                                {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                              </option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Time</label>
                        <div className="relative">
                          <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                          <select
                            value={selectedTime}
                            onChange={(e) => setSelectedTime(e.target.value)}
                            className="pl-10 w-full rounded-lg border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent appearance-none"
                            required
                            disabled={!selectedDate}
                          >
                            <option value="">{selectedDate ? 'Select a time' : 'Select date first'}</option>
                            {selectedDate && availableTimes.map((time) => (
                              <option key={time} value={time}>{time}</option>
                            ))}
                          </select>
                          <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            className={`py-2 px-3 border rounded-lg ${paymentMethod === 'cash' ? 'border-pink-500 bg-pink-50' : 'border-gray-300'}`}
                            onClick={() => setPaymentMethod('cash')}
                          >
                            Pay at Clinic
                          </button>
                          <button
                            type="button"
                            className={`py-2 px-3 border rounded-lg ${paymentMethod === 'online' ? 'border-pink-500 bg-pink-50' : 'border-gray-300'}`}
                            onClick={() => setPaymentMethod('online')}
                          >
                            Pay Online
                          </button>
                        </div>
                      </div>

                      {paymentMethod === 'online' && (
                        <div className="border border-gray-200 rounded-lg p-4">
                          <h4 className="font-medium text-gray-800 mb-2">Payment Details</h4>
                          <div className="space-y-3">
                            <div>
                              <label className="block text-sm text-gray-600 mb-1">Card Number</label>
                              <input
                                type="text"
                                className="w-full rounded-lg border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                placeholder="1234 5678 9012 3456"
                              />
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">Expiry Date</label>
                                <input
                                  type="text"
                                  className="w-full rounded-lg border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                  placeholder="MM/YY"
                                />
                              </div>
                              <div>
                                <label className="block text-sm text-gray-600 mb-1">CVV</label>
                                <input
                                  type="text"
                                  className="w-full rounded-lg border border-gray-300 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
                                  placeholder="123"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="pt-4">
                        <button
                          type="submit"
                          className="w-full bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                          disabled={!selectedDate || !selectedTime}
                        >
                          Continue to Confirm
                        </button>
                      </div>
                    </div>
                  </form>
                </>
              ) : (
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                      <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="mt-3 text-lg font-medium text-gray-900">Appointment Details</h3>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Patient Name:</span>
                        <span className="font-medium">{bookingDetails.patientName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium">{new Date(bookingDetails.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time:</span>
                        <span className="font-medium">{bookingDetails.time}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Doctor:</span>
                        <span className="font-medium">{bookingDetails.doctor}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Fee:</span>
                        <span className="font-medium">₹{bookingDetails.fee}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Payment Method:</span>
                        <span className="font-medium">{bookingDetails.paymentMethod === 'cash' ? 'Pay at Clinic' : 'Online Payment'}</span>
                      </div>
                    </div>
                  </div>

                  {paymentMethod === 'online' && (
                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
                      <div className="flex">
                        <div className="flex-shrink-0">
                          <svg className="h-5 w-5 text-yellow-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm text-yellow-700">
                            You will be charged ₹300 for this appointment. Please confirm to proceed with payment.
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex space-x-3">
                    <button
                      type="button"
                      onClick={() => setShowConfirmation(false)}
                      className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={confirmPayment}
                      className="flex-1 bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      {paymentMethod === 'online' ? 'Confirm & Pay ₹300' : 'Confirm Appointment'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
    </Layout>
  );
};

export default ARMaternityClinic;