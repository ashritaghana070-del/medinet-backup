import { useState } from "react";
import { Button } from "../../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../../../../ui/card";
import { Badge } from "../../../../ui/badge";
import { Separator } from "../../../../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../../ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "../../../../ui/avatar";
import { ScrollArea } from "../../../../ui/scroll-area";
import { doctors } from "../../../../components/patient/pharmacy/specalist-department/specialties";
import { useParams, Link } from "react-router-dom";
import { 
  ArrowLeft, 
  Star, 
  MapPin, 
  Clock, 
  Calendar, 
  Award, 
  Languages, 
  DollarSign, 
  Shield,
  ThumbsUp,
  Video,
  Phone,
  MessageCircle,
  Heart,
  Share2,
  Download,
  CheckCircle2,
  Sparkles,
  Zap,
  TrendingUp,
  Users,
  Clock4,
  BadgeCheck
} from "lucide-react";

interface Review {
  id: string;
  patientName: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
}

interface Education {
  degree: string;
  institution: string;
  year: string;
}

interface Certification {
  name: string;
  issuingOrganization: string;
  year: string;
}

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtySlug: string;
  rating: number;
  reviewCount: number;
  experience: string;
  image: string;
  about: string;
  education: string;
  hospital: string;
  location: string;
  availability: string;
  consultationFee: number;
  languages: string[];
  // New enhanced fields
  verified: boolean;
  responseTime: string;
  satisfactionRate: number;
  totalPatients: number;
  averageWaitTime: string;
  educations: Education[];
  certifications: Certification[];
  awards: string[];
  specialties: string[];
  procedures: string[];
  reviews: Review[];
  availabilityType: 'online' | 'physical' | 'both';
  nextAvailableSlot: string;
}

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find(d => d.id === id) as Doctor | undefined;
  const [activeTab, setActiveTab] = useState("overview");
  const [isFavorite, setIsFavorite] = useState(false);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 mx-auto bg-gradient-to-r from-rose-100 to-pink-100 rounded-full flex items-center justify-center">
            <Users className="w-10 h-10 text-rose-500" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Doctor Not Found</h1>
          <p className="text-gray-600 max-w-md">
            The doctor you're looking for is not available. Please check the URL or browse our specialists.
          </p>
          <Button asChild className="mt-4">
            <Link to="/specialties">Browse All Specialists</Link>
          </Button>
        </div>
      </div>
    );
  }

  const stats = [
    { icon: Star, label: "Patient Satisfaction", value: `${doctor.satisfactionRate}%` },
    { icon: Users, label: "Patients Treated", value: doctor.totalPatients.toLocaleString() },
    { icon: Clock4, label: "Avg. Response Time", value: doctor.responseTime },
    { icon: TrendingUp, label: "Experience", value: doctor.experience },
  ];

  const renderStars = (rating: number, size = "w-4 h-4") => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`${size} ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Enhanced Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Button variant="ghost" asChild className="gap-2">
              <Link to={`/specialty/${doctor.specialtySlug}`}>
                <ArrowLeft className="w-4 h-4" />
                Back to {doctor.specialty}
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsFavorite(!isFavorite)}
                className="gap-2"
              >
                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                {isFavorite ? 'Saved' : 'Save'}
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <Share2 className="w-4 h-4" />
                Share
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Main Profile Header */}
        <Card className="mb-8 border-0 shadow-lg bg-gradient-to-r from-white to-blue-50/50">
          <CardContent className="p-8">
            <div className="flex flex-col lg:flex-row gap-8 items-start">
              {/* Doctor Avatar */}
              <div className="flex-shrink-0 relative">
                <Avatar className="w-32 h-32 border-4 border-white shadow-lg">
                  <AvatarImage src={doctor.image} alt={doctor.name} />
                  <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white text-2xl font-bold">
                    {doctor.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                {doctor.verified && (
                  <div className="absolute -bottom-2 -right-2 bg-blue-500 rounded-full p-1 shadow-lg">
                    <BadgeCheck className="w-6 h-6 text-white" />
                  </div>
                )}
              </div>

              {/* Doctor Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <h1 className="text-3xl font-bold text-gray-900">{doctor.name}</h1>
                      {doctor.verified && (
                        <Badge variant="secondary" className="bg-blue-100 text-blue-700 border-blue-200">
                          <Shield className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                    <p className="text-xl text-blue-600 font-semibold mb-3">{doctor.specialty}</p>
                    
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <div className="flex items-center gap-2">
                        {renderStars(doctor.rating, "w-5 h-5")}
                        <span className="font-semibold text-gray-900">{doctor.rating}</span>
                        <span className="text-gray-600">({doctor.reviewCount} reviews)</span>
                      </div>
                      <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                        <Zap className="w-3 h-3 mr-1" />
                        {doctor.experience}
                      </Badge>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="flex flex-col gap-3 sm:items-end">
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gray-900">${doctor.consultationFee}</p>
                      <p className="text-sm text-gray-600">Consultation Fee</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="gap-2">
                        <MessageCircle className="w-4 h-4" />
                        Message
                      </Button>
                      <Button size="sm" className="gap-2 bg-blue-600 hover:bg-blue-700">
                        <Calendar className="w-4 h-4" />
                        Book Now
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-white/50 rounded-lg border">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                      <div key={index} className="text-center">
                        <Icon className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                        <p className="text-lg font-bold text-gray-900">{stat.value}</p>
                        <p className="text-xs text-gray-600">{stat.label}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
              <TabsList className="grid w-full grid-cols-4">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({doctor.reviewCount})</TabsTrigger>
                <TabsTrigger value="credentials">Credentials</TabsTrigger>
                <TabsTrigger value="procedures">Procedures</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-blue-600" />
                      About Dr. {doctor.name.split(' ').pop()}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{doctor.about}</p>
                    
                    {/* Specialties */}
                    <div className="mt-6">
                      <h4 className="font-semibold text-gray-900 mb-3">Areas of Expertise</h4>
                      <div className="flex flex-wrap gap-2">
                        {doctor.specialties.map((specialty, index) => (
                          <Badge key={index} variant="secondary" className="bg-blue-50 text-blue-700">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Availability */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-green-600" />
                      Availability & Consultation Types
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-900">Next Available Slot</h4>
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <p className="text-green-800 font-semibold">{doctor.nextAvailableSlot}</p>
                          <p className="text-sm text-green-600 mt-1">Quick appointment available</p>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-gray-900">Consultation Types</h4>
                        <div className="space-y-3">
                          {doctor.availabilityType !== 'physical' && (
                            <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                              <Video className="w-5 h-5 text-blue-600" />
                              <div>
                                <p className="font-medium text-gray-900">Video Consultation</p>
                                <p className="text-sm text-gray-600">Secure online meeting</p>
                              </div>
                            </div>
                          )}
                          {doctor.availabilityType !== 'online' && (
                            <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                              <MapPin className="w-5 h-5 text-green-600" />
                              <div>
                                <p className="font-medium text-gray-900">In-Person Visit</p>
                                <p className="text-sm text-gray-600">At {doctor.hospital}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Reviews Tab */}
              <TabsContent value="reviews">
                <Card>
                  <CardHeader>
                    <CardTitle>Patient Reviews</CardTitle>
                    <CardDescription>
                      What {doctor.reviewCount} patients are saying
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-96">
                      <div className="space-y-6">
                        {doctor.reviews.map((review) => (
                          <div key={review.id} className="border-b pb-6 last:border-0 last:pb-0">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <p className="font-semibold text-gray-900">{review.patientName}</p>
                                <p className="text-sm text-gray-600">{review.date}</p>
                              </div>
                              <div className="flex items-center gap-2">
                                {renderStars(review.rating)}
                              </div>
                            </div>
                            <p className="text-gray-700 mb-3">{review.comment}</p>
                            <div className="flex items-center gap-4">
                              <Button variant="ghost" size="sm" className="gap-2 h-8">
                                <ThumbsUp className="w-4 h-4" />
                                Helpful ({review.helpful})
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Credentials Tab */}
              <TabsContent value="credentials">
                <Card>
                  <CardHeader>
                    <CardTitle>Professional Credentials</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Education */}
                    <div>
                      <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                        <Award className="w-5 h-5 text-blue-600" />
                        Education
                      </h3>
                      <div className="space-y-4">
                        {doctor.educations.map((edu, index) => (
                          <div key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-medium text-gray-900">{edu.degree}</p>
                              <p className="text-gray-600">{edu.institution}</p>
                              <p className="text-sm text-gray-500">{edu.year}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <Separator />

                    {/* Certifications */}
                    <div>
                      <h3 className="font-semibold text-lg mb-4">Board Certifications</h3>
                      <div className="space-y-3">
                        {doctor.certifications.map((cert, index) => (
                          <div key={index} className="bg-blue-50 rounded-lg p-4">
                            <p className="font-medium text-gray-900">{cert.name}</p>
                            <p className="text-gray-600">{cert.issuingOrganization}</p>
                            <p className="text-sm text-gray-500">Issued {cert.year}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Procedures Tab */}
              <TabsContent value="procedures">
                <Card>
                  <CardHeader>
                    <CardTitle>Common Procedures & Treatments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-4">
                      {doctor.procedures.map((procedure, index) => (
                        <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                          <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                          <span className="text-gray-700">{procedure}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Book Card */}
            <Card className="sticky top-6 border-0 shadow-xl bg-gradient-to-b from-blue-600 to-purple-700 text-white">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Consultation Fee</span>
                    <span className="text-2xl font-bold">${doctor.consultationFee}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Next Available</span>
                    <span className="font-semibold">{doctor.nextAvailableSlot}</span>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <Button className="w-full bg-white text-blue-600 hover:bg-gray-100 h-12 text-base font-semibold">
                    <Video className="w-5 h-5 mr-2" />
                    Book Video Consult
                  </Button>
                  {doctor.availabilityType !== 'online' && (
                    <Button variant="outline" className="w-full bg-transparent border-white text-white hover:bg-white/20 h-12 text-base">
                      <MapPin className="w-5 h-5 mr-2" />
                      In-Person Visit
                    </Button>
                  )}
                </div>

                <div className="text-center text-blue-100 text-sm space-y-1">
                  <p>✅ Instant confirmation</p>
                  <p>✅ Free cancellation</p>
                  <p>✅ Secure payment</p>
                </div>
              </CardContent>
            </Card>

            {/* Location Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-red-500" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold text-gray-900">{doctor.hospital}</p>
                  <p className="text-sm text-gray-600 mt-1">{doctor.location}</p>
                </div>
                <Button variant="outline" className="w-full gap-2">
                  <MapPin className="w-4 h-4" />
                  Get Directions
                </Button>
              </CardContent>
            </Card>

            {/* Languages Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Languages className="w-5 h-5 text-green-500" />
                  Languages
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {doctor.languages.map((language, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                      <span className="text-gray-700">{language}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;