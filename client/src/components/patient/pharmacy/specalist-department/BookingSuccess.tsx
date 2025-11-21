import { useCallback, useEffect, useState } from "react";
import { Button } from "../../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../../ui/card";
import { Badge } from "../../../../ui/badge";
import {
  CheckCircle,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Download,
  Clock,
  User,
  ArrowRight,
  Sparkles,
  HeartPulse,
  Shield,
  Zap
} from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import jsPDF from "jspdf";
import QRCode from "qrcode";

interface BookingData {
  doctorId: string;
  doctorName: string;
  specialty: string;
  category: 'hospital' | 'doctor' | 'mental-health' | 'chatbot';
  date: string;
  timePeriod: string;
  type: 'in-person' | 'virtual';
  patient: {
    name: string;
    phone: string;
    address?: string;
    notes?: string;
  };
  payment: {
    method: string;
    amount: number;
    status: string;
  };
  location: {
    name: string;
    type: 'hospital' | 'clinic' | 'personal-clinic' | 'home-visit' | 'virtual';
    address?: string;
  };
  bookingMethod: 'hospital-booking' | 'direct-doctor' | 'mental-health-platform' | 'chatbot-referral';
}

const BookingSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [countdown, setCountdown] = useState(5);
  const [showRedirect, setShowRedirect] = useState(false);
  const bookingId = "BK" + Math.random().toString(36).substr(2, 9).toUpperCase();

  // Get booking data from location state or use default
  const bookingData: BookingData = location.state?.bookingData || {
    doctorId: 'doc' + Math.random().toString(36).substr(2, 9),
    doctorName: 'Dr. New Appointment',
    specialty: 'General Medicine',
    category: 'doctor' as const,
    date: new Date().toISOString().split('T')[0],
    timePeriod: '10:00 AM - 11:00 AM',
    type: 'in-person' as const,
    patient: {
      name: 'John Doe',
      phone: '+1234567890'
    },
    payment: {
      method: 'Credit Card',
      amount: 100,
      status: 'completed'
    },
    location: {
      name: 'New Health Center',
      type: 'clinic' as const,
      address: '123 Health St, City, State'
    },
    bookingMethod: 'direct-doctor' as const
  };

  // Store the appointment in localStorage when component mounts
  useEffect(() => {
    const newAppointment = {
      _id: bookingId,
      ...bookingData,
      status: 'confirmed' as const,
      qrCode: bookingData.type === 'in-person' ? generateQRCodeData(bookingData, bookingId) : undefined
    };

    // Get existing appointments from localStorage
    const existingAppointments = JSON.parse(localStorage.getItem('userAppointments') || '[]');
    
    // Add new appointment
    const updatedAppointments = [newAppointment, ...existingAppointments];
    
    // Store back to localStorage (limit to 15 most recent)
    localStorage.setItem('userAppointments', JSON.stringify(updatedAppointments.slice(0, 15)));
  }, [bookingData, bookingId]);

  const generateQRCodeData = (appointment: BookingData, appointmentId: string): string => {
    const qrData = {
      appointmentId: appointmentId,
      doctorName: appointment.doctorName,
      patientName: appointment.patient.name,
      date: appointment.date,
      time: appointment.timePeriod,
      location: appointment.location.name,
      type: appointment.type
    };
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(JSON.stringify(qrData))}`;
  };

  // Auto-redirect to appointments management after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowRedirect(true);
    }, 3000);

    const countdownTimer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownTimer);
          navigate('/Appointment-Management-panel');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(timer);
      clearInterval(countdownTimer);
    };
  }, [navigate]);

  const handleDownloadReceipt = useCallback(async () => {
    const doc = new jsPDF();

    // Generate QR code data URL
    const qrDataUrl = await QRCode.toDataURL(
      `https://yourdomain.com/receipt/${bookingId}`
    );

    // Title with gradient effect
    doc.setFillColor(59, 130, 246);
    doc.rect(0, 0, 210, 30, 'F');
    doc.setFontSize(20);
    doc.setTextColor(255, 255, 255);
    doc.text("APPOINTMENT CONFIRMED", 105, 18, { align: "center" });

    // Booking Info
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    doc.text(`Booking ID: ${bookingId}`, 20, 50);
    doc.text(`Doctor: ${bookingData.doctorName}`, 20, 60);
    doc.text(`Specialty: ${bookingData.specialty}`, 20, 70);
    doc.text(`Date: ${bookingData.date}`, 20, 80);
    doc.text(`Time: ${bookingData.timePeriod}`, 20, 90);
    doc.text("Status: Confirmed", 20, 100);
    doc.text("Payment: Completed", 20, 110);

    // Contact
    doc.text("For support: support@healthcare.com", 20, 130);
    doc.text("Phone: (555) 123-4567", 20, 140);

    // QR Code
    doc.addImage(qrDataUrl, "PNG", 140, 40, 50, 50);
    doc.text("Scan QR to verify receipt", 165, 95, { align: "center" });

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text("Thank you for choosing our healthcare services", 105, 150, { align: "center" });

    // Save PDF
    doc.save(`appointment_receipt_${bookingId}.pdf`);
  }, [bookingId, bookingData]);

  const handleViewAppointments = () => {
    navigate('/Appointment-Management-panel');
  };

  const features = [
    {
      icon: Clock,
      title: "Instant Confirmation",
      description: "Your appointment is immediately confirmed in the system"
    },
    {
      icon: Shield,
      title: "Secure Booking",
      description: "Your appointment details are protected and secure"
    },
    {
      icon: Zap,
      title: "Quick Access",
      description: "Manage your appointment easily from your dashboard"
    },
    {
      icon: HeartPulse,
      title: "Quality Care",
      description: "You're in good hands with our certified specialists"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="border-0 shadow-2xl overflow-hidden">
          {/* Header with Gradient */}
          <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white">
            <CardHeader className="text-center pb-6">
              <div className="mx-auto w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <CardTitle className="text-3xl font-bold mb-3">
                Appointment Confirmed!
              </CardTitle>
              <CardDescription className="text-green-100 text-lg">
                Your healthcare journey starts here. We're excited to help you!
              </CardDescription>
            </CardHeader>
          </div>

          <CardContent className="p-8">
            {/* Success Animation */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold mb-4">
                <Sparkles className="w-4 h-4" />
                Successfully Booked with {bookingData.doctorName}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column - Booking Details */}
              <div className="space-y-6">
                {/* Booking Summary */}
                <div className="bg-white rounded-2xl p-6 border border-green-200 shadow-sm">
                  <h3 className="font-semibold text-lg text-gray-900 mb-4 flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-green-600" />
                    Appointment Details
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Doctor:</span>
                      <span className="font-medium">{bookingData.doctorName}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Specialty:</span>
                      <span className="font-medium">{bookingData.specialty}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Date:</span>
                      <span className="font-medium">{bookingData.date}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                      <span className="text-gray-600">Time:</span>
                      <span className="font-medium">{bookingData.timePeriod}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-600">Type:</span>
                      <Badge className="capitalize">
                        {bookingData.type}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Quick Features */}
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                  <h3 className="font-semibold text-lg text-gray-900 mb-4">What's Next?</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {features.map((feature, index) => {
                      const Icon = feature.icon;
                      return (
                        <div key={index} className="text-center">
                          <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-2 border border-blue-100">
                            <Icon className="w-6 h-6 text-blue-600" />
                          </div>
                          <p className="text-xs font-medium text-gray-700">{feature.title}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column - Actions & Next Steps */}
              <div className="space-y-6">
                {/* Next Steps */}
                <div className="bg-white rounded-2xl p-6 border border-purple-200 shadow-sm">
                  <h3 className="font-semibold text-lg text-gray-900 mb-4">Your Next Steps</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-xl">
                      <Mail className="w-5 h-5 text-purple-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">Check Your Email</p>
                        <p className="text-sm text-gray-600 mt-1">
                          We've sent a confirmation email with all appointment details and instructions.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl">
                      <Phone className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">Reminder Alerts</p>
                        <p className="text-sm text-gray-600 mt-1">
                          You'll receive SMS reminders 24 hours and 1 hour before your appointment.
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                      <MapPin className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-medium text-gray-900">Prepare for Visit</p>
                        <p className="text-sm text-gray-600 mt-1">
                          Bring your ID, insurance card, and any relevant medical records.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="space-y-4">
                  <Button
                    onClick={handleViewAppointments}
                    className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg"
                  >
                    <Calendar className="w-5 h-5 mr-2" />
                    View My Appointments
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      onClick={handleDownloadReceipt}
                      className="h-12"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download Receipt
                    </Button>
                    <Button
                      variant="outline"
                      asChild
                      className="h-12"
                    >
                      <Link to="/specialties">
                        <User className="w-4 h-4 mr-2" />
                        Book Another
                      </Link>
                    </Button>
                  </div>
                </div>

                {/* Auto-redirect Notice */}
                {showRedirect && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 text-center">
                    <p className="text-sm text-yellow-800">
                      Redirecting to appointments in <span className="font-bold">{countdown}</span> seconds...
                    </p>
                    <p className="text-xs text-yellow-600 mt-1">
                      You'll see your upcoming appointments there
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Support */}
            
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BookingSuccess;