import { Button } from "../../../../ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../ui/card";
import { Badge } from "../../../../ui/badge";
import { Separator } from "../../../../ui/separator";
import {specialties, doctors } from "../../../../components/patient/pharmacy/specalist-department/specialties";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, MapPin, Clock, Calendar, Award, Languages, DollarSign } from "lucide-react";

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Doctor not found</h1>
          <Button asChild>
            <Link to="/specialties">Back to Specialties</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-light via-background to-medical-light/50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="mb-6">
          <Link to={`/specialty/${doctor.specialtySlug}`} className="inline-flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to {doctor.specialty}
          </Link>
        </Button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Profile Card */}
          <div className="lg:col-span-2">
            <Card className="mb-8">
              <CardHeader>
                <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-primary/20"
                  />
                  <div className="flex-1">
                    <h1 className="text-3xl font-bold text-card-foreground mb-2">
                      {doctor.name}
                    </h1>
                    <p className="text-xl text-primary font-semibold mb-3">
                      {doctor.specialty}
                    </p>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="flex items-center gap-1">
                        <Star className="w-5 h-5 fill-warning text-warning" />
                        <span className="font-medium">{doctor.rating}</span>
                        <span className="text-muted-foreground">({doctor.reviewCount} reviews)</span>
                      </div>
                      <Badge variant="outline">
                        {doctor.experience} experience
                      </Badge>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button size="lg" asChild>
                        <Link to={`/book/${doctor.id}`}>Book Appointment</Link>
                      </Button>
                      <Button variant="outline" size="lg">
                        Message Doctor
                      </Button>
                    </div>
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* About Section */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle>About Dr. {doctor.name.split(' ').pop()}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {doctor.about}
                </p>
              </CardContent>
            </Card>

            {/* Education & Credentials */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Education & Credentials
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-1">Medical Education</h4>
                    <p className="text-muted-foreground">{doctor.education}</p>
                  </div>
                  <Separator />
                  <div>
                    <h4 className="font-semibold mb-1">Board Certifications</h4>
                    <p className="text-muted-foreground">
                      Board Certified in {doctor.specialty}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">{doctor.hospital}</p>
                    <p className="text-sm text-muted-foreground">{doctor.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Availability</p>
                    <p className="text-sm text-muted-foreground">{doctor.availability}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <DollarSign className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Consultation Fee</p>
                    <p className="text-sm text-muted-foreground">${doctor.consultationFee}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Languages className="w-5 h-5 text-muted-foreground" />
                  <div>
                    <p className="font-medium">Languages</p>
                    <p className="text-sm text-muted-foreground">
                      {doctor.languages.join(', ')}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Book Appointment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Book Appointment
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    Schedule your consultation with Dr. {doctor.name.split(' ').pop()}
                  </p>
                  <Button className="w-full" size="lg" asChild>
                    <Link to={`/book/${doctor.id}`}>
                      Book Now - ${doctor.consultationFee}
                    </Link>
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Online booking available 24/7
                  </p>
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