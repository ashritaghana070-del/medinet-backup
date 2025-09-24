
import { useState } from "react";
import { Button } from "../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card";
import { Badge } from "../../../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs";
import { Input } from "../../../ui/input";
import { Layout } from '../pages/Layout';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../../ui/dialog";
import { Progress } from "../../../ui/progress";
import {
  Phone,
  MessageCircle,
  MapPin,
  Navigation,
  Heart,
  Droplets,
  Hospital,
  Pill,
  BookOpen,
  Users,
  AlertTriangle,
  Clock,
  Star,
  Search,
  Zap,
  Shield,
  Activity,
  Truck,
  Timer,
  Calendar,
  X,
} from "lucide-react";

export default function EmergencyAssistancePage() {
  const [sosActive, setSosActive] = useState(false);
  const [selectedBloodType, setSelectedBloodType] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAmbulanceDialog, setShowAmbulanceDialog] = useState(false);
  const [selectedAmbulance, setSelectedAmbulance] = useState(null);
  const [bookingStatus, setBookingStatus] = useState("");
  const [trackingActive, setTrackingActive] = useState(false);
  const [ambulanceProgress, setAmbulanceProgress] = useState(0);

  // Mock ambulance data
  const nearbyAmbulances = [
    {
      id: "AMB001",
      driver: "Dr. Sarah Johnson",
      vehicle: "Mercedes Sprinter",
      distance: "0.8 mi",
      eta: "4 mins",
      rating: 4.9,
      equipment: ["AED", "Oxygen", "Cardiac Monitor", "IV Fluids"],
      status: "available",
      price: "$150",
      location: { lat: 40.7128, lng: -74.006 },
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "AMB002",
      driver: "Dr. Michael Chen",
      vehicle: "Ford Transit",
      distance: "1.2 mi",
      eta: "6 mins",
      rating: 4.7,
      equipment: ["AED", "Oxygen", "Stretcher", "First Aid"],
      status: "available",
      price: "$135",
      location: { lat: 40.7589, lng: -73.9851 },
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "AMB003",
      driver: "Dr. Emily Rodriguez",
      vehicle: "Chevrolet Express",
      distance: "2.1 mi",
      eta: "8 mins",
      rating: 4.8,
      equipment: ["AED", "Oxygen", "Ventilator", "Medications"],
      status: "busy",
      price: "$140",
      location: { lat: 40.7831, lng: -73.9712 },
      image: "/placeholder.svg?height=80&width=80",
    },
    {
      id: "AMB004",
      driver: "Dr. James Wilson",
      vehicle: "Mercedes Sprinter Pro",
      distance: "1.5 mi",
      eta: "5 mins",
      rating: 4.9,
      equipment: [
        "Advanced Life Support",
        "Defibrillator",
        "Intubation Kit",
        "Blood Bank",
      ],
      status: "available",
      price: "$180",
      location: { lat: 40.7505, lng: -73.9934 },
      image: "/placeholder.svg?height=80&width=80",
    },
  ];

  const emergencyContacts = [
    { name: "Emergency Services", number: "911", type: "emergency" },
    { name: "Poison Control", number: "1-800-222-1222", type: "poison" },
    { name: "Crisis Hotline", number: "988", type: "mental" },
    { name: "Wellify Emergency", number: "1-800-WELLIFY", type: "wellify" },
  ];

  const nearbyHospitals = [
    {
      name: "City General Hospital",
      distance: "0.8 mi",
      rating: 4.5,
      emergency: true,
    },
    {
      name: "St. Mary Medical Center",
      distance: "1.2 mi",
      rating: 4.7,
      emergency: true,
    },
    {
      name: "Regional Emergency Care",
      distance: "2.1 mi",
      rating: 4.3,
      emergency: true,
    },
  ];

  const nearbyPharmacies = [
    {
      name: "CVS Pharmacy",
      distance: "0.3 mi",
      hours: "24/7",
      available: true,
    },
    {
      name: "Walgreens",
      distance: "0.5 mi",
      hours: "Open until 10 PM",
      available: true,
    },
    {
      name: "Rite Aid",
      distance: "0.7 mi",
      hours: "Open until 9 PM",
      available: false,
    },
  ];

  const bloodBanks = [
    {
      name: "Red Cross Blood Center",
      distance: "1.5 mi",
      bloodTypes: ["O+", "A+", "B+", "AB+"],
      urgent: ["O-", "B-"],
    },
    {
      name: "Community Blood Bank",
      distance: "2.3 mi",
      bloodTypes: ["O+", "A+", "O-"],
      urgent: ["AB-"],
    },
    {
      name: "Regional Blood Services",
      distance: "3.1 mi",
      bloodTypes: ["All Types"],
      urgent: ["O-", "A-"],
    },
  ];

  const firstAidGuides = [
    {
      title: "CPR & AED",
      description: "Cardiopulmonary resuscitation steps",
      urgent: true,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Choking Relief",
      description: "Heimlich maneuver technique",
      urgent: true,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Bleeding Control",
      description: "Stop severe bleeding",
      urgent: true,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Burn Treatment",
      description: "First aid for burns",
      urgent: false,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Fracture Care",
      description: "Handling broken bones",
      urgent: false,
      image: "/placeholder.svg?height=200&width=300",
    },
    {
      title: "Allergic Reactions",
      description: "Managing severe allergies",
      urgent: true,
      image: "/placeholder.svg?height=200&width=300",
    },
  ];

  const handleSOS = () => {
    setSosActive(true);
    setTimeout(() => setSosActive(false), 3000);
  };

  const handleAmbulanceRequest = () => {
    setShowAmbulanceDialog(true);
  };

  const handleBookAmbulance = (ambulance) => {
    setSelectedAmbulance(ambulance);
    setBookingStatus("booking");

    // Simulate booking process
    setTimeout(() => {
      setBookingStatus("confirmed");
      setTrackingActive(true);
      setShowAmbulanceDialog(false);

      // Start tracking simulation
      const interval = setInterval(() => {
        setAmbulanceProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setBookingStatus("arrived");
            return 100;
          }
          return prev + 2;
        });
      }, 1000);
    }, 2000);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800 border-green-200";
      case "busy":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  return (
    <Layout>
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50">
      {/* Header */}
      <section className="relative py-20 md:py-28 bg-gradient-to-br from-red-600 to-red-700 text-white overflow-hidden shadow-lg rounded-b-3xl">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1583511655826-05700d52f4d9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1780&q=80')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-red-800/70 to-red-600/40"></div>
        <div className="container mx-auto px-6 relative z-10 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="inline-flex items-center px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6 shadow-md">
              <AlertTriangle className="h-5 w-5 mr-2 text-yellow-300" />
              <span className="font-semibold tracking-wide">
                24/7 Emergency Support
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6 drop-shadow-lg">
              Immediate Emergency{" "}
              <span className="text-yellow-300">Medical Assistance</span>
            </h1>

            <p className="text-lg md:text-xl opacity-90 mb-10 font-light">
              Connect with emergency services instantly — because every second
              matters.
            </p>

            <button className="px-6 py-3 bg-yellow-300 text-red-900 font-semibold rounded-full shadow-lg hover:bg-yellow-400 transition">
              Get Help Now
            </button>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Active Ambulance Tracking */}
        {trackingActive && selectedAmbulance && (
          <Card className="mb-6 border-green-200 bg-green-50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center text-green-800">
                  <Truck className="h-5 w-5 mr-2" />
                  Ambulance En Route - {selectedAmbulance.id}
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setTrackingActive(false);
                    setSelectedAmbulance(null);
                    setAmbulanceProgress(0);
                  }}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <div className="flex items-center space-x-4 mb-4">
                    <img
                      src={selectedAmbulance.image || "/placeholder.svg"}
                      alt="Ambulance driver"
                      className="h-16 w-16 rounded-full border-2 border-green-200"
                    />
                    <div>
                      <h4 className="font-semibold text-gray-900">
                        {selectedAmbulance.driver}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {selectedAmbulance.vehicle}
                      </p>
                      <div className="flex items-center space-x-2 text-sm">
                        <Star className="h-3 w-3 text-yellow-500" />
                        <span>{selectedAmbulance.rating}</span>
                        <span className="text-gray-400">•</span>
                        <span>ETA: {selectedAmbulance.eta}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress to your location</span>
                      <span>{ambulanceProgress}%</span>
                    </div>
                    <Progress value={ambulanceProgress} className="h-2" />
                    <p className="text-xs text-gray-600">
                      {ambulanceProgress < 100
                        ? "Ambulance is on the way..."
                        : "Ambulance has arrived!"}
                    </p>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    <Button
                      size="sm"
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Phone className="h-3 w-3 mr-1" />
                      Call Driver
                    </Button>
                    <Button size="sm" variant="outline">
                      <MessageCircle className="h-3 w-3 mr-1" />
                      Message
                    </Button>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-4 border">
                  <h5 className="font-medium mb-2">Live Tracking Map</h5>
                  <div className="bg-gray-100 rounded h-32 flex items-center justify-center relative">
                    <img
                      src="/placeholder.svg?height=128&width=200"
                      alt="Live ambulance tracking map"
                      className="w-full h-full object-cover rounded opacity-70"
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <Navigation className="h-6 w-6 text-blue-600 mx-auto mb-1 animate-pulse" />
                        <p className="text-xs text-gray-700">
                          Live GPS Tracking
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* SOS Alert Section */}
        <Card className="mb-6 border-red-200 bg-gradient-to-r from-red-500 to-red-600 text-white relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/placeholder.svg?height=150&width=800"
              alt="Emergency ambulance"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
          <CardContent className="relative z-10 p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <img
                  src="/placeholder.svg?height=80&width=80"
                  alt="Emergency siren"
                  className="h-20 w-20 rounded-full border-2 border-white/30"
                />
                <div>
                  <h2 className="text-3xl font-bold mb-2">Emergency SOS</h2>
                  <p className="text-red-100 text-lg">
                    Immediate emergency assistance at your fingertips
                  </p>
                  <p className="text-red-200 text-sm">
                    GPS location automatically shared with emergency services
                  </p>
                </div>
              </div>
              <Button
                size="lg"
                onClick={handleSOS}
                className={`bg-white text-red-600 hover:bg-red-50 h-24 w-24 rounded-full text-xl font-bold shadow-lg ${
                  sosActive ? "animate-pulse bg-yellow-400 text-red-800" : ""
                }`}
              >
                {sosActive ? (
                  <div className="flex flex-col items-center">
                    <Zap className="h-8 w-8" />
                    <span className="text-xs">ACTIVE</span>
                  </div>
                ) : (
                  "SOS"
                )}
              </Button>
            </div>
            {sosActive && (
              <div className="mt-4 p-4 bg-red-700 rounded-lg flex items-center space-x-3">
                <img
                  src="/placeholder.svg?height=40&width=40"
                  alt="Emergency alert"
                  className="h-10 w-10 rounded-full"
                />
                <p className="text-sm">
                  🚨 Emergency services have been notified. Help is on the way!
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <Card
            className="hover:shadow-lg transition-shadow cursor-pointer border-orange-200 overflow-hidden"
            onClick={handleAmbulanceRequest}
          >
            <div className="h-32 bg-gradient-to-br from-orange-100 to-orange-200 relative">
              <img
                src="/placeholder.svg?height=128&width=300"
                alt="Ambulance service"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-orange-500/20"></div>
            </div>
            <CardContent className="p-4 text-center">
              <div className="bg-orange-100 p-3 rounded-full w-fit mx-auto mb-3 -mt-8 relative z-10 border-2 border-white">
                <Navigation className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Request Ambulance</h3>
              <p className="text-sm text-gray-600 mt-1">Track in real-time</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-blue-200 overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-blue-100 to-blue-200 relative">
              <img
                src="/placeholder.svg?height=128&width=300"
                alt="Emergency doctor consultation"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-blue-500/20"></div>
            </div>
            <CardContent className="p-4 text-center">
              <div className="bg-blue-100 p-3 rounded-full w-fit mx-auto mb-3 -mt-8 relative z-10 border-2 border-white">
                <MessageCircle className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Emergency Doctor</h3>
              <p className="text-sm text-gray-600 mt-1">Call or chat now</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-green-200 overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-green-100 to-green-200 relative">
              <img
                src="/placeholder.svg?height=128&width=300"
                alt="GPS location tracking"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-green-500/20"></div>
            </div>
            <CardContent className="p-4 text-center">
              <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-3 -mt-8 relative z-10 border-2 border-white">
                <MapPin className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900">Share Location</h3>
              <p className="text-sm text-gray-600 mt-1">Live GPS tracking</p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-purple-200 overflow-hidden">
            <div className="h-32 bg-gradient-to-br from-purple-100 to-purple-200 relative">
              <img
                src="/placeholder.svg?height=128&width=300"
                alt="First aid medical kit"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-purple-500/20"></div>
            </div>
            <CardContent className="p-4 text-center">
              <div className="bg-purple-100 p-3 rounded-full w-fit mx-auto mb-3 -mt-8 relative z-10 border-2 border-white">
                <BookOpen className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900">First Aid Guide</h3>
              <p className="text-sm text-gray-600 mt-1">Step-by-step help</p>
            </CardContent>
          </Card>
        </div>

        {/* Ambulance Selection Dialog */}
        <Dialog
          open={showAmbulanceDialog}
          onOpenChange={setShowAmbulanceDialog}
        >
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center text-xl">
                <Truck className="h-6 w-6 mr-2 text-orange-600" />
                Available Ambulances Near You
              </DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Ambulance List */}
              <div className="lg:col-span-2 space-y-4">
                {nearbyAmbulances.map((ambulance) => (
                  <Card
                    key={ambulance.id}
                    className={`border-2 transition-all ${
                      ambulance.status === "available"
                        ? "border-green-200 hover:border-green-300 hover:shadow-md"
                        : "border-gray-200 opacity-60"
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <img
                            src={ambulance.image || "/placeholder.svg"}
                            alt={ambulance.driver}
                            className="h-12 w-12 rounded-full border-2 border-gray-200"
                          />
                          <div>
                            <h4 className="font-semibold text-gray-900">
                              {ambulance.driver}
                            </h4>
                            <p className="text-sm text-gray-600">
                              {ambulance.vehicle}
                            </p>
                            <div className="flex items-center space-x-2 text-sm">
                              <Star className="h-3 w-3 text-yellow-500" />
                              <span>{ambulance.rating}</span>
                              <span className="text-gray-400">•</span>
                              <span className="font-medium">
                                {ambulance.id}
                              </span>
                            </div>
                          </div>
                        </div>
                        <Badge className={getStatusColor(ambulance.status)}>
                          {ambulance.status}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-3 text-sm">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-gray-500" />
                          <span>{ambulance.distance} away</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Timer className="h-4 w-4 text-gray-500" />
                          <span>ETA: {ambulance.eta}</span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <p className="text-sm font-medium text-gray-700 mb-1">
                          Medical Equipment:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {ambulance.equipment.map((item, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="text-xs"
                            >
                              {item}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div className="text-lg font-bold text-green-600">
                          {ambulance.price}
                        </div>
                        <div className="flex space-x-2">
                          <Button
                            size="sm"
                            variant="outline"
                            disabled={ambulance.status !== "available"}
                          >
                            <Phone className="h-3 w-3 mr-1" />
                            Call
                          </Button>
                          <Button
                            size="sm"
                            onClick={() => handleBookAmbulance(ambulance)}
                            disabled={
                              ambulance.status !== "available" ||
                              bookingStatus === "booking"
                            }
                            className="bg-orange-600 hover:bg-orange-700"
                          >
                            {bookingStatus === "booking" ? (
                              <>
                                <Timer className="h-3 w-3 mr-1 animate-spin" />
                                Booking...
                              </>
                            ) : (
                              <>
                                <Calendar className="h-3 w-3 mr-1" />
                                Book Now
                              </>
                            )}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Map Section */}
              <div className="lg:col-span-1">
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg">Live Map View</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="bg-gray-100 rounded-lg h-64 lg:h-96 flex items-center justify-center relative overflow-hidden">
                      <img
                        src="/placeholder.svg?height=400&width=300"
                        alt="Ambulance locations map"
                        className="w-full h-full object-cover opacity-70"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <div className="text-center text-white">
                          <MapPin className="h-8 w-8 mx-auto mb-2" />
                          <p className="font-semibold">Your Location</p>
                          <div className="flex items-center justify-center mt-2 space-x-1">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                          </div>
                          <p className="text-xs mt-1">Nearby Ambulances</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        <span>Your Location</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span>Available Ambulances</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <div className="w-3 h-3 bg-gray-500 rounded-full"></div>
                        <span>Busy Ambulances</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Main Content Tabs */}
        <Tabs defaultValue="contacts" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="contacts">Contacts</TabsTrigger>
            <TabsTrigger value="locations">Locations</TabsTrigger>
            <TabsTrigger value="blood">Blood Bank</TabsTrigger>
            <TabsTrigger value="guides">First Aid</TabsTrigger>
            <TabsTrigger value="doctors">Doctors</TabsTrigger>
          </TabsList>

          {/* Emergency Contacts */}
          <TabsContent value="contacts" className="space-y-4">
            <Card className="overflow-hidden">
              <div className="h-48 bg-gradient-to-r from-red-500 to-red-600 relative">
                <img
                  src="/placeholder.svg?height=192&width=800"
                  alt="Emergency response team"
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-red-600/40"></div>
                <div className="absolute bottom-4 left-6 text-white">
                  <h2 className="text-2xl font-bold flex items-center">
                    <Phone className="h-6 w-6 mr-3" />
                    Emergency Contacts
                  </h2>
                  <p className="text-red-100">
                    Quick access to emergency services
                  </p>
                </div>
              </div>

              <CardContent className="p-6 space-y-4">
                {emergencyContacts.map((contact, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <img
                        src="/placeholder.svg?height=50&width=50"
                        alt={`${contact.name} icon`}
                        className="h-12 w-12 rounded-full border-2 border-gray-200"
                      />
                      <div>
                        <h4 className="font-medium text-gray-900">
                          {contact.name}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {contact.number}
                        </p>
                      </div>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <Phone className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <MessageCircle className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Nearby Locations */}
          <TabsContent value="locations" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Hospitals */}
              <Card className="overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-red-500 to-pink-500 relative">
                  <img
                    src="/placeholder.svg?height=128&width=400"
                    alt="Hospital building"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-red-500/30"></div>
                  <div className="absolute bottom-2 left-4 text-white">
                    <h3 className="font-bold flex items-center">
                      <Hospital className="h-5 w-5 mr-2" />
                      Nearby Hospitals
                    </h3>
                  </div>
                </div>
                <CardContent className="p-4 space-y-3">
                  {nearbyHospitals.map((hospital, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src="/placeholder.svg?height=40&width=40"
                          alt="Hospital icon"
                          className="h-10 w-10 rounded-full"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {hospital.name}
                          </h4>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <MapPin className="h-3 w-3" />
                            <span>{hospital.distance}</span>
                            <div className="flex items-center">
                              <Star className="h-3 w-3 text-yellow-500 mr-1" />
                              <span>{hospital.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <Button
                          size="sm"
                          className="bg-red-600 hover:bg-red-700"
                        >
                          <Navigation className="h-3 w-3 mr-1" />
                          Navigate
                        </Button>
                        {hospital.emergency && (
                          <Badge variant="destructive" className="text-xs">
                            24/7 ER
                          </Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Pharmacies */}
              <Card className="overflow-hidden">
                <div className="h-32 bg-gradient-to-r from-blue-500 to-cyan-500 relative">
                  <img
                    src="/placeholder.svg?height=128&width=400"
                    alt="Pharmacy store"
                    className="w-full h-full object-cover opacity-40"
                  />
                  <div className="absolute inset-0 bg-blue-500/30"></div>
                  <div className="absolute bottom-2 left-4 text-white">
                    <h3 className="font-bold flex items-center">
                      <Pill className="h-5 w-5 mr-2" />
                      Nearby Pharmacies
                    </h3>
                  </div>
                </div>
                <CardContent className="p-4 space-y-3">
                  {nearbyPharmacies.map((pharmacy, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 border rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-3">
                        <img
                          src="/placeholder.svg?height=40&width=40"
                          alt="Pharmacy icon"
                          className="h-10 w-10 rounded-full"
                        />
                        <div>
                          <h4 className="font-medium text-gray-900">
                            {pharmacy.name}
                          </h4>
                          <div className="flex items-center space-x-2 text-sm text-gray-600">
                            <MapPin className="h-3 w-3" />
                            <span>{pharmacy.distance}</span>
                            <Clock className="h-3 w-3 ml-2" />
                            <span>{pharmacy.hours}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-1">
                        <Button size="sm" variant="outline">
                          <Navigation className="h-3 w-3 mr-1" />
                          Navigate
                        </Button>
                        <Badge
                          variant={pharmacy.available ? "default" : "secondary"}
                          className="text-xs"
                        >
                          {pharmacy.available ? "Open" : "Closed"}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Map Placeholder */}
            <Card className="overflow-hidden">
              <div className="h-16 bg-gradient-to-r from-green-500 to-teal-500 relative">
                <img
                  src="/placeholder.svg?height=64&width=800"
                  alt="Map navigation"
                  className="w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-green-500/30"></div>
                <div className="absolute bottom-2 left-4 text-white">
                  <h3 className="font-bold">Emergency Services Map</h3>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center relative overflow-hidden">
                  <img
                    src="/placeholder.svg?height=256&width=600"
                    alt="Interactive emergency services map"
                    className="w-full h-full object-cover opacity-50"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <div className="text-center text-white">
                      <MapPin className="h-12 w-12 mx-auto mb-2" />
                      <p className="font-semibold">
                        Interactive Emergency Services Map
                      </p>
                      <p className="text-sm mt-1">
                        Your location and real-time directions
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Blood Bank */}
          <TabsContent value="blood" className="space-y-4">
            <Card className="overflow-hidden">
              <div className="h-48 bg-gradient-to-r from-red-600 to-red-700 relative">
                <img
                  src="/placeholder.svg?height=192&width=800"
                  alt="Blood donation center"
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-red-600/40"></div>
                <div className="absolute bottom-4 left-6 text-white">
                  <h2 className="text-2xl font-bold flex items-center">
                    <Droplets className="h-6 w-6 mr-3" />
                    Blood Bank Locator & Donor Matching
                  </h2>
                  <p className="text-red-100">
                    Find blood banks and connect with donors
                  </p>
                </div>
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Search by blood type (e.g., O+, A-, AB+)"
                    value={selectedBloodType}
                    onChange={(e) => setSelectedBloodType(e.target.value)}
                  />
                  <Button>
                    <Search className="h-4 w-4" />
                  </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-4">
                  {["O+", "O-", "A+", "A-", "B+", "B-", "AB+", "AB-"].map(
                    (type) => (
                      <Button
                        key={type}
                        variant={
                          selectedBloodType === type ? "default" : "outline"
                        }
                        size="sm"
                        onClick={() => setSelectedBloodType(type)}
                        className="h-12"
                      >
                        <Droplets className="h-4 w-4 mr-1" />
                        {type}
                      </Button>
                    )
                  )}
                </div>

                <div className="space-y-4">
                  {bloodBanks.map((bank, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <img
                            src="/placeholder.svg?height=50&width=50"
                            alt="Blood bank icon"
                            className="h-12 w-12 rounded-full border-2 border-red-200"
                          />
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {bank.name}
                            </h4>
                            <div className="flex items-center text-sm text-gray-600">
                              <MapPin className="h-3 w-3 mr-1" />
                              {bank.distance}
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1 mb-3">
                        {bank.bloodTypes.map((type, typeIndex) => (
                          <Badge
                            key={typeIndex}
                            variant={
                              bank.urgent.includes(type)
                                ? "destructive"
                                : "secondary"
                            }
                            className="text-xs"
                          >
                            {type} {bank.urgent.includes(type) && "⚠"}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          className="bg-red-600 hover:bg-red-700"
                        >
                          <Phone className="h-3 w-3 mr-1" />
                          Call
                        </Button>
                        <Button size="sm" variant="outline">
                          <Navigation className="h-3 w-3 mr-1" />
                          Navigate
                        </Button>
                        <Button size="sm" variant="outline">
                          <Users className="h-3 w-3 mr-1" />
                          Find Donors
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* First Aid Guides */}
          {/* First Aid Guides */}
          <TabsContent value="guides" className="space-y-4">
            <Card className="overflow-hidden">
              <div className="h-32 bg-gradient-to-r from-green-600 to-emerald-600 relative">
                <img
                  src="/placeholder.svg?height=128&width=800"
                  alt="First aid medical supplies"
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-green-600/40"></div>
                <div className="absolute bottom-4 left-6 text-white">
                  <h2 className="text-xl font-bold flex items-center">
                    <BookOpen className="h-5 w-5 mr-2" />
                    First Aid & Emergency Guides
                  </h2>
                  <p className="text-green-100">
                    Step-by-step emergency response guides
                  </p>
                </div>
              </div>

              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {firstAidGuides.map((guide, index) => (
                    <Card
                      key={index}
                      className={`cursor-pointer hover:shadow-lg transition-shadow overflow-hidden ${
                        guide.urgent
                          ? "border-red-200 bg-red-50"
                          : "border-gray-200"
                      }`}
                    >
                      <div className="h-32 relative">
                        <img
                          src={guide.image || "/placeholder.svg"}
                          alt={guide.title}
                          className="w-full h-full object-cover"
                        />
                        <div
                          className={`absolute inset-0 ${
                            guide.urgent ? "bg-red-500/20" : "bg-blue-500/20"
                          }`}
                        ></div>
                        {guide.urgent && (
                          <Badge
                            variant="destructive"
                            className="absolute top-2 right-2 text-xs flex items-center"
                          >
                            <AlertTriangle className="h-3 w-3 mr-1" />
                            Urgent
                          </Badge>
                        )}
                      </div>

                      <div className="p-4">
                        <h4 className="font-medium text-gray-900 mb-2">
                          {guide.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-3">
                          {guide.description}
                        </p>
                        <Button
                          size="sm"
                          variant="outline"
                          className="w-full bg-transparent"
                        >
                          <BookOpen className="h-3 w-3 mr-1" />
                          View Guide
                        </Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Emergency Doctors */}
          <TabsContent value="doctors" className="space-y-4">
            <Card className="overflow-hidden">
              <div className="h-48 bg-gradient-to-r from-blue-600 to-indigo-600 relative">
                <img
                  src="/placeholder.svg?height=192&width=800"
                  alt="Emergency medical professionals"
                  className="w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-blue-600/40"></div>
                <div className="absolute bottom-4 left-6 text-white">
                  <h2 className="text-2xl font-bold flex items-center">
                    <Users className="h-6 w-6 mr-3" />
                    Emergency Doctor Contact
                  </h2>
                  <p className="text-blue-100">
                    Connect with emergency medical professionals
                  </p>
                </div>
              </div>
              <CardContent className="p-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-green-200 bg-green-50 overflow-hidden">
                    <div className="h-24 bg-gradient-to-r from-green-400 to-green-500 relative">
                      <img
                        src="/placeholder.svg?height=96&width=300"
                        alt="Emergency call center"
                        className="w-full h-full object-cover opacity-40"
                      />
                    </div>
                    <CardContent className="p-4 text-center">
                      <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-3 -mt-8 relative z-10 border-2 border-white">
                        <Phone className="h-6 w-6 text-green-600" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Emergency Call
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Speak directly with an emergency physician
                      </p>
                      <Button className="w-full bg-green-600 hover:bg-green-700">
                        <Phone className="h-4 w-4 mr-2" />
                        Call Now
                      </Button>
                      <p className="text-xs text-gray-500 mt-2">
                        Available 24/7
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-blue-200 bg-blue-50 overflow-hidden">
                    <div className="h-24 bg-gradient-to-r from-blue-400 to-blue-500 relative">
                      <img
                        src="/placeholder.svg?height=96&width=300"
                        alt="Medical chat support"
                        className="w-full h-full object-cover opacity-40"
                      />
                    </div>
                    <CardContent className="p-4 text-center">
                      <div className="bg-blue-100 p-3 rounded-full w-fit mx-auto mb-3 -mt-8 relative z-10 border-2 border-white">
                        <MessageCircle className="h-6 w-6 text-blue-600" />
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">
                        Emergency Chat
                      </h3>
                      <p className="text-sm text-gray-600 mb-4">
                        Text chat with medical professionals
                      </p>
                      <Button className="w-full bg-blue-600 hover:bg-blue-700">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Start Chat
                      </Button>
                      <p className="text-xs text-gray-500 mt-2">
                        Response within 2 minutes
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="overflow-hidden">
                  <div className="h-20 bg-gradient-to-r from-yellow-400 to-orange-400 relative">
                    <img
                      src="/placeholder.svg?height=80&width=600"
                      alt="AI medical assessment"
                      className="w-full h-full object-cover opacity-40"
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="bg-yellow-100 p-3 rounded-full border-2 border-white -mt-8 relative z-10">
                          <Shield className="h-6 w-6 text-yellow-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-gray-900">
                            Medical Emergency Assessment
                          </h4>
                          <p className="text-sm text-gray-600">
                            AI-powered triage and guidance system
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="outline"
                        className="bg-yellow-50 border-yellow-200 hover:bg-yellow-100"
                      >
                        Start Assessment
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
          

    </div>
</Layout>
  );
}
