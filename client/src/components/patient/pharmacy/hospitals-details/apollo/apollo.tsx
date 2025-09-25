import React from "react";
import { useNavigate, Link } from "react-router-dom";
import HospitalHero from "./DD-hospital-hero";
import HospitalContactInfo from "./DD-hospital-contact-info";
import { ArrowRight, Stethoscope, Calendar, ArrowLeft } from "lucide-react"; // Added ArrowLeft


export default function HomePage() {
  const navigate = useNavigate();

  return (
  
      <div className="min-h-screen bg-gray-50">
        {/* Navigation Header */}
        <nav className="bg-white shadow-sm sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              {/* Left Section - Back Button and Logo */}
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => navigate("/services")}
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                    <Stethoscope className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-2xl font-bold text-gray-900">AIIMS Bhubaneswar</span>
                </div>
              </div>

              {/* Right Section - Navigation Links */}
              <div className="flex items-center space-x-4">
                <Link
                  to="/DD-my-appointment"
                  className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 font-medium transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>My Appointments</span>
                </Link>
                <Link to="/DD-Dashboard" className="text-gray-600 hover:text-gray-900 font-medium transition-colors">
                  Dashboard
                </Link>
              </div>
            </div>
          </div>
        </nav>

        {/* Main Content */}
        <main>
          {/* Hospital Hero Section */}
          <HospitalHero />

          {/* Contact Information */}
          <HospitalContactInfo />
        </main>
      </div>
   
  );
}