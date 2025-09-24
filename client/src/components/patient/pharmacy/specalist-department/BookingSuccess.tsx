import { useCallback } from "react";
import { Button } from "../../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../ui/card";
import { Badge } from "../../../../ui/badge";
import {
  CheckCircle,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Download,
} from "lucide-react";
import { Link } from "react-router-dom";
import jsPDF from "jspdf";
import QRCode from "qrcode";

const BookingSuccess = () => {
  const bookingId =
    "BK" + Math.random().toString(36).substr(2, 9).toUpperCase();

  const handleDownloadReceipt = useCallback(async () => {
    const doc = new jsPDF();

    // Generate QR code data URL
    const qrDataUrl = await QRCode.toDataURL(
      `https://yourdomain.com/receipt/${bookingId}`
    );

    // Title
    doc.setFontSize(18);
    doc.text("Appointment Receipt", 105, 20, { align: "center" });

    // Booking Info
    doc.setFontSize(12);
    doc.text(`Booking ID: ${bookingId}`, 20, 40);
    doc.text("Status: Confirmed", 20, 50);
    doc.text("Payment: Completed", 20, 60);

    // Contact
    doc.text("For support: support@healthcare.com", 20, 80);
    doc.text("Phone: (555) 123-4567", 20, 90);

    // QR Code
    doc.addImage(qrDataUrl, "PNG", 140, 40, 50, 50);
    doc.text("Scan QR to verify receipt", 165, 95, { align: "center" });

    // Save PDF
    doc.save(`receipt_${bookingId}.pdf`);
  }, [bookingId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-medical-light/50 flex items-center justify-center">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <Card className="text-center">
          <CardHeader className="pb-4">
            <div className="mx-auto w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mb-4">
              <CheckCircle className="w-8 h-8 text-success" />
            </div>
            <CardTitle className="text-2xl text-success">
              Appointment Booked Successfully!
            </CardTitle>
            <p className="text-muted-foreground">
              Your appointment has been confirmed. You will receive a confirmation
              email shortly.
            </p>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Booking Details */}
            <div className="bg-muted/50 p-6 rounded-lg text-left">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Booking Details
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Booking ID:</span>
                  <Badge variant="outline">{bookingId}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Status:</span>
                  <Badge className="bg-success text-white">Confirmed</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Payment:</span>
                  <Badge className="bg-success text-white">Completed</Badge>
                </div>
              </div>
            </div>

            {/* Next Steps */}
            <div className="bg-primary/5 p-6 rounded-lg text-left">
              <h3 className="font-semibold mb-4">What happens next?</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Confirmation Email</p>
                    <p className="text-muted-foreground">
                      You'll receive an email with appointment details and
                      instructions.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Reminder Call</p>
                    <p className="text-muted-foreground">
                      We'll call you 24 hours before your appointment to remind
                      you.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium">Visit Instructions</p>
                    <p className="text-muted-foreground">
                      Please arrive 15 minutes early with a valid ID and
                      insurance card.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={handleDownloadReceipt}
              >
                <Download className="w-4 h-4 mr-2" />
                Download Receipt
              </Button>
              <Button className="flex-1" asChild>
                <Link to="/specialties">Book Another Appointment</Link>
              </Button>
            </div>

            {/* Contact Info */}
            <div className="pt-6 border-t text-sm text-muted-foreground">
              <p className="mb-2">Need help? Contact our support team:</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <span>📞 (555) 123-4567</span>
                <span>✉️ support@healthcare.com</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BookingSuccess;
