import { Card, CardContent, CardHeader, CardTitle } from "../../../../ui/card";
import { Button } from "../../../../ui/button";
import { Phone, MapPin, Clock, Mail, Ambulance, AlertTriangle, HeartPulse, MessageCircle, Zap, Shield, Users, Target } from "lucide-react";
import { Badge } from "../../../../ui/badge";
import { Textarea } from "../../../../ui/textarea";
import { useState } from "react";

const EmergencyContact = () => {
  const [urgencyLevel, setUrgencyLevel] = useState("");
  const [bloodType, setBloodType] = useState("");

  const emergencyContacts = [
    {
      icon: Phone,
      title: "Emergency Hotline",
      details: "911-BLOOD • Available 24/7",
      badge: "Immediate Response",
      action: "tel:91125663",
      color: "bg-gradient-to-r from-red-500 to-red-600",
      gradient: "from-red-500 to-red-600"
    },
    {
      icon: Ambulance,
      title: "Mobile Blood Units",
      details: "5 units on standby • 30min response",
      badge: "Citywide Coverage",
      action: "/mobile-units",
      color: "bg-gradient-to-r from-orange-500 to-orange-600",
      gradient: "from-orange-500 to-orange-600"
    },
    {
      icon: MapPin,
      title: "Nearest Center",
      details: "123 Life Saver Ave • Open 24/7",
      badge: "5km away",
      action: "/locations",
      color: "bg-gradient-to-r from-blue-500 to-blue-600",
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: HeartPulse,
      title: "Critical Cases",
      details: "Priority 1 cases • Direct specialist line",
      badge: "Medical Professionals",
      action: "/critical-care",
      color: "bg-gradient-to-r from-purple-500 to-purple-600",
      gradient: "from-purple-500 to-purple-600"
    }
  ];

  const operatingHours = [
    { day: "Mon-Fri", hours: "6AM - 10PM", icon: Clock },
    { day: "Weekends", hours: "8AM - 8PM", icon: Clock },
    { day: "Emergency", hours: "24/7", highlight: true, icon: Zap }
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: "General Inquiries",
      value: "info@wellify.org",
      description: "For non-urgent questions",
      bgColor: "bg-green-50"
    },
    {
      icon: Phone,
      title: "Administration",
      value: "(555) 123-SAVE",
      description: "Office hours only",
      bgColor: "bg-blue-50"
    },
    {
      icon: AlertTriangle,
      title: "Response Time",
      value: "Within 15 minutes",
      description: "For emergency requests",
      bgColor: "bg-red-50"
    }
  ];

  const urgencyOptions = [
    { value: "critical", label: "Critical (Immediate)", color: "text-red-500", bg: "bg-red-100" },
    { value: "urgent", label: "Urgent (Within 2 hours)", color: "text-orange-500", bg: "bg-orange-100" },
    { value: "high", label: "High (Today)", color: "text-yellow-500", bg: "bg-yellow-100" }
  ];

  const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        {/* Enhanced Header with Animation */}
        <div className="text-center mb-16 relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-64 h-64 bg-red-100 rounded-full blur-3xl opacity-20 animate-pulse"></div>
          </div>
          
          <div className="relative inline-flex items-center justify-center p-4 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl mb-6 shadow-lg transform hover:scale-105 transition-transform duration-300">
            <Ambulance className="h-10 w-10 text-white" />
          </div>
          
          
          
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce"></div>
            <p className="text-lg font-semibold text-red-600">24/7 Emergency Support</p>
            <div className="w-3 h-3 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            <span className="font-semibold text-red-600">Our rapid response system connects you with donors in minutes.</span>
          </p>
        </div>

        {/* Enhanced Contacts Grid with Hover Effects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="group relative">
              <div className={`absolute inset-0 bg-gradient-to-r ${contact.gradient} rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-300`}></div>
              <Card className="relative border-0 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 bg-white/80 backdrop-blur-sm">
                <CardHeader className="text-center pb-3">
                  <div className={`inline-flex items-center justify-center p-3 ${contact.color} rounded-xl mb-3 shadow-md`}>
                    <contact.icon className="h-7 w-7 text-white" />
                  </div>
                  <CardTitle className="text-xl font-bold text-gray-900">{contact.title}</CardTitle>
                  <Badge className={`mt-2 bg-gradient-to-r ${contact.gradient} text-white border-0 shadow-sm`}>
                    {contact.badge}
                  </Badge>
                </CardHeader>
                <CardContent className="text-center pb-5">
                  <p className="text-gray-600 mb-4 leading-relaxed">{contact.details}</p>
                  <Button className={`w-full bg-gradient-to-r ${contact.gradient} hover:shadow-lg transform hover:scale-105 transition-all duration-200 text-white font-semibold py-2.5`}>
                    Contact Now
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>

        {/* Enhanced Emergency Message Section */}
        <Card className="mb-12 border-0 shadow-xl bg-gradient-to-br from-white to-red-50 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-red-500 rounded-full -mr-16 -mt-16 opacity-10"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-red-300 rounded-full -ml-12 -mb-12 opacity-10"></div>
          
          <CardHeader className="text-center relative z-10">
            <div className="inline-flex items-center justify-center p-3 bg-red-100 rounded-full mb-3">
              <MessageCircle className="h-7 w-7 text-red-600" />
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              Send Emergency Alert
            </CardTitle>
            <p className="text-gray-600 text-lg">Broadcast urgent blood requirement to nearby donors instantly</p>
          </CardHeader>
          
          <CardContent className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-3 block flex items-center gap-2">
                  <Target className="h-4 w-4 text-red-500" />
                  Blood Type Required
                </label>
                <select 
                  value={bloodType}
                  onChange={(e) => setBloodType(e.target.value)}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-300 transition-all duration-200 bg-white shadow-sm"
                >
                  <option value="">Select Blood Type</option>
                  {bloodTypes.map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="text-sm font-semibold text-gray-700 mb-3 block flex items-center gap-2">
                  <Zap className="h-4 w-4 text-orange-500" />
                  Urgency Level
                </label>
                <select 
                  value={urgencyLevel}
                  onChange={(e) => setUrgencyLevel(e.target.value)}
                  className="w-full p-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-300 transition-all duration-200 bg-white shadow-sm"
                >
                  <option value="">Select Urgency</option>
                  {urgencyOptions.map(option => (
                    <option key={option.value} value={option.value} className={`${option.color}`}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-3 block flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-red-500" />
                Emergency Details
              </label>
              <Textarea 
                placeholder="Describe the emergency situation, required blood type, quantity, hospital location, and contact information..."
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-red-500 focus:border-red-300 transition-all duration-200 min-h-[120px] resize-none shadow-sm"
                maxLength={500}
              />
              <div className="flex justify-between items-center mt-2 text-sm text-gray-500">
                <span>Include all necessary details for quick response</span>
                <span>500 characters max</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <Button className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white flex-1 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 font-semibold">
                <MessageCircle className="mr-3 h-5 w-5" />
                Send Alert to Matching Donors
              </Button>
              <Button variant="outline" className="border-2 border-gray-300 text-gray-700 py-3 rounded-xl hover:border-gray-400 hover:bg-gray-50 transition-all duration-200 font-medium">
                Save as Draft
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Enhanced Info Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Operating Hours */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-white overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Clock className="h-6 w-6" />
                Operating Hours
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ul className="divide-y divide-gray-100">
                {operatingHours.map((item, index) => (
                  <li 
                    key={index}
                    className={`flex justify-between items-center py-4 px-6 transition-all duration-200 hover:bg-blue-50 ${
                      item.highlight ? "bg-red-50 border-l-4 border-l-red-500" : ""
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon className={`h-5 w-5 ${item.highlight ? "text-red-500" : "text-blue-500"}`} />
                      <span className={`font-semibold ${item.highlight ? "text-red-700" : "text-gray-700"}`}>
                        {item.day}
                      </span>
                    </div>
                    <span className={`font-bold text-lg ${item.highlight ? "text-red-600" : "text-blue-600"}`}>
                      {item.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-white overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-green-500 to-green-600 text-white pb-4">
              <CardTitle className="flex items-center gap-3 text-xl">
                <Users className="h-6 w-6" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-gray-100">
                {contactInfo.map((info, index) => (
                  <div key={index} className={`p-4 transition-all duration-200 hover:bg-green-50 ${info.bgColor}`}>
                    <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
                      <info.icon className="h-5 w-5" />
                      {info.title}
                    </h4>
                    <p className="text-gray-900 font-semibold text-lg mb-1">{info.value}</p>
                    <p className="text-sm text-gray-600">{info.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Enhanced Call to Action */}
        <div className="text-center space-y-6 bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-red-600/10"></div>
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              Need Immediate Assistance?
            </h3>
            <p className="text-gray-200 text-lg mb-6 max-w-2xl mx-auto">
              Our emergency response team is standing by 24/7 to coordinate life-saving blood transfusions.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-8 py-3 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 font-bold text-lg"
              >
                <Phone className="mr-3 h-6 w-6" /> Call Emergency Line
              </Button>
              <Button 
                size="lg"
                variant="outline" 
                className="border-2 border-white text-white bg-white/10 px-8 py-3 rounded-xl backdrop-blur-sm font-bold text-lg"
              >
                <MapPin className="mr-3 h-6 w-6" /> Find Nearest Center
              </Button>
            </div>
            
            <div className="mt-6 p-4 bg-red-500/20 rounded-lg border border-red-500/30 backdrop-blur-sm">
              <p className="text-red-100 text-sm flex items-center justify-center gap-2">
                <AlertTriangle className="h-5 w-5" />
                For life-threatening emergencies, please call 911 immediately. Our blood emergency services work in coordination with local EMS.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {[
           
          ].map((stat, index) => (
            <div key={index} className="text-center p-4 bg-white rounded-xl shadow-lg border border-gray-100">
              <stat.icon className="h-8 w-8 text-red-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-600">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmergencyContact;