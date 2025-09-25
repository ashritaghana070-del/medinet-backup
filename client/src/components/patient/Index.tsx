
import React from "react";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { Badge } from "../../ui/badge";
import { Layout } from "./pages/Layout";
import { Helmet } from "react-helmet";
import {
  Heart,
  Brain,
  Stethoscope,
  Pill,
  Microscope,
  Siren,
  Clock,
  Shield,
  CheckCircle,
  Star,
  ArrowRight,
  Phone,
  FileText,
  Users,
  Smartphone,
  Apple,
  PlayCircle,
  Search,
  User,
  Menu,
  Calendar,
  HeartPulse,
  Package,
  Lock,
} from "lucide-react";
import PricingPage from "./store/payment";
import { Check } from "lucide-react";
import { useState } from "react";

interface Plan {
  id: string;  // Changed from number to string
  name: string;
  price: number;
  billingCycle: 'monthly' | 'yearly';  // More specific type
  description: string;
  features: string[];
}

const plans: Plan[] = [
  {
    id: "1",  // Now a string
    name: "Starter",
    price: 500,
    billingCycle: "monthly",  // Matches the type
    description: "Basic plan for individuals",
    features: [
      "Symptom checker", 
      "Limited consultations", 
      "Health records"
    ],
  },
  { 
    id: "2",
    name: "Premium",
    price: 1500,
    billingCycle: "monthly",
    description: "Advanced healthcare for individuals",
    features: [
      "Advanced symptom checker",
      "Unlimited AI consultations",
      "Priority doctor appointments",
      "Mental health support",
      "Prescription delivery",
    ],
  },
  {
    id: "3",
    name: "Family",
    price: 2200,
    billingCycle: "monthly",
    description: "Complete care for the whole family",
    features: [
      "All Premium features",
      "Up to 5 family members",
      "Family health dashboard",
      "Pediatric specialists",
      "Emergency support 24/7",
      "Health insurance assistance",
    ],
  },
];

export default function Home() {
  const [showPayment, setShowPayment] = useState<boolean>(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  const handleSelectPlan = (plan: Plan) => {
    setSelectedPlan(plan);
    setShowPayment(true);
  };

  if (showPayment && selectedPlan) {
    return <PricingPage selectedPlan={selectedPlan} />;
  }

  return (
    <Layout>
      <div className=" flex flex-col relative min-h-screen font-sans">
        {/* Hero section with new gradient background */}
        <div className="min-h-screen bg-gradient-to-br from-[#f0f7ff] to-[#cde2fc] relative overflow-hidden">
          {/* Floating decorative elements */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-blue-200/30"
                style={{
                  width: `${Math.random() * 100 + 50}px`,
                  height: `${Math.random() * 100 + 50}px`,
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  animation: `pulse ${
                    Math.random() * 8 + 4
                  }s infinite alternate`,
                }}
              />
            ))}
          </div>

          {/* Main hero content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 py-24">
            <div className="bg-white/80 backdrop-blur-md rounded-3xl p-8 shadow-xl border border-white/30">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left content */}
                <div className="space-y-8">
                  <div className="relative inline-block">
                    <div className="absolute -top-4 -left-4">
                      <div className="bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full p-2">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <div className="absolute top-0 left-8">
                      <div className="bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full p-1">
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      </div>
                    </div>
                    <Shield className="w-16 h-16 text-blue-500 bg-gradient-to-r from-blue-50 to-cyan-50 p-3 rounded-2xl shadow-md" />
                  </div>

                  <div className="space-y-4">
                    <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                      Your Health, Our Priority.
                    </h1>
                    <p className="text-xl text-gray-700 leading-relaxed">
                      Wellify is an all-in-one HealthTech platform integrating
                      AI-powered care, hospital management, and emergency
                      support.
                    </p>
                  </div>

                  {/* CTA Buttons */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a href="/services">
                      <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center gap-2">
                        <Menu className="w-5 h-5" />
                        Get Started
                      </button>
                    </a>
                    <a href="/health-blogs">
                      <button className="border-2 border-blue-500 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-2">
                        <ArrowRight className="w-5 h-5" />
                        Learn More
                      </button>
                    </a>
                  </div>

                  <div className="flex items-center gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-4 border border-gray-200 shadow-sm">
                    <div className="flex -space-x-3">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full border-2 border-white flex items-center justify-center">
                        <Users className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full border-2 border-white flex items-center justify-center">
                        <User className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full border-2 border-white flex items-center justify-center">
                        <Heart className="w-6 h-6 text-white" />
                      </div>
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-700 to-blue-800 rounded-full border-2 border-white flex items-center justify-center text-white font-bold">
                        +
                      </div>
                    </div>
                    <div>
                      <p className="text-gray-900 font-bold text-lg">
                        999+ Doctors
                      </p>
                      <p className="text-gray-600 text-sm">Available 24/7</p>
                    </div>
                  </div>
                </div>

                {/* Right content - Doctor Image */}
                <div className="relative">
                  <div className="relative bg-white rounded-3xl p-6 border border-gray-200 shadow-lg">
                    <div className="bg-gradient-to-b from-white to-gray-50 rounded-3xl overflow-hidden shadow-xl">
                      <div className="relative h-96 overflow-hidden">
                        <img
                          src="https://media.istockphoto.com/id/1189304032/photo/doctor-holding-digital-tablet-at-meeting-room.jpg?s=612x612&w=0&k=20&c=RtQn8w_vhzGYbflSa1B5ea9Ji70O8wHpSgGBSh0anUg="
                          alt="Professional Healthcare Doctor"
                          className="w-full h-full object-cover object-center"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/10 via-transparent to-transparent"></div>
                      </div>
                    </div>

                    <div className="absolute -top-4 -right-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full p-3 shadow-lg animate-pulse">
                      <Heart className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute top-1/4 -left-4 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-3 shadow-lg animate-bounce">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full opacity-20 blur-xl"></div>
                  <div className="absolute -top-8 -left-8 w-32 h-32 bg-gradient-to-r from-blue-300 to-blue-400 rounded-full opacity-20 blur-2xl"></div>
                </div>
              </div>
            </div>
          </div>

          {/* Loading indicators */}
          <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
            <div className="flex space-x-2">
              <div className="w-3 h-3 bg-blue-500/50 rounded-full animate-pulse"></div>
              <div
                className="w-3 h-3 bg-blue-500/30 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              ></div>
              <div
                className="w-3 h-3 bg-blue-500/20 rounded-full animate-pulse"
                style={{ animationDelay: "1s" }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Why Wellify Section */}
      <section className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 mt-6">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Revolutionizing Healthcare Experience
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Medinet combines cutting-edge AI with healthcare services to
                create a seamless, all-in-one care platform.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            <div className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 z-10">
              
              </div>
              <img
                src="https://sdmntprsouthcentralus.oaiusercontent.com/files/00000000-dcac-61f7-8e6a-e8de59ba9a55/raw?se=2025-09-24T20%3A48%3A45Z&sp=r&sv=2024-08-04&sr=b&scid=93c56558-2f62-584a-ab5c-74082776a8b7&skoid=d5627e4c-566b-4761-a954-54993b0ed17b&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-24T17%3A21%3A02Z&ske=2025-09-25T17%3A21%3A02Z&sks=b&skv=2024-08-04&sig=kJB%2Blu4iB0d95A08QWrF6cdFsPEROKyULRron7RoW1M%3D"
                alt="Wellify Demo Video"
                className="object-cover w-full h-full"
              />
            </div>
            <div className="space-y-6 flex flex-col justify-center">
              <div className="space-y-2">
                <h3 className="text-2xl font-bold">
                  Comprehensive Healthcare Solutions
                </h3>
                <p className="text-muted-foreground">
                  Medinet offers a connected ecosystem for patients, doctors,
                  and healthcare providers to collaborate with ease.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">AI-Powered Diagnosis</h4>
                    <p className="text-sm text-muted-foreground">
                      Advanced symptom analysis
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">24/7 Support</h4>
                    <p className="text-sm text-muted-foreground">
                      Always available assistance
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Secure Records</h4>
                    <p className="text-sm text-muted-foreground">
                      Encrypted patient data
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Telemedicine</h4>
                    <p className="text-sm text-muted-foreground">
                      Virtual consultations
                    </p>
                  </div>
                </div>
              </div>
              <a href="/services">
                <Button className="w-fit">
                  Explore Features
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Digital Care Technology Section */}
     
      <section className="py-20 bg-gradient-to-br from-[#f0f7ff] to-[#cde2fc]">
  <div className="container px-4 md:px-6">
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          Advanced Healthcare at Your Fingertips
        </h2>
        <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Experience the future of healthcare with our innovative digital
          solutions.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
      {/* Card 1 */}
      <Card className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all hover:animate-rotate-out-2-cw">
        <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
          <div className="p-3 rounded-full bg-blue-100">
            <Brain className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-xl font-bold">AI Diagnosis</h3>
          <p className="text-sm text-muted-foreground">
            Advanced algorithms analyze symptoms and provide preliminary
            diagnosis with high accuracy.
          </p>
        </CardContent>
      </Card>

      {/* Card 2 */}
      <Card className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all hover:animate-rotate-out-2-cw">
        <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
          <div className="p-3 rounded-full bg-pink-100">
            <Stethoscope className="h-8 w-8 text-pink-600" />
          </div>
          <h3 className="text-xl font-bold">Virtual Consultations</h3>
          <p className="text-sm text-muted-foreground">
            Connect with healthcare professionals through secure video
            consultations from anywhere.
          </p>
        </CardContent>
      </Card>

      {/* Card 3 */}
      <Card className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all hover:animate-rotate-out-2-cw">
        <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
          <div className="p-3 rounded-full bg-purple-100">
            <FileText className="h-8 w-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold">Digital Records</h3>
          <p className="text-sm text-muted-foreground">
            Access your complete medical history, prescriptions, and test
            results in one secure place.
          </p>
        </CardContent>
      </Card>

      {/* Card 4 */}
      <Card className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all hover:animate-rotate-out-2-cw">
        <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
          <div className="p-3 rounded-full bg-green-100">
            <Pill className="h-8 w-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold">Medication Management</h3>
          <p className="text-sm text-muted-foreground">
            Track medications, get reminders, and receive alerts about
            potential drug interactions.
          </p>
        </CardContent>
      </Card>
    </div>
  </div>
</section>


      {/* Pricing Section */}

     
       <section className="py-16 bg-gray-50">
       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Flexible <span className="text-blue-600">Pricing</span> Plans
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the plan that fits your healthcare needs and budget.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <div key={plan.id} className="relative">
              {plan.id === "2" && ( // Changed to string comparison
                <div className="absolute top-0 right-0 transform translate-x-2 -translate-y-2 z-10">
                  <Badge className="bg-blue-600 hover:bg-blue-700 text-white">
                    Popular
                  </Badge>
                </div>
              )}
              
              <Card 
                className={`h-full transition-all duration-300 hover:shadow-lg ${
                  plan.id === "2"  // Changed to string comparison
                    ? "border-2 border-blue-500 shadow-lg transform hover:-translate-y-3" 
                    : "border border-gray-200 hover:border-gray-300"
                }`}
              >
                <CardContent className="p-8 flex flex-col h-full">
                  <div className="mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {plan.name}
                    </h3>
                    <p className="text-gray-600 mt-2">{plan.description}</p>
                    <div className="mt-6 flex items-baseline">
                      <span className="text-4xl font-bold text-gray-900">
                        {plan.price.toFixed(2)}
                      </span>
                      <span className="text-gray-500 ml-1">
                        /{plan.billingCycle.replace('ly', '')} {/* Shows "month" instead of "monthly" */}
                      </span>
                    </div>
                  </div>
                  
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button
                    size="lg"
                    className={`w-full mt-auto transition-colors duration-300 ${
                      plan.id === "2"  // Changed to string comparison
                        ? "bg-blue-600 hover:bg-blue-700"
                        : "bg-gray-900 hover:bg-gray-800"
                    } text-white`}
                    onClick={() => handleSelectPlan(plan)}
                  >
                    Get Started
                  </Button>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-br from-[#f0f7ff] to-[#cde2fc]">
  <div className="container px-4 md:px-6">
    <div className="flex flex-col items-center justify-center space-y-4 text-center">
      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
          What We Care For
        </h2>
        <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
          Comprehensive healthcare services designed to meet all your needs.
        </p>
      </div>
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
      {[
        {
          title: "Care",
          icon: <Stethoscope className="h-6 w-6 text-blue-600" />,
          bg: "bg-blue-100",
          description: "Comprehensive healthcare services for individuals and families with specialists in cardiology, neurology, orthopedics, and more.",
          link: "/primary-care-booking"
        },
        {
          title: "Cancer Care",
          icon: <Heart className="h-6 w-6 text-pink-600" />,
          bg: "bg-pink-100",
          description: "Expert care from specialists in cancer.",
          link: "/cancer"
        },
        {
          title: "Mental Health",
          icon: <Brain className="h-6 w-6 text-purple-600" />,
          bg: "bg-purple-100",
          description: "Comprehensive mental health services including therapy, counseling, and psychiatry.",
          link: "/mental-health"
        },
        {
          title: "Pharmacy Services",
          icon: <Pill className="h-6 w-6 text-green-600" />,
          bg: "bg-green-100",
          description: "Online prescription management, medication delivery, and pharmaceutical consultations.",
          link: "/pharmacy"
        },
        {
          title: "Diagnostic Services",
          icon: <Microscope className="h-6 w-6 text-yellow-600" />,
          bg: "bg-yellow-100",
          description: "Comprehensive laboratory tests, imaging services, and diagnostic procedures.",
          link: "/TestBookingpage"
        },
        {
          title: "Emergency Care",
          icon: <Siren className="h-6 w-6 text-red-600" />,
          bg: "bg-red-100",
          description: "24/7 emergency medical services with virtually specialists Doctors.",
          link: "/emergency-services-call"
        }
      ].map((service, idx) => (
        <Card 
          key={idx}
          className={`bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all 
                     animate-[rotate-in-center_0.6s_cubic-bezier(0.250,0.460,0.450,0.940)_${idx * 0.1}s_both]`}
        >
          <CardContent className="p-6 space-y-4">
            <div className={`p-2 w-fit rounded-full ${service.bg}`}>
              {service.icon}
            </div>
            <h3 className="text-xl font-bold">{service.title}</h3>
            <p className="text-muted-foreground">
              {service.description}
            </p>
            <a
              href={service.link}
              className="text-blue-600 hover:underline inline-flex items-center"
            >
              Learn more
              <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </CardContent>
        </Card>
      ))}
    </div>
  </div>
</section>

      {/* Health Insurance Section */}
      <section className="py-20 bg-gradient-to-br from-[#f0f7ff] to-[#cde2fc]">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Seamless Insurance Integration
              </h2>
              <p className="text-muted-foreground md:text-xl">
                Wellify works with major insurance providers to ensure you get
                the care you need without the hassle.
              </p>
              <div className="space-y-6 mt-6">
                <div className="flex items-start gap-4">
                  <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Insurance Verification</h4>
                    <p className="text-sm text-muted-foreground">
                      Quickly verify your coverage before appointments
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Fast Claims Processing</h4>
                    <p className="text-sm text-muted-foreground">
                      Automated claims submission and tracking
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Users className="h-5 w-5 text-blue-600 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Network Providers</h4>
                    <p className="text-sm text-muted-foreground">
                      Access to extensive in-network healthcare providers
                    </p>
                  </div>
                </div>
              </div>
              <div className="mt-8">
                <a href="/insurance-portal">
                  <Button className="w-fit">Check Insurance Coverage</Button>
                </a>
              </div>
            </div>
            <div className="relative h-[350px] lg:h-[400px] rounded-xl overflow-hidden">
              <img
                src="https://th.bing.com/th/id/OIP.W9_RT4OEeWxAAd9ax6skswHaE7?w=272&h=181&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
                alt="Health Insurance"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Media Mentions Section */}
      <section className="py-20 bg-gradient-to-br from-[#f0f7ff] to-[#cde2fc]">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Trusted by Industry Leaders
              </h2>
              <p className="max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                See what the experts are saying about Medinet’s game-changing
                approach to digital healthcare.
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center mt-12">
            <div className="flex justify-center">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRO1VCZl7mz7unjxPT_lvTh9uyiOd1Pxp6yng&s"
                alt="Media Logo 1"
                className="h-[60px] w-[150px] opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
            <div className="flex justify-center">
              <img
                src="https://imageio.forbes.com/specials-images/imageserve/621f0189e545d60094ec6462/0x0.jpg?format=jpg&height=900&width=1600&fit=bounds"
                alt="Media Logo 2"
                className="h-[60px] w-[150px] opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
            <div className="flex justify-center">
              <img
                src="https://s44650.pcdn.co/wp-content/uploads/2024/02/February-2024-751x1024.png"
                alt="Media Logo 3"
                className="h-[60px] w-[150px] opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
            <div className="flex justify-center">
              <img
                src="https://www.shutterstock.com/image-vector/golden-award-logo-design-winners-260nw-2467479713.jpg"
                alt="Media Logo 4"
                className="h-[60px] w-[150px] opacity-70 hover:opacity-100 transition-opacity"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                </div>
                <p className="italic text-muted-foreground">
                  "Medinet is revolutionizing healthcare with their AI-powered,
                  patient-first platform. "
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyyB2NfICUE8UPk-yLa-Tneko7GxOp8OvTVg&s"
                      alt="Media Source 1"
                      className="rounded-full h-10 w-10"
                    />
                  </div>
                  <div>
                    <p className="font-medium">TechHealth Magazine</p>
                    <p className="text-sm text-muted-foreground">
                      Healthcare Innovation Award 2025
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                </div>
                <p className="italic text-muted-foreground">
                  "The most comprehensive digital health platform we've seen —
                  blending smart tech with real clinical care."
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwp7DumKItoQd4U014GdKsK3RXJVOJ2JbWsQ&s"
                      alt="Media Source 2"
                      className="rounded-full h-10 w-10"
                    />
                  </div>
                  <div>
                    <p className="font-medium">Digital Health Today</p>
                    <p className="text-sm text-muted-foreground">
                      Top Health Startup 2025
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-white/80 backdrop-blur-sm">
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                  <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                </div>
                <p className="italic text-muted-foreground">
                  "Medinet is setting new benchmarks with seamless integration
                  of technology and personalized care."
                </p>
                <div className="flex items-center gap-2">
                  <div className="h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDe1BZwm7-3U-fy5CBqdc3Ek6gHeB-MMLYZhqpWAK-UHvFfiLpiRLOtUK42d4PnEOczn8&usqp=CAU"
                      alt="Media Source 3"
                      className="rounded-full h-10 w-10"
                    />
                  </div>
                  <div>
                    <p className="font-medium">MedTech Insights</p>
                    <p className="text-sm text-muted-foreground">
                      Excellence in Healthcare Award
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-20 bg-gradient-to-br from-blue-200 to-blue-400 text-cyan-900">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="relative w-full max-w-xl mx-auto">
  <img
    src="/svg/pocket-img.png"
    alt="Wellify Mobile App"
    className="w-full h-auto object-contain rounded-xl"
  />
</div>

            <div className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Healthcure in Your Pocket
              </h2>
              <p className="text-muted-foreground md:text-xl">
                Download the Wellify app to access all our services on the go.
                Available for iOS and Android devices.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">24/7 Access</h4>
                    <p className="text-sm text-muted-foreground">
                      Healthcare services available anytime, anywhere
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Secure Messaging</h4>
                    <p className="text-sm text-muted-foreground">
                      Direct communication with healthcare providers
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Appointment Management</h4>
                    <p className="text-sm text-muted-foreground">
                      Book, reschedule, or cancel appointments
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">Health Tracking</h4>
                    <p className="text-sm text-muted-foreground">
                      Monitor vital signs and health metrics
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button className="flex items-center gap-2 bg-black text-white hover:bg-gray-800">
                  <Apple className="h-5 w-5" />
                  <div className="text-left">
                    <p className="text-xs">Download on the</p>
                    <p className="font-medium">App Store</p>
                  </div>
                </Button>
                <Button className="flex items-center gap-2 bg-black text-white hover:bg-gray-800">
                  <Smartphone className="h-5 w-5" />
                  <div className="text-left">
                    <p className="text-xs">Get it on</p>
                    <p className="font-medium">Google Play</p>
                  </div>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* information Section */}
      <section className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 mt-6">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center">
          ABOUT US
        </h2>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="space-y-12">
            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Medinet+ – Your Most Trusted Digital Healthcare Brand
              </h6>
              <p className="text-gray-700 leading-relaxed">
                Medinet+ is India's leading all-in-one digital healthcare
                platform, created with a vision to transform healthcare access
                and experience. We believe in making healthcare affordable to
                everyone by combining medical excellence, data-driven insights,
                and cutting-edge technology. Medinet+ is a single online
                platform where you have access to a wide range of services such
                as online pharmacy,{" "}
                <strong className="font-semibold text-indigo-700">
                  instant doctor consultations
                </strong>
                , and diagnostic lab tests at home. We also provide expert
                solutions for chronic conditions with a secured digital health
                vault for all your medical records.
              </p>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                The Smart Choice for Your Health is Here
              </h6>
              <p className="text-gray-700">
                Make the best decision for your health by choosing Medinet+.
                Here's why you can count on us:
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
                {[
                  "40+ years of healthcare legacy from our hospital network",
                  "24x7 availability of certified doctors",
                  "Over 10 million diagnostic tests conducted annually",
                  "2,000+ collection centers and 100+ NABL-certified labs",
                  "100+ medical specialties under one digital roof",
                  "Fast and accurate diagnostic test results",
                  "Secure and encrypted medical data storage",
                  "Seamless online medicine ordering and test booking",
                  "Personalized health programs and wellness plans",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Comprehensive Medical Specialties Available
              </h6>
              <p className="text-gray-700 leading-relaxed">
                Online doctor consultations are available through chat, call, or
                video call. Connect with doctors from the comfort of your home
                by choosing from different specialties. Get personalized
                solutions for any health concern with Medinet+'s prompt online
                consultations.
              </p>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                {[
                  "Safe and HIPAA-compliant platform",
                  "Affordable consultation rates",
                  "Multiple communication options (video/chat/call)",
                  "Average response time of just 15 minutes",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Medinet+ Healthcare Network
              </h6>
              <p className="text-gray-700 leading-relaxed">
                Medinet+ is part of the{" "}
                <strong className="font-semibold text-indigo-700">
                  Medinet+ Healthcare Group
                </strong>
                , established with a mission to make quality healthcare
                accessible to all. Our network incorporates cutting-edge
                technology with clinical excellence to deliver exceptional
                healthcare outcomes across India.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
                {[
                  "40+ Years of trusted healthcare legacy",
                  "NABL and ISO certified diagnostic services",
                  "India's top medical specialists on platform",
                  "Most comprehensive digital healthcare network",
                  "AI-powered health insights and predictive care",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Diagnostic Tests Made Easy with Medinet+
              </h6>
              <p className="text-gray-700 leading-relaxed">
                Manage your health with comprehensive check-ups from Medinet+
                Diagnostics. We offer an extensive range of laboratory services
                with accurate diagnostic results. Access India's most trusted
                diagnostic services through our platform.
              </p>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Additional Services Offered by Medinet+
              </h6>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Medinet+ Circle: Premium Healthcare Membership
              </h6>
              <p className="text-gray-700 leading-relaxed">
                <strong className="font-semibold text-indigo-700">
                  Medinet+ Circle
                </strong>{" "}
                is an exclusive membership program for those who prioritize
                their health and wellness. This program provides priority access
                to top doctors, personalized care plans, special discounts, and
                comprehensive wellness programs designed by healthcare
                professionals.
              </p>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Convenient Home Sample Collection
              </h6>
              <p className="text-gray-700 leading-relaxed">
                Regular health monitoring is essential for early disease
                detection and prevention. Medinet+ provides hassle-free home
                sample collection services. Book tests online and our certified
                phlebotomists will collect samples at your convenience. We offer
                a comprehensive range of tests including |{" "}
                <strong className="font-semibold text-indigo-700">
                  Full Body Checkup | RT-PCR Test | Renal Profile Test |
                  Hemogram Test | Lipid Profile Test | Thyroid Profile Test |
                  D-Dimer Test | Complete Blood Count (CBC) | Liver Function
                  Test | Vitamin Panels
                </strong>{" "}
                | and 1000+ more tests.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                {[
                  "Certified sample collection professionals",
                  "Transparent and competitive pricing",
                  "Digital reports within 24-48 hours",
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <svg
                      className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Medinet+ ProHealth: Advanced Health Management
              </h6>
              <p className="text-gray-700 leading-relaxed">
                <strong className="font-semibold text-indigo-700">
                  Medinet+ ProHealth
                </strong>{" "}
                is our cutting-edge predictive health program that combines
                personalized risk assessments with full-body diagnostics and
                ongoing wellness coaching. Over 22 million health checks
                conducted.
              </p>
            </div>

            <div className="space-y-4">
              <h6 className="text-2xl font-bold text-indigo-700">
                Health Answers On-Demand
              </h6>
              <p className="text-gray-700 leading-relaxed">
                Have questions about symptoms, conditions, or test results? Get
                reliable answers to all your health queries regarding chronic
                conditions, gastrointestinal issues, women's health, dermatology
                concerns, cardiac health, and more from our panel of expert
                doctors through the Medinet+ app and website.
              </p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
