import { useState, useEffect } from "react";
import { Button } from "../../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../ui/card";
import { Input } from "../../../../ui/input";
import { Label } from "../../../../ui/label";
import { Separator } from "../../../../ui/separator";
import { Badge } from "../../../../ui/badge";
import { useParams, Link, useNavigate } from "react-router-dom";
import { 
  ArrowLeft, 
  CreditCard, 
  Shield, 
  CheckCircle, 
  Calendar, 
  Clock, 
  User, 
  DollarSign,
  Building,
  Smartphone,
  Wallet
} from "lucide-react";
import { format } from "date-fns";
import { RadioGroup, RadioGroupItem } from "../../../../ui/radio-group";

interface BookingData {
  doctorId: string;
  doctorName: string;
  date: Date;
  time: string;
  type: string;
  patientInfo: {
    name: string;
    email: string;
    phone: string;
    reason: string;
  };
  fee: number;
}

type PaymentMethod = "card" | "paypal" | "bank" | "wallet";

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState<BookingData | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
  });
  const [isProcessing, setIsProcessing] = useState(false);

  useEffect(() => {
    const storedData = localStorage.getItem('bookingData');
    if (storedData) {
      const data = JSON.parse(storedData);
      data.date = new Date(data.date); // Convert back to Date object
      setBookingData(data);
    }
  }, []);

  if (!bookingData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">No booking data found</h1>
          <Button asChild>
            <Link to="/specialties">Back to Specialties</Link>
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
      localStorage.removeItem('bookingData');
      navigate('/specialty-booking-success');
    }, 2000);
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  const renderPaymentForm = () => {
    switch (paymentMethod) {
      case "card":
        return (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardholderName">Cardholder Name *</Label>
              <Input
                id="cardholderName"
                value={paymentInfo.cardholderName}
                onChange={(e) => setPaymentInfo({...paymentInfo, cardholderName: e.target.value})}
                placeholder="Enter cardholder name"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardNumber">Card Number *</Label>
              <Input
                id="cardNumber"
                value={paymentInfo.cardNumber}
                onChange={(e) => setPaymentInfo({...paymentInfo, cardNumber: formatCardNumber(e.target.value)})}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiryDate">Expiry Date *</Label>
                <Input
                  id="expiryDate"
                  value={paymentInfo.expiryDate}
                  onChange={(e) => setPaymentInfo({...paymentInfo, expiryDate: formatExpiryDate(e.target.value)})}
                  placeholder="MM/YY"
                  maxLength={5}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv">CVV *</Label>
                <Input
                  id="cvv"
                  value={paymentInfo.cvv}
                  onChange={(e) => setPaymentInfo({...paymentInfo, cvv: e.target.value.replace(/\D/g, '')})}
                  placeholder="123"
                  maxLength={4}
                  required
                />
              </div>
            </div>
          </div>
        );
      case "paypal":
        return (
          <div className="space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <p className="text-sm text-blue-800">
                You will be redirected to PayPal to complete your payment securely.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="paypalEmail">PayPal Email *</Label>
              <Input
                id="paypalEmail"
                type="email"
                placeholder="your.email@example.com"
                required
              />
            </div>
          </div>
        );
      case "bank":
        return (
          <div className="space-y-4">
            <div className="bg-muted p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Bank transfer details will be provided after booking confirmation.
                Your appointment will be confirmed once payment is received.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bankReference">Reference Code *</Label>
              <Input
                id="bankReference"
                placeholder="Enter your bank reference number"
                required
              />
            </div>
          </div>
        );
      case "wallet":
        return (
          <div className="space-y-4">
            <div className="bg-green-50 p-4 rounded-lg border border-green-200">
              <p className="text-sm text-green-800">
                Pay securely with your digital wallet.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="walletPhone">Phone Number *</Label>
              <Input
                id="walletPhone"
                type="tel"
                placeholder="+1 (555) 123-4567"
                required
              />
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-medical-light/50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to={`/book/${id}`} className="inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Booking
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <RadioGroup 
                    value={paymentMethod} 
                    onValueChange={(value: PaymentMethod) => setPaymentMethod(value)}
                    className="grid grid-cols-2 gap-4"
                  >
                    <div>
                      <RadioGroupItem value="card" id="card" className="sr-only" />
                      <Label
                        htmlFor="card"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                      >
                        <CreditCard className="mb-3 h-6 w-6" />
                        <span>Credit Card</span>
                      </Label>
                    </div>

                    <div>
                      <RadioGroupItem value="paypal" id="paypal" className="sr-only" />
                      <Label
                        htmlFor="paypal"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                      >
                        <Building className="mb-3 h-6 w-6" />
                        <span>PayPal</span>
                      </Label>
                    </div>

                    <div>
                      <RadioGroupItem value="bank" id="bank" className="sr-only" />
                      <Label
                        htmlFor="bank"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                      >
                        <Smartphone className="mb-3 h-6 w-6" />
                        <span>Bank Transfer</span>
                      </Label>
                    </div>

                    <div>
                      <RadioGroupItem value="wallet" id="wallet" className="sr-only" />
                      <Label
                        htmlFor="wallet"
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-transparent p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer"
                      >
                        <Wallet className="mb-3 h-6 w-6" />
                        <span>Digital Wallet</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <form onSubmit={handlePayment} className="space-y-6">
                  {renderPaymentForm()}

                  <div className="bg-muted/50 p-4 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Shield className="w-5 h-5 text-success" />
                      <span className="font-medium">Secure Payment</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Your payment information is encrypted and secure. We never store your sensitive details.
                    </p>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full" 
                    size="lg"
                    disabled={isProcessing}
                  >
                    {isProcessing ? "Processing Payment..." : `Pay $${bookingData.fee}`}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Booking Summary */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Booking Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold">{bookingData.doctorName}</h3>
                  <Badge variant="outline" className="mt-1">{bookingData.type}</Badge>
                </div>
                
                <Separator />
                
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">
                      {format(bookingData.date, "EEEE, MMMM do, yyyy")}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{bookingData.time}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{bookingData.patientInfo.name}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Consultation Fee</span>
                    <span>${bookingData.fee}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Booking Fee</span>
                    <span>$0</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${bookingData.fee}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-success" />
                  What's Included
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 text-sm">
                  <p>• 30-minute consultation</p>
                  <p>• Medical advice and recommendations</p>
                  <p>• Digital prescription (if needed)</p>
                  <p>• Follow-up instructions</p>
                  <p>• 24/7 support access</p>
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