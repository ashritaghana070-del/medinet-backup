import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import AnimatedCard from '../doctor/AnimatedCard';
import Navbar from '../doctor/doctor-navbar';
import Footer from '../doctor/Doctor-footer';
import VoiceAssistant from '../patient/chatbot/VoiceAssistant';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../../ui/card';
import { Button } from '../../ui/button';
import { Plus, Edit, Trash2, Star, Clock, Users, DollarSign, TrendingUp, Lightbulb, BarChart3, Calendar, Package, CreditCard, Video, FileText, Stethoscope, Mic, Filter, SortAsc, SortDesc } from 'lucide-react';
import { Input } from '../../ui/input';
import { Label } from '../../ui/label';
import { Textarea } from '../../ui/textarea';
import { Badge } from '../../ui/badge';
import { Progress } from '../../ui/progress';
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../../ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '../../ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { toast } from '../../ui/use-toast';

const ServicesPage = () => {
  const [activeTab, setActiveTab] = useState('consultation');
  const [isAddingService, setIsAddingService] = useState(false);
  const [availability, setAvailability] = useState('Available');
  const [queue, setQueue] = useState([]);
  const [reports, setReports] = useState([]);
  const [patientInsights, setPatientInsights] = useState([]);
  const [newService, setNewService] = useState({
    name: '',
    description: '',
    price: '',
    duration: '',
    type: 'consultation'
  });
  const [voiceRecording, setVoiceRecording] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');
  const [reportFilter, setReportFilter] = useState('all');
  const [insightSort, setInsightSort] = useState('risk-desc');
  const [dismissedSuggestions, setDismissedSuggestions] = useState<string[]>([]);

  const servicesData = {
    consultation: [
      {
        title: "General Consultation",
        description: "Comprehensive patient evaluation and treatment planning",
        icon: "🩺",
        duration: "30-45 min"
      },
      {
        title: "Specialty Consultation",
        description: "Expert evaluation for specific medical conditions",
        icon: "👨‍⚕️",
        duration: "45-60 min"
      },
      {
        title: "Follow-up Visit",
        description: "Progress evaluation and treatment adjustment",
        icon: "📅",
        duration: "15-30 min"
      }
    ],
    diagnostics: [
      {
        title: "Lab Test Orders",
        description: "Comprehensive laboratory test ordering and results management",
        icon: "🧪",
        duration: "5 min"
      },
      {
        title: "Imaging Orders",
        description: "Radiology and other imaging service coordination",
        icon: "📷",
        duration: "5 min"
      },
      {
        title: "Diagnostic Review",
        description: "Expert analysis of test results and imaging",
        icon: "🔍",
        duration: "15-30 min"
      }
    ],
    treatment: [
      {
        title: "Prescription Management",
        description: "Electronic prescribing with drug interaction checks",
        icon: "💊",
        duration: "5 min"
      },
      {
        title: "Procedure Coordination",
        description: "Scheduling and preparation for medical procedures",
        icon: "🏥",
        duration: "10-15 min"
      },
      {
        title: "Therapy Planning",
        description: "Development of comprehensive treatment plans",
        icon: "📝",
        duration: "20-30 min"
      }
    ]
  };

  const tabs = [
    { id: 'consultation', label: 'Consultation' },
    { id: 'diagnostics', label: 'Diagnostics' },
    { id: 'treatment', label: 'Treatment' }
  ];

  const [services, setServices] = useState([
    {
      id: 1,
      name: "General Consultation",
      description: "Initial patient evaluation and diagnosis",
      category: "Consultation",
      price: 150,
      duration: 30,
      bookings: 24,
      rating: 4.8,
      revenue: 3600
    },
    {
      id: 2,
      name: "Follow-up Visit",
      description: "Progress check and treatment adjustment",
      category: "Consultation",
      price: 100,
      duration: 15,
      bookings: 18,
      rating: 4.7,
      revenue: 1800
    }
  ]);

  const trendingServices = [
    { name: "Telemedicine", growth: "+32%", demand: 78 },
    { name: "Annual Physical", growth: "+18%", demand: 65 },
    { name: "Mental Health", growth: "+45%", demand: 82 }
  ];

  const aiSuggestions = [
    {
      id: '1',
      title: "Add Weekend Availability",
      reason: "65% of your specialty's bookings occur on weekends",
      priority: "high",
      icon: Calendar
    },
    {
      id: '2',
      title: "Offer Package Deals",
      reason: "Patients in your area frequently book multiple services",
      priority: "medium",
      icon: Package
    },
    {
      id: '3',
      title: "Add Online Payment",
      reason: "Increase conversion by 28% with online payments",
      priority: "low",
      icon: CreditCard
    }
  ];

  const mockQueue = [
    { id: 1, name: "John Doe", time: "10:30 AM", status: "Waiting", priority: "low" },
    { id: 2, name: "Jane Smith", time: "11:00 AM", status: "Waiting", priority: "high" },
    { id: 3, name: "Alice Johnson", time: "11:30 AM", status: "Waiting", priority: "medium" }
  ];

  const mockReports = [
    { id: 1, patient: "John Doe", type: "Lab Test", date: "2025-09-20", highlights: ["High cholesterol detected"], status: "critical" },
    { id: 2, patient: "Jane Smith", type: "X-Ray", date: "2025-09-19", highlights: ["Normal findings"], status: "normal" },
    { id: 3, patient: "Alice Johnson", type: "Blood Test", date: "2025-09-18", highlights: ["Low iron levels"], status: "warning" }
  ];

  const mockInsights = [
    { id: 1, patient: "John Doe", symptoms: ["Fatigue", "Headache"], risk: "Moderate", lastUpdated: "2025-09-21" },
    { id: 2, patient: "Jane Smith", symptoms: ["Cough", "Fever"], risk: "High", lastUpdated: "2025-09-21" },
    { id: 3, patient: "Alice Johnson", symptoms: ["Back Pain"], risk: "Low", lastUpdated: "2025-09-20" }
  ];

  useEffect(() => {
    setQueue(mockQueue);
    setReports(mockReports);
    setPatientInsights(mockInsights);

    // Simulate real-time queue updates
    const interval = setInterval(() => {
      setQueue(prev => [...prev].sort(() => Math.random() - 0.5)); // Shuffle for demo
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const handleAddService = () => {
    if (!newService.name || !newService.description || !newService.price || !newService.duration) {
      toast({
        title: "Error",
        description: "Please fill in all required fields.",
        variant: "destructive"
      });
      return;
    }

    const newServiceObj = {
      id: services.length + 1,
      name: newService.name,
      description: newService.description,
      category: newService.type.charAt(0).toUpperCase() + newService.type.slice(1),
      price: parseFloat(newService.price),
      duration: parseInt(newService.duration),
      bookings: 0,
      rating: 0,
      revenue: 0
    };
    setServices([...services, newServiceObj]);
    setNewService({ name: '', description: '', price: '', duration: '', type: 'consultation' });
    setIsAddingService(false);
    toast({
      title: "Service Added",
      description: `${newServiceObj.name} has been successfully added.`,
    });
  };

  const deleteService = (id: number) => {
    setServices(services.filter(service => service.id !== id));
    toast({
      title: "Service Deleted",
      description: "The service has been successfully removed.",
      variant: "destructive"
    });
  };

  const handleAvailabilityChange = (status: string) => {
    setAvailability(status);
    toast({
      title: "Status Updated",
      description: `Your availability is now set to ${status}.`,
    });
  };

  const handleStartConsultation = (patientId: number) => {
    setQueue(queue.map(patient => 
      patient.id === patientId ? { ...patient, status: "In Progress" } : patient
    ));
    toast({
      title: "Consultation Started",
      description: `Starting virtual consultation with patient ${patientId}.`,
    });
  };

  const handleDictateNote = () => {
    setVoiceRecording(!voiceRecording);
    if (!voiceRecording) {
      // Simulate voice recording start
      toast({
        title: "Recording Started",
        description: "Speak clearly to record your consultation note."
      });
      setTimeout(() => {
        setVoiceNote("Sample transcribed note: Patient reports persistent cough and fever for 3 days.");
        setVoiceRecording(false);
        toast({
          title: "Voice Note Recorded",
          description: "Your consultation note has been converted to text and saved."
        });
      }, 3000);
    }
  };

  const dismissSuggestion = (id: string) => {
    setDismissedSuggestions([...dismissedSuggestions, id]);
    toast({
      title: "Suggestion Dismissed",
      description: "The suggestion has been removed."
    });
  };

  const filteredReports = reports.filter(report => 
    reportFilter === 'all' || report.status === reportFilter
  );

  const sortedInsights = [...patientInsights].sort((a, b) => {
    if (insightSort === 'risk-desc') {
      const riskOrder = { High: 3, Moderate: 2, Low: 1 };
      return riskOrder[b.risk] - riskOrder[a.risk];
    } else if (insightSort === 'risk-asc') {
      const riskOrder = { High: 3, Moderate: 2, Low: 1 };
      return riskOrder[a.risk] - riskOrder[b.risk];
    }
    return 0;
  });

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-gray-50 to-gray-100">
      <VoiceAssistant />
      <Navbar />

      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-blue-900 to-indigo-800 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-[url('/medical-pattern.png')] opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-orange-400">
                Advanced Medical Services
              </span>
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto font-light">
              Cutting-edge healthcare solutions powered by AI for seamless patient care
            </p>
            <Button className="mt-6 bg-yellow-400 text-blue-900 hover:bg-yellow-500 font-semibold text-lg px-6 py-3">
              Explore All Services
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Availability Status */}
      <section className="py-6 bg-white/90 backdrop-blur-sm shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Stethoscope className="h-6 w-6 text-blue-600" />
            <span className="text-lg font-semibold">Doctor Status:</span>
            <Badge
              variant={availability === 'Available' ? 'success' : availability === 'Busy' ? 'warning' : 'destructive'}
              className="text-sm px-3 py-1"
            >
              {availability}
            </Badge>
          </div>
          <Select value={availability} onValueChange={handleAvailabilityChange}>
            <SelectTrigger className="w-40 border-gray-300 focus:ring-blue-500">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Available">Available</SelectItem>
              <SelectItem value="Busy">Busy</SelectItem>
              <SelectItem value="Offline">Offline</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-4 gap-8">
          {/* Left Column: Services & Queue */}
          <div className="lg:col-span-3 space-y-8">
            {/* Services Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-white/90 backdrop-blur-sm rounded-xl p-1">
                {tabs.map((tab) => (
                  <TabsTrigger
                    key={tab.id}
                    value={tab.id}
                    className="relative py-3 text-sm font-medium transition-all duration-300 data-[state=active]:bg-gradient-to-r data-[state=active]:from-indigo-500 data-[state=active]:to-blue-600 data-[state=active]:text-white rounded-lg"
                  >
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              <TabsContent value={activeTab}>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                  <AnimatePresence>
                    {servicesData[activeTab].map((service, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.4, delay: index * 0.1 }}
                      >
                        <AnimatedCard
                          title={service.title}
                          description={service.description}
                          icon={service.icon}
                          bgColor="bg-white"
                          textColor="text-gray-800"
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </TabsContent>
            </Tabs>

            {/* Services Management */}
            <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle className="flex items-center text-2xl">
                      <BarChart3 className="h-6 w-6 mr-2 text-blue-600" />
                      Service Management
                    </CardTitle>
                    <CardDescription>Manage your medical services and pricing</CardDescription>
                  </div>
                  <Dialog open={isAddingService} onOpenChange={setIsAddingService}>
                    <DialogTrigger asChild>
                      <Button className="bg-blue-600 hover:bg-blue-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Service
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[500px]">
                      <DialogHeader>
                        <DialogTitle>Add New Service</DialogTitle>
                        <DialogDescription>Create a new medical service offering</DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4 py-4">
                        <div>
                          <Label htmlFor="name">Service Name</Label>
                          <Input
                            id="name"
                            value={newService.name}
                            onChange={(e) => setNewService({ ...newService, name: e.target.value })}
                            placeholder="e.g., Cardiology Consultation"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="description">Description</Label>
                          <Textarea
                            id="description"
                            value={newService.description}
                            onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                            placeholder="Brief description of the service"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="type">Category</Label>
                          <Select
                            value={newService.type}
                            onValueChange={(value) => setNewService({ ...newService, type: value })}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              {tabs.map((tab) => (
                                <SelectItem key={tab.id} value={tab.id}>
                                  {tab.label}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="price">Price ($)</Label>
                            <Input
                              id="price"
                              type="number"
                              value={newService.price}
                              onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                              placeholder="150"
                              required
                            />
                          </div>
                          <div>
                            <Label htmlFor="duration">Duration (min)</Label>
                            <Input
                              id="duration"
                              type="number"
                              value={newService.duration}
                              onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                              placeholder="30"
                              required
                            />
                          </div>
                        </div>
                        <Button onClick={handleAddService} className="w-full bg-blue-600 hover:bg-blue-700">
                          Add Service
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {services.map((service, index) => (
                    <motion.div
                      key={service.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="p-6 rounded-lg border border-gray-200 bg-gray-50 hover:shadow-xl transition-all duration-300 hover:scale-[1.01]"
                    >
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold">{service.name}</h3>
                            <Badge variant="outline" className="text-xs">{service.category}</Badge>
                            {service.rating > 0 && (
                              <div className="flex items-center">
                                <Star className="h-4 w-4 text-amber-500 fill-current" />
                                <span className="text-sm ml-1">{service.rating}</span>
                              </div>
                            )}
                          </div>
                          <p className="text-gray-600 text-sm mb-3">{service.description}</p>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="flex items-center">
                              <DollarSign className="h-4 w-4 text-green-600 mr-1" />
                              <span className="font-medium">${service.price}</span>
                            </div>
                            <div className="flex items-center">
                              <Clock className="h-4 w-4 text-blue-600 mr-1" />
                              <span>{service.duration} min</span>
                            </div>
                            <div className="flex items-center">
                              <Users className="h-4 w-4 text-purple-600 mr-1" />
                              <span>{service.bookings} bookings</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-red-600 hover:bg-red-50"
                            onClick={() => deleteService(service.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      {service.revenue > 0 && (
                        <div className="border-t pt-3">
                          <div className="flex justify-between text-sm">
                            <span className="text-gray-600">Revenue Generated</span>
                            <span className="font-semibold text-green-600">${service.revenue.toLocaleString()}</span>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Smart Queue Management */}
            <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Users className="h-6 w-6 mr-2 text-blue-600" />
                  Smart Queue Management
                </CardTitle>
                <CardDescription>Manage your patient queue in real-time</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {queue.map((patient, index) => (
                    <motion.div
                      key={patient.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center space-x-4">
                        <Avatar>
                          <AvatarImage src={`/placeholder-${patient.id}.jpg`} />
                          <AvatarFallback>{patient.name[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{patient.name}</p>
                          <p className="text-sm text-gray-500">Scheduled: {patient.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge
                          variant={patient.priority === 'high' ? 'destructive' : patient.priority === 'medium' ? 'warning' : 'success'}
                        >
                          {patient.priority} Priority
                        </Badge>
                        <Button
                          size="sm"
                          className="bg-blue-600 hover:bg-blue-700"
                          onClick={() => handleStartConsultation(patient.id)}
                          disabled={patient.status === 'In Progress'}
                        >
                          <Video className="h-4 w-4 mr-2" />
                          {patient.status === 'In Progress' ? 'In Call' : 'Start Call'}
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Insights & Reports */}
          <div className="space-y-6">
            {/* AI-Powered Patient Insights */}
            <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center text-2xl">
                    <Lightbulb className="h-6 w-6 mr-2 text-blue-600" />
                    Patient Insights
                  </CardTitle>
                  <Select value={insightSort} onValueChange={setInsightSort}>
                    <SelectTrigger className="w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="risk-desc">Sort: Risk (High-Low)</SelectItem>
                      <SelectItem value="risk-asc">Sort: Risk (Low-High)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <CardDescription>AI-powered pre-screened patient data</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {sortedInsights.map((insight, index) => (
                    <motion.div
                      key={insight.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="p-4 bg-gray-50 rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{insight.patient}</p>
                        <Badge
                          variant={insight.risk === 'High' ? 'destructive' : insight.risk === 'Moderate' ? 'warning' : 'success'}
                          className="text-xs"
                        >
                          {insight.risk} Risk
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">
                        Symptoms: {insight.symptoms.join(', ')}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Last Updated: {insight.lastUpdated}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* AI Report Management */}
            <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center text-2xl">
                    <FileText className="h-6 w-6 mr-2 text-blue-600" />
                    Report Management
                  </CardTitle>
                  <Select value={reportFilter} onValueChange={setReportFilter}>
                    <SelectTrigger className="w-36">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Reports</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="warning">Warning</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <CardDescription>AI-categorized patient reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {filteredReports.map((report, index) => (
                    <motion.div
                      key={report.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="p-4 bg-gray-50 rounded-lg border hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-medium">{report.patient}</p>
                        <Badge
                          variant={report.status === 'critical' ? 'destructive' : report.status === 'warning' ? 'warning' : 'success'}
                        >
                          {report.status.charAt(0).toUpperCase() + report.status.slice(1)}
                        </Badge>
                      </div>
                      <p className="text-sm text-gray-600">Type: {report.type}</p>
                      <p className="text-sm text-gray-600">Date: {report.date}</p>
                      <p className="text-sm text-gray-600">
                        Highlights: {report.highlights.join(', ')}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Voice-to-Text Notes */}
            <Card className="border-0 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Mic className="h-6 w-6 mr-2" />
                  Voice Notes
                </CardTitle>
                <CardDescription className="text-white/80">
                  Dictate consultation notes
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className={`w-full ${voiceRecording ? 'bg-red-600 hover:bg-red-700' : 'bg-white/20 hover:bg-white/30'} text-white transition-all duration-300`}
                  onClick={handleDictateNote}
                >
                  <Mic className="h-4 w-4 mr-2 animate-pulse" />
                  {voiceRecording ? 'Stop Recording' : 'Start Dictation'}
                </Button>
                {voiceNote && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-4 p-3 bg-white/10 rounded-lg"
                  >
                    <p className="text-sm">{voiceNote}</p>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="mt-2 text-white/80 hover:text-white"
                      onClick={() => setVoiceNote('')}
                    >
                      Clear Note
                    </Button>
                  </motion.div>
                )}
              </CardContent>
            </Card>

            {/* Trending Services & AI Suggestions */}
            <Card className="border-0 bg-white/90 backdrop-blur-sm shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <TrendingUp className="h-6 w-6 mr-2 text-blue-600" />
                  Trending Services
                </CardTitle>
                <CardDescription>Popular services in your specialty</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {trendingServices.map((trend, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{trend.name}</span>
                        <Badge variant="outline" className="text-green-600 border-green-200">
                          {trend.growth}
                        </Badge>
                      </div>
                      <Progress value={trend.demand} className="h-2" />
                      <div className="text-xs text-gray-500">Demand: {trend.demand}%</div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 bg-gradient-to-br from-blue-600 to-purple-600 text-white shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center text-2xl">
                  <Lightbulb className="h-6 w-6 mr-2" />
                  AI Suggestions
                </CardTitle>
                <CardDescription className="text-white/80">
                  Smart recommendations for your practice
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {aiSuggestions
                    .filter(suggestion => !dismissedSuggestions.includes(suggestion.id))
                    .sort((a, b) => {
                      const priorityOrder = { high: 3, medium: 2, low: 1 };
                      return priorityOrder[b.priority] - priorityOrder[a.priority];
                    })
                    .map((suggestion, index) => (
                      <motion.div
                        key={suggestion.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3, delay: index * 0.1 }}
                        className={`p-4 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 transition-all duration-300 ${
                          suggestion.priority === 'high' ? 'ring-2 ring-white/50' : ''
                        }`}
                      >
                        <div className="flex items-start space-x-3">
                          <div className="p-2 bg-white/20 rounded-full">
                            <suggestion.icon className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium mb-1">{suggestion.title}</h4>
                            <p className="text-sm text-white/80 mb-2">{suggestion.reason}</p>
                            <div className="flex items-center justify-between">
                              <Badge
                                variant="outline"
                                className={`text-xs border-white/30 ${
                                  suggestion.priority === 'high'
                                    ? 'text-red-200 border-red-200'
                                    : suggestion.priority === 'medium'
                                    ? 'text-amber-200 border-amber-200'
                                    : 'text-green-200 border-green-200'
                                }`}
                              >
                                {suggestion.priority} priority
                              </Badge>
                              <div className="flex space-x-2">
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-white hover:bg-white/20 text-xs"
                                  onClick={() => toast({ title: "Suggestion Applied", description: `${suggestion.title} has been applied.` })}
                                >
                                  Apply
                                </Button>
                                <Button
                                  size="sm"
                                  variant="ghost"
                                  className="text-white hover:bg-white/20 text-xs"
                                  onClick={() => dismissSuggestion(suggestion.id)}
                                >
                                  Dismiss
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ServicesPage;