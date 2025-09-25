import React, { useState } from "react";

import { Link } from "react-router-dom";
import { Layout } from "./pages/Layout";
import { Button } from "../../ui/button";
import { Card, CardContent } from "../../ui/card";
import { Input } from "../../ui/input";
import { Badge } from "../../ui/badge";
import SearchSection from "./search-system/SearchSection";
import Specialties from "../../components/patient/pharmacy/specalist-department/DD-Specialties.tsx";
import {
  Search,
  Clock,
  Calendar,
  MapPin,
  User,
  Heart,
  Shield,
  Hospital,
  Home,
  Zap,
  CheckCircle,
  ArrowRight,
  Phone,
  List,
  MessageSquare,
  Activity,
  Star,
 
  Stethoscope,
} from "lucide-react";
import { AspectRatio } from "../../ui/aspect-ratio";
import SymptomChecker from "./pages/SymptomChecker";
import HealthcareSearchSection from "./pages/Find-Healthcare";

const Services = () => {
  const [questionType, setQuestionType] = useState("information");
  return (
    <Layout>
      <div className="flex flex-col relative min-h-screen font-sans">
        {/* Search Section */}

        <section>
          <SearchSection />
        </section>

        {/* Modern Healthcare Hero Section */}

        <section className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-10 left-10 w-64 h-64 rounded-full bg-indigo-200/30 blur-[100px] animate-float-slow"></div>
            <div className="absolute bottom-20 right-20 w-80 h-80 rounded-full bg-teal-200/30 blur-[120px] animate-float-medium"></div>
            <div className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full bg-indigo-100/20 blur-[150px] animate-float-fast"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6 max-w-2xl">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/90 backdrop-blur-sm shadow-sm border border-indigo-100 text-indigo-700 mb-6">
                  <span className="relative flex h-2.5 w-2.5 mr-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-indigo-600"></span>
                  </span>
                  <span className="text-sm font-medium tracking-wide">
                    24/7 Available Services
                  </span>
                </div>

                <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-gray-900 leading-tight">
                  Personalized{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-500 to-teal-500 animate-text-shimmer">
                    Healthcare
                  </span>{" "}
                  Solutions
                </h1>

                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  MediNet+ delivers AI-enhanced healthcare services with
                  intelligent management tools for faster, more personalized
                  care. Our next-generation platform connects you to top medical
                  professionals — anytime, anywhere.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Link
                    to="/appointment-booking"
                    className="group relative inline-flex"
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-teal-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition-all duration-300 animate-pulse-slow"></div>
                    <Button className="relative bg-gradient-to-r from-indigo-600 to-teal-500 text-white hover:from-indigo-700 hover:to-teal-600 shadow-lg transform transition-all duration-300 group-hover:-translate-y-0.5">
                      <Calendar className="mr-2 h-5 w-5" />
                      Book Instant Appointment
                    </Button>
                  </Link>

                  <Link to="/emergency" className="inline-flex">
                    <Button
                      variant="outline"
                      className="relative border-gray-300 bg-white/80 backdrop-blur-sm text-gray-700 hover:bg-white hover:border-indigo-300 hover:text-indigo-700 group transition-all duration-300 shadow-sm"
                    >
                      <div className="absolute inset-0 rounded-md bg-red-500 opacity-0 group-hover:opacity-20 transition-opacity duration-200"></div>
                      <span className="relative flex items-center gap-2">
                        <span className="relative z-10">
                          Emergency Services
                        </span>
                        <svg
                          className="w-4 h-4 relative z-10"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                          />
                        </svg>
                      </span>
                    </Button>
                  </Link>
                </div>
              </div>

              <div className="relative lg:pl-10">
                <div className="relative aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden shadow-2xl">
                  <div className="absolute inset-0 rounded-2xl border-8 border-white/90 shadow-inner"></div>
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-teal-400/10 mix-blend-overlay"></div>

                  <div className="absolute inset-0 overflow-hidden rounded-xl">
                    <img
                      src="https://www.cambiahealth.com/sites/default/files/2022-01/techblog-healthcare-woman-whitebackground-1.png"
                      alt="Healthcare professionals discussing patient care"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Animation keyframes (add to your global CSS) */}
          <style>{`
    @keyframes float-slow {
      0%, 100% { transform: translateY(0) translateX(0); }
      50% { transform: translateY(-20px) translateX(10px); }
    }
    @keyframes float-medium {
      0%, 100% { transform: translateY(0) translateX(0); }
      50% { transform: translateY(15px) translateX(-15px); }
    }
    @keyframes float-fast {
      0%, 100% { transform: translateY(0) translateX(0); }
      50% { transform: translateY(-10px) translateX(20px); }
    }
    @keyframes text-shimmer {
      0% { background-position: 0% 50%; }
      50% { background-position: 100% 50%; }
      100% { background-position: 0% 50%; }
    }
    @keyframes pulse-slow {
      0%, 100% { opacity: 0.7; }
      50% { opacity: 0.9; }
    }
    .animate-float-slow { animation: float-slow 15s ease-in-out infinite; }
    .animate-float-medium { animation: float-medium 12s ease-in-out infinite; }
    .animate-float-fast { animation: float-fast 10s ease-in-out infinite; }
    .animate-text-shimmer { 
      background-size: 200% auto;
      animation: text-shimmer 8s ease infinite; 
    }
    .animate-pulse-slow { animation: pulse-slow 4s ease infinite; }
  `}</style>
        </section>

        {/* Health Priorities Section */}

        <section className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-indigo-100 relative overflow-hidden py-16">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-100/50 to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-1/3 h-full bg-gradient-to-r from-indigo-100/50 to-transparent"></div>
          </div>

          <div className="container mx-auto px-4 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl font-bold mb-4 text-gray-900">
                Your Health Priorities
              </h2>
              <p className="text-xl text-gray-600">
                Choose the healthcare services that match your current needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: Heart,
                  title: "Preventive Care",
                  description:
                    "Regular check-ups and screenings to maintain your health",
                  link: "/Preventive-care-learn-more",
                  bgColor: "bg-blue-50",
                  iconColor: "text-orange-700",
                  borderColor: "border-blue-200",
                },
                {
                  icon: Shield,
                  title: "Chronic Disease Management",
                  description: "Ongoing care for long-term health conditions",
                  link: "/Chronic-desease-learn-more",
                  bgColor: "bg-green-50",
                  iconColor: "text-orange-700",
                  borderColor: "border-green-200",
                },
                {
                  icon: User,
                  title: "Specialized Treatment",
                  description: "Expert care for specific medical conditions",
                  link: "/Specilazied-learn-more",
                  bgColor: "bg-purple-50",
                  iconColor: "text-orange-700",
                  borderColor: "border-purple-200",
                },
                {
                  icon: Clock,
                  title: "Urgent Care",
                  description:
                    "Prompt medical attention for non-emergency situations",
                  link: "/Care-Urgent-learn-more",
                  bgColor: "bg-orange-50",
                  iconColor: "text-orange-700",
                  borderColor: "border-orange-200",
                },
              ].map((item, idx) => (
                <Link to={item.link} key={idx} className="no-underline group">
                  <Card
                    className={`hover:shadow-xl transition-all h-full animate-color-change-2x-alternate ${
                      item.bgColor
                    } border ${item.borderColor} hover:border-${
                      item.iconColor.split("-")[1]
                    }-300`}
                  >
                    <CardContent className="p-8 flex flex-col items-center text-center">
                      <div
                        className={`h-16 w-16 rounded-full ${item.bgColor} border ${item.borderColor} flex items-center justify-center mb-6 group-hover:bg-white transition-colors`}
                      >
                        <item.icon className={`h-8 w-8 ${item.iconColor}`} />
                      </div>
                      <h3 className="font-bold text-xl mb-3 text-gray-900">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-lg">
                        {item.description}
                      </p>
                      <Button
                        variant="link"
                        className={`mt-6 ${item.iconColor} hover:${item.iconColor}/80`}
                      >
                        Learn more <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Specialists Section */}

        <section>
          <Specialties />
        </section>

        {/* Patient Categories */}
        <section className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 overflow-hidden mt-10">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl font-bold mb-4">
                Personalized Care for Every Age
              </h2>
              <p className="text-lg text-gray-600">
                Find treatments tailored to your specific needs
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Children's Health",
                  image:
                    "https://images.unsplash.com/photo-1516627145497-ae6968895b74?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1024&q=80",
                  link: "/children-health",
                },
                {
                  title: "Women's Health",
                  image:
                    "https://emi.parkview.com/media/Image/Dashboard_835_womens_heart_health_3_23.jpg",
                  link: "/women-health",
                },
                {
                  title: "Men's Health",
                  image:
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsvheSX7X_qYQjvWpCdAJBZWgpRFBIKL9zwA&s",
                  link: "/men-health",
                },
                {
                  title: "Senior's Health",
                  image:
                    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_Sog-GLsCfFbF-6FY5aowTc9H3leN_jYn_A&s",
                  link: "/senior-health",
                },
              ].map((category, idx) => (
                <Link to={category.link} key={idx} className="no-underline">
                  <Card className="hover:shadow-lg transition-shadow overflow-hidden animate-[rotate-in-center_0.6s_cubic-bezier(0.250,0.460,0.450,0.940)_both]">
                    <AspectRatio ratio={16 / 9}>
                      <img
                        src={category.image}
                        alt={category.title}
                        className="object-cover w-full h-full"
                      />
                    </AspectRatio>
                    <CardContent className="p-4 text-center">
                      <h3 className="font-semibold text-lg">
                        {category.title}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Mental Health Services */}
        <section className="py-20 bg-gradient-to-br from-[#f0f7ff] to-[#cde2fc]">
          <div className="container mx-auto px-8 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <img
                    src="https://img.freepik.com/premium-vector/mental-health-concept-illustration_86047-982.jpg?semt=ais_hybrid&w=740&q=80"
                    alt="Mental health support"
                    className="rounded-xl shadow-lg object-cover w-full h-auto"
                  />
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <h2 className="text-3xl font-bold mb-6">
                  Mental Health Support
                </h2>
                <p className="text-lg text-gray-600 mb-8">
                  Your emotional well-being matters. Medinet offers
                  compassionate, confidential care from licensed professionals —
                  tailored to your needs and available from the comfort of your
                  space.
                </p>
                <div className="space-y-4 mb-8">
                  {[
                    "Individual therapy and counseling sessions",
                    "Anxiety and depression management",
                    "Stress reduction techniques and coping strategies",
                    "Teletherapy options for remote support",
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-wellify-600 mt-0.5 mr-2 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <Link to="/mental-health">
                  <Button className="bg-wellify-600 hover:bg-wellify-700 text-white">
                    <Heart className="mr-2 h-5 w-5" />
                    Schedule a Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Find Healthcare Nearby */}
        <section>
          <HealthcareSearchSection />
        </section>

        {/* Ask a question section */}
        <section
          className="py-16 bg-gradient-to-r from-blue-200 to-blue-400 text-gray-900"
          aria-label="Ask a Health Question Form"
        >
          <div className="container mx-auto px-4 max-w-4xl">
            <h2 className="text-3xl font-bold mb-6 text-center">
              Ask a Health Question
            </h2>
            <p className="text-lg mb-8 text-center opacity-90">
              Get expert medical advice while maintaining complete privacy
            </p>

            <form
              className="bg-white/10 backdrop-blur-sm rounded-lg p-6 md:p-8"
              method="POST"
              action="/submit-question"
            >
              <div className="mb-6">
                <label
                  htmlFor="question"
                  className="block text-lg font-medium mb-2"
                >
                  What is your question?
                </label>
                <textarea
                  id="question"
                  name="question"
                  className="w-full px-4 py-3 rounded-lg text-gray-800"
                  rows={4}
                  placeholder="e.g. I am 25 year old male and have backache for last 2 months..."
                  required
                  aria-describedby="question-quality"
                ></textarea>
                <div
                  id="question-quality"
                  className="text-sm text-white/70 mt-1"
                >
                  Question Quality: Low
                </div>
              </div>

              <fieldset className="mb-6">
                <legend className="block text-lg font-medium mb-3">
                  I am looking for
                </legend>
                <div className="flex items-center space-x-6">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="questionType"
                      value="information"
                      className="h-5 w-5 text-blue-500"
                      checked={questionType === "information"}
                      onChange={() => setQuestionType("information")}
                      required
                    />
                    <span className="ml-2">Just information</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="questionType"
                      value="treatment"
                      className="h-5 w-5 text-blue-500"
                      checked={questionType === "treatment"}
                      onChange={() => setQuestionType("treatment")}
                    />
                    <span className="ml-2">Treatment details</span>
                  </label>
                </div>
              </fieldset>

              <div className="mb-6">
                <label
                  htmlFor="email"
                  className="block text-lg font-medium mb-2"
                >
                  Where should we send secure notifications?
                </label>
                <div className="space-y-4">
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="w-full px-4 py-3 rounded-lg text-gray-800"
                    placeholder="Your email address"
                    required
                  />
                  <div className="flex">
                    <select
                      name="phoneCountryCode"
                      className="px-4 py-3 rounded-l-lg text-gray-800 border-r border-gray-300 bg-gray-100"
                      aria-label="Country code"
                      defaultValue="+91"
                    >
                      <option value="+91">+91</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <input
                      type="tel"
                      name="phoneNumber"
                      className="flex-1 px-4 py-3 rounded-r-lg text-gray-800"
                      placeholder="Your mobile number"
                      pattern="[0-9]{10,15}"
                      aria-label="Mobile number"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-white text-blue-600 hover:bg-gray-100 font-bold py-3 px-6 rounded-lg text-lg transition duration-200"
              >
                Ask FREE Question Securely
              </button>

              <p className="text-sm text-white/80 mt-4 text-center">
                Complete privacy and anonymity guaranteed • Quick responses
              </p>
            </form>
          </div>
        </section>
      </div>
    </Layout>
  );
};

export default Services;
