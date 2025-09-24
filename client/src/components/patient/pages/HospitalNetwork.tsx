
import React from 'react';
import { Layout } from '../pages/Layout';
import { Hospital, Phone, MapPin, Clock, Building, Users, ShieldCheck, Heart } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../../ui/card';
import { Button } from '../../../ui/button';

const HospitalNetwork = () => {
  const hospitals = [
    {
      id: 1,
      name: "Wellify General Hospital",
      address: "123 Medical Avenue, San Francisco, CA 94103",
      phone: "+1 (123) 456-7890",
      specialties: ["Cardiology", "Neurology", "Orthopedics", "Pediatrics"],
      hours: "24/7 Emergency Services",
      image: "https://images.unsplash.com/photo-1587351021759-3772687c05b9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Wellify Medical Center",
      address: "456 Health Boulevard, Oakland, CA 94612",
      phone: "+1 (123) 456-7891",
      specialties: ["Oncology", "Gynecology", "Dermatology", "Psychiatry"],
      hours: "Mon-Fri: 8AM-8PM, Sat: 9AM-5PM",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 3,
      name: "Wellify Children's Hospital",
      address: "789 Pediatric Lane, San Jose, CA 95123",
      phone: "+1 (123) 456-7892",
      specialties: ["Pediatric Surgery", "Neonatology", "Child Psychology", "Pediatric Oncology"],
      hours: "24/7 Emergency Services",
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 4,
      name: "Wellify Rehabilitation Center",
      address: "101 Recovery Road, Berkeley, CA 94720",
      phone: "+1 (123) 456-7893",
      specialties: ["Physical Therapy", "Occupational Therapy", "Speech Therapy", "Sports Medicine"],
      hours: "Mon-Fri: 7AM-7PM, Sat: 8AM-3PM",
      image: "https://images.unsplash.com/photo-1559000357-f6b52ddfcb99?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12 md:py-24">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-wellify-700 to-accent-600 bg-clip-text text-transparent mb-4">
            Our Hospital Network
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Wellify operates a comprehensive network of hospitals and medical centers throughout the region, 
            providing top-quality care for all your healthcare needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
            <CardHeader>
              <div className="mx-auto bg-wellify-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Hospital className="h-8 w-8 text-wellify-600" />
              </div>
              <CardTitle>4 Major Hospitals</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                State-of-the-art facilities equipped with the latest medical technology
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
            <CardHeader>
              <div className="mx-auto bg-wellify-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Building className="h-8 w-8 text-wellify-600" />
              </div>
              <CardTitle>12 Specialty Centers</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Dedicated centers for specialized care and treatments
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
            <CardHeader>
              <div className="mx-auto bg-wellify-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <Users className="h-8 w-8 text-wellify-600" />
              </div>
              <CardTitle>500+ Medical Professionals</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Experienced doctors, specialists, and healthcare providers
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md hover:shadow-lg transition-shadow duration-300 text-center">
            <CardHeader>
              <div className="mx-auto bg-wellify-50 p-3 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <ShieldCheck className="h-8 w-8 text-wellify-600" />
              </div>
              <CardTitle>JCI Accredited</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Meeting the highest international standards for healthcare quality
              </p>
            </CardContent>
          </Card>
        </div>

        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-8 text-center">Our Medical Facilities</h2>

        <div className="space-y-10">
          {hospitals.map((hospital, index) => (
            <div 
              key={hospital.id} 
              className={`bg-white rounded-xl shadow-xl overflow-hidden ${index % 2 === 1 ? 'md:flex-row-reverse' : ''} md:flex`}
            >
              <div className="md:w-2/5 h-64 md:h-auto">
                <img 
                  src={hospital.image} 
                  alt={hospital.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8 md:w-3/5">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">{hospital.name}</h3>
                <div className="flex items-center text-gray-600 mb-4">
                  <MapPin className="h-4 w-4 mr-2 text-wellify-600" />
                  <span>{hospital.address}</span>
                </div>
                <div className="flex items-center text-gray-600 mb-4">
                  <Phone className="h-4 w-4 mr-2 text-wellify-600" />
                  <span>{hospital.phone}</span>
                </div>
                <div className="flex items-start text-gray-600 mb-4">
                  <Clock className="h-4 w-4 mr-2 mt-1 text-wellify-600" />
                  <span>{hospital.hours}</span>
                </div>
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">Specialties:</h4>
                  <div className="flex flex-wrap gap-2">
                    {hospital.specialties.map((specialty) => (
                      <span 
                        key={specialty} 
                        className="bg-wellify-50 text-wellify-700 px-3 py-1 rounded-full text-sm"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button 
                    variant="outline" 
                    className="border-wellify-600 text-wellify-600 hover:bg-wellify-50"
                  >
                    View Details
                  </Button>
                  <Button 
                    className="bg-gradient-to-r from-wellify-600 to-accent-600 hover:from-wellify-700 hover:to-accent-700"
                  >
                    <Heart className="mr-2 h-4 w-4" />
                    Book Appointment
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default HospitalNetwork;
