import React, { useState, useEffect, useRef, useCallback } from "react";
import { Html5QrcodeScanner, Html5QrcodeScanType } from "html5-qrcode";
import { Button } from "../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../ui/dialog";
import { Badge } from "../../ui/badge";
import {
  X,
  Camera,
  CheckCircle,
  AlertCircle,
  User,
  Calendar,
  Phone,
  Mail,
  Clock,
  MapPin,
  Stethoscope,
  FileText,
} from "lucide-react";
import { useToast } from "../../hooks/use-toast";

interface PatientQRData {
  id: string;
  name: string;
  phone: string;
  email: string;
  appointment_date?: string;
  appointment_time?: string;
  service_type?: string;
  condition?: string;
  priority?: string;
  status?: string;
  department?: string;
  doctor?: string;
  notes?: string;
}

interface QRScannerProps {
  isOpen: boolean;
  onClose: () => void;
  onPatientScanned: (patientData: PatientQRData) => void;
}

const QRScanner: React.FC<QRScannerProps> = ({
  isOpen,
  onClose,
  onPatientScanned,
}) => {
  const [scanner, setScanner] = useState<Html5QrcodeScanner | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState<PatientQRData | null>(null);
  const [scanError, setScanError] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const scannerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleScanSuccess = useCallback(
    (decodedText: string) => {
      try {
        // Parse QR code data (assuming JSON format)
        const patientData: PatientQRData = JSON.parse(decodedText);

        // Validate required fields
        if (!patientData.id || !patientData.name) {
          throw new Error("Invalid QR code format");
        }

        // Set default values if not provided
        const enhancedPatientData: PatientQRData = {
          ...patientData,
          appointment_date:
            patientData.appointment_date ||
            new Date().toISOString().split("T")[0],
          appointment_time:
            patientData.appointment_time ||
            new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          service_type: patientData.service_type || "General Consultation",
          condition: patientData.condition || "Regular Checkup",
          priority: patientData.priority || "Medium",
          status: patientData.status || "Pending",
          department: patientData.department || "General Medicine",
          doctor: patientData.doctor || "Dr. Smith",
          notes: patientData.notes || "Appointment scheduled via QR scan",
        };

        setScannedData(enhancedPatientData);
        setIsScanning(false);
        setIsCameraActive(false);

        toast({
          title: "Patient Scanned Successfully",
          description: `Found appointment for: ${enhancedPatientData.name}`,
        });
      } catch (error) {
        setScanError("Invalid QR code format. Please try again.");
        toast({
          title: "Scan Error",
          description: "Invalid QR code format detected",
          variant: "destructive",
        });
      }
    },
    [toast]
  );

  // Initialize scanner
  useEffect(() => {
    if (!isOpen) return;

    const initializeScanner = async () => {
      try {
        const instance = new Html5QrcodeScanner(
          "qr-reader",
          {
            fps: 10,
            qrbox: { width: 250, height: 250 },
            aspectRatio: 1.0,
            supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
          },
          false
        );

        instance.render(
          (decodedText) => {
            handleScanSuccess(decodedText);
          },
          (error) => {
            // Ignore errors during scanning
          }
        );

        setScanner(instance);
        setIsScanning(true);
        setIsCameraActive(true);
      } catch (error) {
        setScanError("Failed to initialize camera. Please check permissions.");
        toast({
          title: "Camera Error",
          description: "Could not access camera",
          variant: "destructive",
        });
      }
    };

    initializeScanner();

    return () => {
      if (scanner) {
        scanner.clear().catch(() => {
          // Ignore cleanup errors
        });
        setScanner(null);
        setIsScanning(false);
        setIsCameraActive(false);
      }
    };
  }, [isOpen, handleScanSuccess, toast]);

  // Cleanup on close
  useEffect(() => {
    if (!isOpen && scanner) {
      scanner.clear().catch(() => {
        // Ignore cleanup errors
      });
      setScanner(null);
      setIsScanning(false);
      setIsCameraActive(false);
      setScannedData(null);
      setScanError(null);
    }
  }, [isOpen, scanner]);

  const handleConfirmPatient = () => {
    if (scannedData) {
      onPatientScanned(scannedData);
      onClose();
    }
  };

  const handleRescan = () => {
    setScannedData(null);
    setScanError(null);
    setIsScanning(true);
    setIsCameraActive(true);

    // Restart scanner
    if (scanner) {
      scanner
        .clear()
        .then(() => {
          const newScanner = new Html5QrcodeScanner(
            "qr-reader",
            {
              fps: 10,
              qrbox: { width: 250, height: 250 },
              aspectRatio: 1.0,
              supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
            },
            false
          );

          newScanner.render(
            (decodedText) => {
              handleScanSuccess(decodedText);
            },
            (error) => {
              // Ignore errors during scanning
            }
          );

          setScanner(newScanner);
        })
        .catch(() => {
          // Handle cleanup error if needed
        });
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority?.toLowerCase()) {
      case "urgent":
        return "bg-red-100 text-red-800";
      case "high":
        return "bg-orange-100 text-orange-800";
      case "medium":
        return "bg-yellow-100 text-yellow-800";
      case "low":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "confirmed":
        return "bg-blue-100 text-blue-800";
      case "completed":
        return "bg-green-100 text-green-800";
      case "cancelled":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Camera className="h-5 w-5 text-blue-600" />
            Patient QR Code Scanner
          </DialogTitle>
          <button
            className="absolute right-4 top-4 rounded-md p-2 hover:bg-gray-100 text-gray-500 hover:text-gray-700"
            onClick={onClose}
          >
            <X className="h-4 w-4" />
          </button>
        </DialogHeader>

        <div className="space-y-4">
          {!scannedData && !scanError && (
            <div className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-gray-600 mb-4">
                  Position the patient's QR code within the scanner frame
                </p>
              </div>

              <Card className="border-2 border-dashed border-blue-300">
                <CardContent className="p-4">
                  <div id="qr-reader" ref={scannerRef} className="w-full" />
                </CardContent>
              </Card>

              <div className="flex justify-center">
                <Badge className="flex items-center gap-1 bg-gray-100 text-gray-800">
                  <div
                    className={`w-2 h-2 rounded-full animate-pulse ${
                      isCameraActive ? "bg-green-500" : "bg-gray-500"
                    }`}
                  ></div>
                  {isCameraActive
                    ? "Camera Active - Scanning..."
                    : "Initializing Camera..."}
                </Badge>
              </div>
            </div>
          )}

          {scanError && (
            <div className="text-center space-y-4">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto" />
              <p className="text-red-600 font-medium">{scanError}</p>
              <Button onClick={handleRescan}>Try Again</Button>
            </div>
          )}

          {scannedData && (
            <div className="space-y-6">
              <div className="text-center">
                <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-2" />
                <p className="text-green-600 font-medium text-lg">
                  Appointment Found!
                </p>
                <p className="text-gray-600">
                  Patient QR code scanned successfully
                </p>
              </div>

              {/* Patient Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Patient Information
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Patient ID
                      </label>
                      <p className="text-gray-900 font-mono">
                        {scannedData.id}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Full Name
                      </label>
                      <p className="text-gray-900 font-semibold">
                        {scannedData.name}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Phone Number
                      </label>
                      <p className="text-gray-900 flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {scannedData.phone}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Email Address
                      </label>
                      <p className="text-gray-900 flex items-center gap-1">
                        <Mail className="h-4 w-4" />
                        {scannedData.email}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Appointment Details */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Appointment Details
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Appointment Date
                      </label>
                      <p className="text-gray-900 flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {scannedData.appointment_date}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Appointment Time
                      </label>
                      <p className="text-gray-900 flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        {scannedData.appointment_time}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Service Type
                      </label>
                      <Badge className="mt-1 border border-gray-300 bg-transparent">
                        <Stethoscope className="h-3 w-3 mr-1" />
                        {scannedData.service_type}
                      </Badge>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Department
                      </label>
                      <p className="text-gray-900 flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {scannedData.department}
                      </p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Assigned Doctor
                      </label>
                      <p className="text-gray-900">{scannedData.doctor}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Medical Condition
                      </label>
                      <p className="text-gray-900">{scannedData.condition}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Priority Level
                      </label>
                      <Badge
                        className={`mt-1 ${getPriorityColor(
                          scannedData.priority || ""
                        )}`}
                      >
                        {scannedData.priority}
                      </Badge>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Appointment Status
                      </label>
                      <Badge
                        className={`mt-1 ${getStatusColor(
                          scannedData.status || ""
                        )}`}
                      >
                        {scannedData.status}
                      </Badge>
                    </div>
                  </div>

                  {scannedData.notes && (
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Notes
                      </label>
                      <div className="mt-1 p-3 bg-gray-50 rounded-lg">
                        <p className="text-gray-700 flex items-start gap-2">
                          <FileText className="h-4 w-4 mt-0.5 flex-shrink-0" />
                          {scannedData.notes}
                        </p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              <div className="flex gap-3 justify-end">
                <Button
                  onClick={handleRescan}
                  className="border border-gray-300 bg-transparent hover:bg-gray-50"
                >
                  <Camera className="h-4 w-4 mr-2" />
                  Scan Another
                </Button>
                <Button
                  onClick={handleConfirmPatient}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  <CheckCircle className="h-4 w-4 mr-2" />
                  Confirm & Add to Appointments
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default QRScanner;
