import { useState, useEffect } from "react";
import { Button } from "../../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../../ui/card";
import { Input } from "../../../../ui/input";
import { Label } from "../../../../ui/label";
import { Textarea } from "../../../../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../ui/select";
import { Calendar } from "../../../../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../../../../ui/popover";
import { Badge } from "../../../../ui/badge";
import { Separator } from "../../../../ui/separator";
import { doctors } from "../../../../components/patient/pharmacy/specalist-department/specialties";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  Calendar as CalendarIcon, 
  Clock, 
  CreditCard, 
  User, 
  MapPin, 
  Star, 
  Shield,
  CheckCircle2,
  Video,
  Phone,
  Sparkles,
  Zap,
  HeartPulse,
  UserCircle,
  PhoneIcon,
  MapPinIcon,
  FileText,
  Mail
} from "lucide-react";
import { format, addDays, isAfter, isBefore, startOfToday } from "date-fns";
import { cn } from "../../../../lib/utils";

// Enhanced time slots with availability
const timeSlots = [
  { time: "09:00 AM", available: true },
  { time: "09:30 AM", available: true },
  { time: "10:00 AM", available: false },
  { time: "10:30 AM", available: true },
  { time: "11:00 AM", available: true },
  { time: "11:30 AM", available: true },
  { time: "02:00 PM", available: true },
  { time: "02:30 PM", available: false },
  { time: "03:00 PM", available: true },
  { time: "03:30 PM", available: true },
  { time: "04:00 PM", available: true },
  { time: "04:30 PM", available: true },
  { time: "05:00 PM", available: true }
];

interface PatientDetails {
  fullName: string;
  age: string;
  gender: string;
  mobileNumber: string;
  email: string;
  aadharNumber: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  emergencyContact: string;
}

const BookingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctors.find(d => d.id === id);
  
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [selectedTime, setSelectedTime] = useState("");
  const [appointmentType, setAppointmentType] = useState("consultation");
  const [reason, setReason] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [patientDetails, setPatientDetails] = useState<PatientDetails>({
    fullName: "",
    age: "",
    gender: "",
    mobileNumber: "",
    email: "",
    aadharNumber: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    emergencyContact: ""
  });

  // Load patient details from localStorage if available
  useEffect(() => {
    const savedPatientDetails = localStorage.getItem('patientDetails');
    if (savedPatientDetails) {
      setPatientDetails(JSON.parse(savedPatientDetails));
    }
  }, []);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-rose-100 to-pink-100 rounded-full flex items-center justify-center">
            <User className="w-10 h-10 text-rose-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Doctor Not Found</h1>
          <p className="text-gray-600">The doctor you're looking for is not available.</p>
          <Button asChild className="mt-4">
            <Link to="/specialties">Browse All Doctors</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handlePatientDetailsChange = (field: keyof PatientDetails, value: string) => {
    setPatientDetails(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validatePatientDetails = () => {
    const { fullName, age, gender, mobileNumber, email, aadharNumber, address } = patientDetails;
    
    if (!fullName.trim()) return "Full name is required";
    if (!age || parseInt(age) < 1 || parseInt(age) > 120) return "Please enter a valid age (1-120)";
    if (!gender) return "Please select gender";
    if (!mobileNumber.trim() || mobileNumber.length !== 10) return "Please enter a valid 10-digit mobile number";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address";
    if (!aadharNumber.trim() || aadharNumber.length !== 12) return "Please enter a valid 12-digit Aadhar number";
    if (!address.trim()) return "Address is required";
    
    return null;
  };

  const handleNextStep = () => {
    if (currentStep === 1) {
      if (!selectedDate || !selectedTime) {
        alert("Please select date and time");
        return;
      }
      setCurrentStep(2);
    } else if (currentStep === 2) {
      const validationError = validatePatientDetails();
      if (validationError) {
        alert(validationError);
        return;
      }
      // Save patient details to localStorage
      localStorage.setItem('patientDetails', JSON.stringify(patientDetails));
      setCurrentStep(3);
    }
  };

  const handlePreviousStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reason.trim()) {
      alert("Please provide reason for visit");
      return;
    }

    const bookingData = {
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      category: 'doctor' as const,
      date: selectedDate?.toISOString().split('T')[0] || '',
      timePeriod: selectedTime,
      type: appointmentType.includes('virtual') ? 'virtual' as const : 'in-person' as const,
      status: 'confirmed' as const,
      patient: {
        name: patientDetails.fullName,
        phone: patientDetails.mobileNumber,
        address: `${patientDetails.address}, ${patientDetails.city}, ${patientDetails.state} - ${patientDetails.pincode}`,
        notes: reason
      },
      payment: {
        method: 'Credit Card',
        amount: doctor.consultationFee,
        status: 'pending' as const
      },
      bookingMethod: 'direct-doctor' as const,
      location: {
        name: doctor.hospital,
        type: 'clinic' as const,
        address: doctor.location
      }
    };
    
    // Store booking data for payment page
    localStorage.setItem('bookingData', JSON.stringify(bookingData));
    navigate(`/payment/${doctor.id}`);
  };

  const isDateDisabled = (date: Date) => {
    return isBefore(date, startOfToday()) || date.getDay() === 0; // Disable past dates and Sundays
  };

  const steps = [
    { number: 1, title: "Select Slot", completed: currentStep > 1 },
    { number: 2, title: "Patient Details", completed: currentStep > 2 },
    { number: 3, title: "Reason & Payment", completed: false }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" asChild className="gap-2">
            <Link to={`/doctor/${doctor.id}`}>
              <ArrowLeft className="w-4 h-4" />
              Back to Profile
            </Link>
          </Button>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-4">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center gap-2">
                <div className={cn(
                  "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2",
                  step.completed 
                    ? "bg-green-500 border-green-500 text-white" 
                    : currentStep === step.number
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-white border-gray-300 text-gray-500"
                )}>
                  {step.completed ? <CheckCircle2 className="w-4 h-4" /> : step.number}
                </div>
                <span className={cn(
                  "text-sm font-medium hidden sm:block",
                  currentStep === step.number ? "text-blue-600" : "text-gray-500"
                )}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={cn(
                    "w-8 h-0.5 hidden sm:block",
                    step.completed ? "bg-green-500" : "bg-gray-300"
                  )} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Booking Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-700 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-3">
                  <CalendarIcon className="w-6 h-6" />
                  Book Appointment with Dr. {doctor.name.split(' ')[1]}
                </CardTitle>
                <CardDescription className="text-blue-100">
                  Complete your booking in 3 simple steps
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-8">
                  
                  {/* Step 1: Date & Time Selection */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">1</span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Select Date & Time</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Date Selection */}
                        <div className="space-y-3">
                          <Label className="text-sm font-medium">Select Date *</Label>
                          <Popover>
                            <PopoverTrigger asChild>
                              <Button
                                variant="outline"
                                className={cn(
                                  "w-full justify-start text-left font-normal h-12 border-2",
                                  !selectedDate ? "text-gray-500 border-gray-300" : "border-blue-500 text-gray-900"
                                )}
                              >
                                <CalendarIcon className="mr-3 h-4 w-4" />
                                {selectedDate ? format(selectedDate, "PPP") : "Choose a date"}
                              </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={selectedDate}
                                onSelect={setSelectedDate}
                                disabled={isDateDisabled}
                                className="pointer-events-auto rounded-md border"
                              />
                            </PopoverContent>
                          </Popover>
                        </div>

                        {/* Appointment Type */}
                        <div className="space-y-3">
                          <Label className="text-sm font-medium">Appointment Type</Label>
                          <Select value={appointmentType} onValueChange={setAppointmentType}>
                            <SelectTrigger className="h-12 border-2">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="consultation">General Consultation</SelectItem>
                              <SelectItem value="followup">Follow-up Visit</SelectItem>
                              <SelectItem value="checkup">Regular Checkup</SelectItem>
                              <SelectItem value="virtual">Virtual Consultation</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Time Slots */}
                      {selectedDate && (
                        <div className="space-y-3">
                          <Label className="text-sm font-medium">Available Time Slots *</Label>
                          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                            {timeSlots.map((slot) => (
                              <Button
                                key={slot.time}
                                type="button"
                                variant={selectedTime === slot.time ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedTime(slot.time)}
                                disabled={!slot.available}
                                className={cn(
                                  "h-12 text-sm font-medium",
                                  selectedTime === slot.time 
                                    ? "bg-blue-600 hover:bg-blue-700" 
                                    : !slot.available
                                    ? "text-gray-400 border-gray-200 cursor-not-allowed"
                                    : "border-gray-300 hover:border-blue-500 hover:text-blue-600"
                                )}
                              >
                                {slot.time}
                                {!slot.available && (
                                  <span className="text-xs text-gray-500 ml-1">(Full)</span>
                                )}
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex justify-end pt-4">
                        <Button 
                          type="button"
                          onClick={handleNextStep}
                          disabled={!selectedDate || !selectedTime}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Continue to Patient Details
                          <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Patient Details */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">2</span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Patient Details</h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Personal Information */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                            <UserCircle className="w-4 h-4 text-blue-600" />
                            Personal Information
                          </h4>
                          
                          <div className="space-y-3">
                            <Label htmlFor="fullName">Full Name *</Label>
                            <Input
                              id="fullName"
                              value={patientDetails.fullName}
                              onChange={(e) => handlePatientDetailsChange('fullName', e.target.value)}
                              placeholder="Enter your full name"
                              className="h-12"
                              required
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-3">
                            <div className="space-y-3">
                              <Label htmlFor="age">Age *</Label>
                              <Input
                                id="age"
                                type="number"
                                value={patientDetails.age}
                                onChange={(e) => handlePatientDetailsChange('age', e.target.value)}
                                placeholder="Age"
                                className="h-12"
                                min="1"
                                max="120"
                                required
                              />
                            </div>

                            <div className="space-y-3">
                              <Label htmlFor="gender">Gender *</Label>
                              <Select 
                                value={patientDetails.gender} 
                                onValueChange={(value) => handlePatientDetailsChange('gender', value)}
                              >
                                <SelectTrigger className="h-12">
                                  <SelectValue placeholder="Select gender" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="male">Male</SelectItem>
                                  <SelectItem value="female">Female</SelectItem>
                                  <SelectItem value="other">Other</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <Label htmlFor="mobileNumber">Mobile Number *</Label>
                            <div className="relative">
                              <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                              <Input
                                id="mobileNumber"
                                type="tel"
                                value={patientDetails.mobileNumber}
                                onChange={(e) => handlePatientDetailsChange('mobileNumber', e.target.value.replace(/\D/g, '').slice(0, 10))}
                                placeholder="10-digit mobile number"
                                className="h-12 pl-10"
                                maxLength={10}
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-3">
                            <Label htmlFor="email">Email Address *</Label>
                            <div className="relative">
                              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                              <Input
                                id="email"
                                type="email"
                                value={patientDetails.email}
                                onChange={(e) => handlePatientDetailsChange('email', e.target.value)}
                                placeholder="your.email@example.com"
                                className="h-12 pl-10"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        {/* Address & Identification */}
                        <div className="space-y-4">
                          <h4 className="font-semibold text-gray-900 flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-600" />
                            Identification & Address
                          </h4>

                          <div className="space-y-3">
                            <Label htmlFor="aadharNumber">Aadhar Number *</Label>
                            <Input
                              id="aadharNumber"
                              type="text"
                              value={patientDetails.aadharNumber}
                              onChange={(e) => handlePatientDetailsChange('aadharNumber', e.target.value.replace(/\D/g, '').slice(0, 12))}
                              placeholder="12-digit Aadhar number"
                              className="h-12"
                              maxLength={12}
                              required
                            />
                          </div>

                          <div className="space-y-3">
                            <Label htmlFor="address">Full Address *</Label>
                            <Textarea
                              id="address"
                              value={patientDetails.address}
                              onChange={(e) => handlePatientDetailsChange('address', e.target.value)}
                              placeholder="House no, Street, Area"
                              rows={2}
                              className="resize-none"
                              required
                            />
                          </div>

                          <div className="grid grid-cols-3 gap-3">
                            <div className="space-y-3">
                              <Label htmlFor="city">City *</Label>
                              <Input
                                id="city"
                                value={patientDetails.city}
                                onChange={(e) => handlePatientDetailsChange('city', e.target.value)}
                                placeholder="City"
                                className="h-12"
                                required
                              />
                            </div>

                            <div className="space-y-3">
                              <Label htmlFor="state">State *</Label>
                              <Input
                                id="state"
                                value={patientDetails.state}
                                onChange={(e) => handlePatientDetailsChange('state', e.target.value)}
                                placeholder="State"
                                className="h-12"
                                required
                              />
                            </div>

                            <div className="space-y-3">
                              <Label htmlFor="pincode">Pincode *</Label>
                              <Input
                                id="pincode"
                                value={patientDetails.pincode}
                                onChange={(e) => handlePatientDetailsChange('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))}
                                placeholder="Pincode"
                                className="h-12"
                                maxLength={6}
                                required
                              />
                            </div>
                          </div>

                          <div className="space-y-3">
                            <Label htmlFor="emergencyContact">Emergency Contact Number</Label>
                            <div className="relative">
                              <PhoneIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                              <Input
                                id="emergencyContact"
                                type="tel"
                                value={patientDetails.emergencyContact}
                                onChange={(e) => handlePatientDetailsChange('emergencyContact', e.target.value.replace(/\D/g, '').slice(0, 10))}
                                placeholder="Emergency contact number"
                                className="h-12 pl-10"
                                maxLength={10}
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-between pt-4">
                        <Button 
                          type="button"
                          variant="outline"
                          onClick={handlePreviousStep}
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Back to Time Selection
                        </Button>
                        <Button 
                          type="button"
                          onClick={handleNextStep}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          Continue to Reason & Payment
                          <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
                        </Button>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Reason for Visit & Payment */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <span className="text-white text-sm font-bold">3</span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900">Reason for Visit & Payment</h3>
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor="reason" className="text-sm font-medium">
                          Please describe your symptoms or reason for the appointment *
                        </Label>
                        <Textarea
                          id="reason"
                          value={reason}
                          onChange={(e) => setReason(e.target.value)}
                          placeholder="Example: Persistent headache for 3 days, fever, and fatigue..."
                          rows={4}
                          className="resize-none border-2 focus:border-blue-500 focus:ring-0"
                          required
                        />
                        <p className="text-sm text-gray-600">
                          This helps the doctor prepare for your visit. Be as detailed as possible.
                        </p>
                      </div>

                      <div className="flex justify-between pt-4">
                        <Button 
                          type="button"
                          variant="outline"
                          onClick={handlePreviousStep}
                        >
                          <ArrowLeft className="w-4 h-4 mr-2" />
                          Back to Patient Details
                        </Button>
                        <Button 
                          type="submit"
                          className="bg-green-600 hover:bg-green-700"
                          disabled={!reason.trim()}
                        >
                          <CreditCard className="w-5 h-5 mr-2" />
                          Proceed to Payment - ${doctor.consultationFee}
                        </Button>
                      </div>
                    </div>
                  )}
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="space-y-6">
            {/* Doctor Summary */}
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <HeartPulse className="w-5 h-5" />
                  Doctor Profile
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-green-200"
                  />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-lg text-gray-900 truncate">{doctor.name}</h3>
                    <p className="text-green-600 font-semibold text-sm">{doctor.specialty}</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-semibold">{doctor.rating}</span>
                      <span className="text-sm text-gray-600">({doctor.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="font-medium text-sm">{doctor.hospital}</p>
                      <p className="text-gray-600 text-sm">{doctor.location}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-gray-500" />
                    <span className="text-sm text-gray-700">{doctor.availability}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Video className="w-4 h-4 text-blue-500" />
                    <span className="text-sm text-gray-700">Video consultation available</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Appointment Summary */}
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Appointment Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {selectedDate ? (
                  <div className="space-y-4">
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <CalendarIcon className="w-4 h-4 text-blue-600" />
                        <span className="font-semibold text-blue-900">
                          {format(selectedDate, "EEEE, MMMM do")}
                        </span>
                      </div>
                      {selectedTime && (
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-blue-600" />
                          <span className="text-blue-800 font-medium">{selectedTime}</span>
                        </div>
                      )}
                    </div>
                    
                    {patientDetails.fullName && (
                      <div className="bg-green-50 rounded-lg p-3 border border-green-200">
                        <div className="flex items-center gap-2">
                          <UserCircle className="w-4 h-4 text-green-600" />
                          <span className="font-medium text-green-900">{patientDetails.fullName}</span>
                        </div>
                        <div className="text-sm text-green-700 mt-1">
                          {patientDetails.age} years • {patientDetails.gender}
                        </div>
                      </div>
                    )}
                    
                    {appointmentType && (
                      <Badge variant="outline" className="bg-purple-50 text-purple-700 border-purple-200">
                        {appointmentType}
                      </Badge>
                    )}
                    
                    <Separator />
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Consultation Fee</span>
                        <span className="text-lg font-bold text-gray-900">${doctor.consultationFee}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Booking Fee</span>
                        <span className="text-green-600 font-semibold">FREE</span>
                      </div>
                      <Separator />
                      <div className="flex justify-between items-center text-lg font-bold">
                        <span>Total Amount</span>
                        <span className="text-purple-600">${doctor.consultationFee}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <CalendarIcon className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">Select date and time to see summary</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Benefits Card */}
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  What's Included
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>30-minute comprehensive consultation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Digital prescription if needed</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Medical advice and treatment plan</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Follow-up care instructions</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>24/7 patient support access</span>
                  </div>
                </div>
                
                <Separator className="my-4" />
                
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <Shield className="w-4 h-4 text-green-500" />
                  <span>100% secure and confidential</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;