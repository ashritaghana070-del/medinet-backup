import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../ui/card";
import { Button } from "../../../../ui/button";
import { Input } from "../../../../ui/input";
import { Label } from "../../../../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../ui/select";
import { Textarea } from "../../../../ui/textarea";
import { useToast } from "../../../../hooks/use-toast";
import { Droplets, AlertTriangle, HeartPulse, CalendarClock, User, Phone, Mail, MapPin } from "lucide-react";
import { Badge } from "../../../../ui/badge";

const BloodRequest = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    patientName: "",
    contactName: "",
    contactPhone: "",
    contactEmail: "",
    bloodType: "",
    unitsRequired: "",
    hospital: "",
    urgency: "",
    diagnosis: "",
    additionalInfo: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Request Submitted!",
      description: "Your blood request has been received. Our team will contact you soon.",
    });
    
    setFormData({
      patientName: "",
      contactName: "",
      contactPhone: "",
      contactEmail: "",
      bloodType: "",
      unitsRequired: "",
      hospital: "",
      urgency: "",
      diagnosis: "",
      additionalInfo: ""
    });
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-red-50 to-white" id="request">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="relative inline-block mb-6">
            <div className="absolute -inset-4 bg-red-100 rounded-full opacity-20 animate-pulse" />
            <Droplets className="mx-auto h-16 w-16 text-medical-red" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Request <span className="text-medical-red">Blood</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Need blood urgently? Submit your request and we'll help you find matching donors immediately.
          </p>
        </div>

        <Card className="shadow-2xl border-0">
          <CardHeader className="bg-medical-red text-white rounded-t-lg">
            <CardTitle className="text-2xl flex items-center justify-center gap-3">
              <AlertTriangle className="h-8 w-8" />
              Blood Request Form
              <Badge variant="secondary" className="bg-white text-medical-red">
                URGENT
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Patient Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-medical-blue">
                    <User className="h-5 w-5" /> Patient Information
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="patientName">Full Name *</Label>
                      <Input
                        id="patientName"
                        required
                        value={formData.patientName}
                        onChange={(e) => setFormData({...formData, patientName: e.target.value})}
                        placeholder="Patient's full name"
                        className="focus:ring-2 focus:ring-medical-blue"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="diagnosis">Medical Condition</Label>
                      <Input
                        id="diagnosis"
                        value={formData.diagnosis}
                        onChange={(e) => setFormData({...formData, diagnosis: e.target.value})}
                        placeholder="Diagnosis or medical condition"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-medical-blue">
                    <Phone className="h-5 w-5" /> Contact Information
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="contactName">Your Name *</Label>
                      <Input
                        id="contactName"
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData({...formData, contactName: e.target.value})}
                        placeholder="Your full name"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactPhone">Phone Number *</Label>
                      <Input
                        id="contactPhone"
                        required
                        value={formData.contactPhone}
                        onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                        placeholder="Your contact number"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contactEmail">Email *</Label>
                      <Input
                        id="contactEmail"
                        type="email"
                        required
                        value={formData.contactEmail}
                        onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                        placeholder="Your email address"
                      />
                    </div>
                  </div>
                </div>

                {/* Blood Requirements */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-medical-blue">
                    <Droplets className="h-5 w-5" /> Blood Requirements
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="bloodType">Blood Type *</Label>
                      <Select 
                        onValueChange={(value) => setFormData({...formData, bloodType: value})}
                        value={formData.bloodType}
                      >
                        <SelectTrigger className="focus:ring-2 focus:ring-medical-blue">
                          <SelectValue placeholder="Select blood type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="A+">A+</SelectItem>
                          <SelectItem value="A-">A-</SelectItem>
                          <SelectItem value="B+">B+</SelectItem>
                          <SelectItem value="B-">B-</SelectItem>
                          <SelectItem value="AB+">AB+</SelectItem>
                          <SelectItem value="AB-">AB-</SelectItem>
                          <SelectItem value="O+">O+</SelectItem>
                          <SelectItem value="O-">O-</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unitsRequired">Units Needed *</Label>
                      <Input
                        id="unitsRequired"
                        type="number"
                        required
                        min="1"
                        max="10"
                        value={formData.unitsRequired}
                        onChange={(e) => setFormData({...formData, unitsRequired: e.target.value})}
                        placeholder="Number of units"
                      />
                    </div>
                  </div>
                </div>

                {/* Hospital & Urgency */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2 text-medical-blue">
                    <MapPin className="h-5 w-5" /> Hospital Details
                  </h3>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="hospital">Hospital Name *</Label>
                      <Input
                        id="hospital"
                        required
                        value={formData.hospital}
                        onChange={(e) => setFormData({...formData, hospital: e.target.value})}
                        placeholder="Hospital or medical center"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="urgency">Urgency Level *</Label>
                      <Select 
                        onValueChange={(value) => setFormData({...formData, urgency: value})}
                        value={formData.urgency}
                      >
                        <SelectTrigger className="focus:ring-2 focus:ring-medical-blue">
                          <SelectValue placeholder="Select urgency" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="critical" className="text-red-600">
                            <div className="flex items-center gap-2">
                              <AlertTriangle className="h-4 w-4" /> Critical (Within 24 hours)
                            </div>
                          </SelectItem>
                          <SelectItem value="urgent" className="text-orange-600">
                            <div className="flex items-center gap-2">
                              <HeartPulse className="h-4 w-4" /> Urgent (Within 48 hours)
                            </div>
                          </SelectItem>
                          <SelectItem value="moderate" className="text-yellow-600">
                            <div className="flex items-center gap-2">
                              <CalendarClock className="h-4 w-4" /> Moderate (Within a week)
                            </div>
                          </SelectItem>
                          <SelectItem value="planned">
                            Planned (Scheduled surgery)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-medical-blue">
                  Additional Information
                </h3>
                <Textarea
                  id="additionalInfo"
                  value={formData.additionalInfo}
                  onChange={(e) => setFormData({...formData, additionalInfo: e.target.value})}
                  placeholder="Any other important details we should know"
                  rows={4}
                  className="focus:ring-2 focus:ring-medical-blue"
                />
              </div>

              <Button 
                type="submit" 
                className="w-full bg-medical-red hover:bg-red-700 text-white py-6 text-lg shadow-lg transform transition-all hover:-translate-y-1"
              >
                Submit Blood Request
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default BloodRequest;