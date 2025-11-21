import { useState, useEffect, useRef } from "react";
import { Button } from "../../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../../ui/card";
import { Input } from "../../../../ui/input";
import { Label } from "../../../../ui/label";
import { Separator } from "../../../../ui/separator";
import { Badge } from "../../../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../ui/tabs";
import { useParams, Link, useNavigate } from "react-router-dom";
import { cn } from "../../../../lib/utils";
import { 
  ArrowLeft, 
  CreditCard, 
  Shield, 
  CheckCircle2, 
  Calendar, 
  Clock, 
  User, 
  DollarSign,
  Building,
  Smartphone,
  Wallet,
  Lock,
  Sparkles,
  HeartPulse,
  QrCode,
  Scan,
  Phone,
  Mail,
  IndianRupee,
  Camera,
  RotateCcw
} from "lucide-react";
import { format } from "date-fns";

interface BookingData {
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  doctorImage: string;
  date: Date;
  time: string;
  type: string;
  reason: string;
  fee: number;
  hospital: string;
}

type PaymentMethod = "card" | "upi" | "netbanking" | "wallet" | "paylater";

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [activeTab, setActiveTab] = useState("qr");
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    upiId: "",
    mobileNumber: "",
    bank: "",
    wallet: "",
  });

  useEffect(() => {
    const storedData = localStorage.getItem('bookingData');
    if (storedData) {
      const data = JSON.parse(storedData);
      data.date = new Date(data.date);
      setBookingData(data);
    }
  }, []);

  // UPI QR Code data
  const upiId = "healthcare@axisbank";
  const upiQrData = `upi://pay?pa=${upiId}&pn=Healthcare%20Clinic&am=${bookingData?.fee}&cu=INR&tn=Doctor%20Appointment`;

  const startScanner = async () => {
    setIsScanning(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: "environment" } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Error accessing camera:", err);
      setIsScanning(false);
    }
  };

  const stopScanner = () => {
    if (videoRef.current?.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
    setIsScanning(false);
  };

  useEffect(() => {
    return () => {
      stopScanner();
    };
  }, []);

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-rose-100 to-pink-100 rounded-full flex items-center justify-center">
            <CreditCard className="w-10 h-10 text-rose-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">No Booking Data</h1>
          <p className="text-gray-600">Please start your booking process again.</p>
          <Button asChild className="mt-4">
            <Link to="/specialties">Find a Doctor</Link>
          </Button>
        </div>
      </div>
    );
  }

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setShowSuccess(true);
      
      setTimeout(() => {
        localStorage.removeItem('bookingData');
        navigate('/specialty-booking-success');
      }, 2000);
    }, 3000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(' ') : v;
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    return v.length >= 2 ? v.substring(0, 2) + '/' + v.substring(2, 4) : v;
  };

  const formatMobileNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length <= 3) return v;
    if (v.length <= 6) return `${v.slice(0, 3)} ${v.slice(3)}`;
    return `${v.slice(0, 3)} ${v.slice(3, 6)} ${v.slice(6, 10)}`;
  };

  const banks = [
    { id: "sbi", name: "State Bank of India" },
    { id: "hdfc", name: "HDFC Bank" },
    { id: "icici", name: "ICICI Bank" },
    { id: "axis", name: "Axis Bank" },
    { id: "kotak", name: "Kotak Mahindra Bank" },
    { id: "pnb", name: "Punjab National Bank" },
  ];

  const wallets = [
    { id: "paytm", name: "Paytm Wallet" },
    { id: "phonepe", name: "PhonePe Wallet" },
    { id: "gpay", name: "Google Pay" },
    { id: "amazonpay", name: "Amazon Pay" },
  ];

  const payLaterOptions = [
    { id: "simpl", name: "Simpl" },
    { id: "lazypay", name: "LazyPay" },
    { id: "zestmoney", name: "ZestMoney" },
  ];

  const renderPaymentForm = () => {
    switch (paymentMethod) {
      case "card":
        return (
          <div className="space-y-4">
            <div className="space-y-3">
              <Label htmlFor="cardholderName" className="text-sm font-medium">Cardholder Name *</Label>
              <Input
                id="cardholderName"
                value={paymentInfo.cardholderName}
                onChange={(e) => setPaymentInfo({...paymentInfo, cardholderName: e.target.value})}
                placeholder="Enter cardholder name"
                className="h-12 border-2 focus:border-blue-500"
                required
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="cardNumber" className="text-sm font-medium">Card Number *</Label>
              <Input
                id="cardNumber"
                value={paymentInfo.cardNumber}
                onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: formatCardNumber(e.target.value)})}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                className="h-12 border-2 focus:border-blue-500"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <Label htmlFor="expiryDate" className="text-sm font-medium">Expiry Date *</Label>
                <Input
                  id="expiryDate"
                  value={paymentInfo.expiryDate}
                  onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: formatExpiryDate(e.target.value)})}
                  placeholder="MM/YY"
                  maxLength={5}
                  className="h-12 border-2 focus:border-blue-500"
                  required
                />
              </div>
              <div className="space-y-3">
                <Label htmlFor="cvv" className="text-sm font-medium">CVV *</Label>
                <Input
                  id="cvv"
                  value={paymentInfo.cvv}
                  onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value.replace(/\D/g, '')})}
                  placeholder="123"
                  maxLength={4}
                  className="h-12 border-2 focus:border-blue-500"
                  required
                />
              </div>
            </div>
          </div>
        );

      case "upi":
        return (
          <div className="space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="qr" className="flex items-center gap-2">
                  <QrCode className="w-4 h-4" />
                  QR Code
                </TabsTrigger>
                <TabsTrigger value="id" className="flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  UPI ID
                </TabsTrigger>
              </TabsList>

              <TabsContent value="qr" className="space-y-4">
                <div className="text-center space-y-4">
                  <div className="bg-white p-6 rounded-xl border-2 border-dashed border-green-300 inline-block">
                    {/* QR Code Placeholder - In real app, generate actual QR */}
                    <div className="w-48 h-48 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg flex flex-col items-center justify-center border-2 border-green-200">
                      <QrCode className="w-12 h-12 text-green-600 mb-2" />
                      <p className="text-sm font-medium text-green-800">UPI QR Code</p>
                      <p className="text-xs text-green-600 mt-1">Scan to Pay</p>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="text-sm font-medium text-gray-700">UPI ID: <span className="text-green-600">{upiId}</span></p>
                    <p className="text-lg font-bold text-gray-900">Amount: ₹{bookingData.fee}</p>
                  </div>

                  <div className="flex gap-3 justify-center">
                    <Button 
                      type="button" 
                      variant="outline" 
                      className="gap-2"
                      onClick={isScanning ? stopScanner : startScanner}
                    >
                      {isScanning ? (
                        <>
                          <RotateCcw className="w-4 h-4" />
                          Stop Scanner
                        </>
                      ) : (
                        <>
                          <Scan className="w-4 h-4" />
                          Scan QR
                        </>
                      )}
                    </Button>
                    
                    <Button type="button" variant="outline" className="gap-2">
                      <Mail className="w-4 h-4" />
                      Share QR
                    </Button>
                  </div>

                  {isScanning && (
                    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">
                      <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4">
                        <div className="text-center mb-4">
                          <h3 className="font-semibold text-lg">Scan UPI QR Code</h3>
                          <p className="text-sm text-gray-600">Point your camera at the QR code</p>
                        </div>
                        <video 
                          ref={videoRef}
                          autoPlay 
                          playsInline
                          className="w-full h-64 bg-black rounded-lg"
                        />
                        <Button 
                          onClick={stopScanner}
                          variant="outline" 
                          className="w-full mt-4"
                        >
                          Close Scanner
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </TabsContent>

              <TabsContent value="id" className="space-y-4">
                <div className="space-y-3">
                  <Label htmlFor="upiId" className="text-sm font-medium">UPI ID *</Label>
                  <Input
                    id="upiId"
                    value={paymentInfo.upiId}
                    onChange={(e) => setPaymentInfo({...paymentInfo, upiId: e.target.value})}
                    placeholder="yourname@upi"
                    className="h-12 border-2 focus:border-blue-500"
                    required
                  />
                </div>

                <div className="space-y-3">
                  <Label htmlFor="mobileNumber" className="text-sm font-medium">Mobile Number *</Label>
                  <Input
                    id="mobileNumber"
                    value={paymentInfo.mobileNumber}
                    onChange={(e) => setPaymentInfo({...paymentInfo, mobileNumber: formatMobileNumber(e.target.value)})}
                    placeholder="98765 43210"
                    maxLength={12}
                    className="h-12 border-2 focus:border-blue-500"
                    required
                  />
                </div>

                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <p className="text-sm text-blue-800">
                    You will receive a payment request on your UPI app. Please approve it to complete the payment.
                  </p>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        );

      case "netbanking":
        return (
          <div className="space-y-4">
            <Label className="text-sm font-medium">Select Your Bank</Label>
            <div className="grid grid-cols-2 gap-3">
              {banks.map((bank) => (
                <Button
                  key={bank.id}
                  type="button"
                  variant={paymentInfo.bank === bank.id ? "default" : "outline"}
                  className="h-14 flex flex-col gap-1"
                  onClick={() => setPaymentInfo({...paymentInfo, bank: bank.id})}
                >
                  <Building className="w-5 h-5" />
                  <span className="text-xs">{bank.name}</span>
                </Button>
              ))}
            </div>
          </div>
        );

      case "wallet":
        return (
          <div className="space-y-4">
            <Label className="text-sm font-medium">Select Wallet</Label>
            <div className="grid grid-cols-2 gap-3">
              {wallets.map((wallet) => (
                <Button
                  key={wallet.id}
                  type="button"
                  variant={paymentInfo.wallet === wallet.id ? "default" : "outline"}
                  className="h-14 flex flex-col gap-1"
                  onClick={() => setPaymentInfo({...paymentInfo, wallet: wallet.id})}
                >
                  <Wallet className="w-5 h-5" />
                  <span className="text-xs">{wallet.name}</span>
                </Button>
              ))}
            </div>
          </div>
        );

      case "paylater":
        return (
          <div className="space-y-4">
            <Label className="text-sm font-medium">Pay Later Options</Label>
            <div className="space-y-3">
              {payLaterOptions.map((option) => (
                <div
                  key={option.id}
                  className={cn(
                    "flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all",
                    paymentInfo.wallet === option.id 
                      ? "border-blue-500 bg-blue-50" 
                      : "border-gray-200 hover:border-blue-300"
                  )}
                  onClick={() => setPaymentInfo({...paymentInfo, wallet: option.id})}
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                    <IndianRupee className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{option.name}</p>
                    <p className="text-sm text-gray-600">Pay within 14 days</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Success Overlay */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md mx-4 text-center animate-bounce-in">
            <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h3>
            <p className="text-gray-600 mb-6">Your appointment has been confirmed. Redirecting...</p>
            <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" asChild className="gap-2">
            <Link to={`/book/${id}`}>
              <ArrowLeft className="w-4 h-4" />
              Back to Booking
            </Link>
          </Button>
          
          <div className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full">
            <Lock className="w-4 h-4" />
            <span className="text-sm font-medium">Secure Payment</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-3">
                  <IndianRupee className="w-6 h-6" />
                  Complete Your Payment
                </CardTitle>
                <CardDescription className="text-green-100">
                  Secure and encrypted payment processing
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6">
                {/* Payment Method Selection */}
                <div className="mb-8">
                  <Label className="text-lg font-semibold text-gray-900 mb-4 block">
                    Select Payment Method
                  </Label>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <Button
                      type="button"
                      variant={paymentMethod === "upi" ? "default" : "outline"}
                      className="h-14 flex flex-col gap-1"
                      onClick={() => setPaymentMethod("upi")}
                    >
                      <QrCode className="w-5 h-5" />
                      <span className="text-xs">UPI</span>
                    </Button>

                    <Button
                      type="button"
                      variant={paymentMethod === "card" ? "default" : "outline"}
                      className="h-14 flex flex-col gap-1"
                      onClick={() => setPaymentMethod("card")}
                    >
                      <CreditCard className="w-5 h-5" />
                      <span className="text-xs">Card</span>
                    </Button>

                    <Button
                      type="button"
                      variant={paymentMethod === "netbanking" ? "default" : "outline"}
                      className="h-14 flex flex-col gap-1"
                      onClick={() => setPaymentMethod("netbanking")}
                    >
                      <Building className="w-5 h-5" />
                      <span className="text-xs">Net Banking</span>
                    </Button>

                    <Button
                      type="button"
                      variant={paymentMethod === "wallet" ? "default" : "outline"}
                      className="h-14 flex flex-col gap-1"
                      onClick={() => setPaymentMethod("wallet")}
                    >
                      <Wallet className="w-5 h-5" />
                      <span className="text-xs">Wallet</span>
                    </Button>

                    <Button
                      type="button"
                      variant={paymentMethod === "paylater" ? "default" : "outline"}
                      className="h-14 flex flex-col gap-1"
                      onClick={() => setPaymentMethod("paylater")}
                    >
                      <IndianRupee className="w-5 h-5" />
                      <span className="text-xs">Pay Later</span>
                    </Button>
                  </div>
                </div>

                <form onSubmit={handlePayment} className="space-y-6">
                  {renderPaymentForm()}

                  {/* Security Assurance */}
                  <div className="bg-blue-50 p-4 rounded-xl border-2 border-blue-200">
                    <div className="flex items-start gap-3">
                      <Shield className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-blue-900 mb-1">Your Payment is Secure</p>
                        <p className="text-sm text-blue-800">
                          We use bank-level encryption to protect your payment information. 
                          Your data is never stored on our servers.
                        </p>
                      </div>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                    disabled={isProcessing || (paymentMethod === "upi" && activeTab === "qr" && !isScanning)}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                        Processing Payment...
                      </>
                    ) : (
                      `Pay ₹${bookingData.fee} Now`
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="space-y-6">
            {/* Appointment Summary */}
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Appointment Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-4">
                  {/* Doctor Info */}
                  <div className="flex items-start gap-3">
                    <img
                      src={bookingData.doctorImage}
                      alt={bookingData.doctorName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-purple-200"
                    />
                    <div>
                      <h3 className="font-bold text-gray-900">{bookingData.doctorName}</h3>
                      <p className="text-purple-600 font-semibold text-sm">{bookingData.doctorSpecialty}</p>
                      <p className="text-gray-600 text-sm">{bookingData.hospital}</p>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  {/* Appointment Details */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium text-gray-900">
                        {format(bookingData.date, "EEEE, MMMM do")}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-gray-500" />
                      <span className="text-sm font-medium text-gray-900">{bookingData.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-700">{bookingData.type}</span>
                    </div>
                  </div>
                  
                  <Separator />
                  
                  {/* Reason for Visit */}
                  <div>
                    <Label className="text-sm font-medium text-gray-900 mb-2 block">Reason for Visit</Label>
                    <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                      {bookingData.reason}
                    </p>
                  </div>
                  
                  <Separator />
                  
                  {/* Payment Summary */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Consultation Fee</span>
                      <span className="font-semibold">₹{bookingData.fee}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Booking Fee</span>
                      <span className="text-green-600 font-semibold">FREE</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center text-lg font-bold">
                      <span>Total Amount</span>
                      <span className="text-purple-600">₹{bookingData.fee}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Benefits Card */}
            <Card className="border-0 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <HeartPulse className="w-5 h-5" />
                  What You Get
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Instant confirmation</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Email & SMS reminders</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>24/7 customer support</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Easy rescheduling</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    <span>Full refund if canceled 24h prior</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;