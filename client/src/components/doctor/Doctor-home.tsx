import React, { useState } from 'react';
import { CheckCircle, Apple, Smartphone, Star, Users, Shield, Clock, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';
import Footer from '../doctor/Doctor-footer';
import Navbar from '../doctor/doctor-navbar';
import VoiceAssistant from '../patient/chatbot/VoiceAssistant';
import AICounselingBot from '../doctor/Doctor-chatbot';
// Interfaces for type safety
interface Feature {
  title: string;
  description: string;
  icon: string;
}

interface Stat {
  value: string;
  label: string;
}

interface Testimonial {
  patientName: string;
  feedback: string;
  rating: number;
}

interface PricingPlan {
  name: string;
  price: string;
  period: string;
  features: string[];
  popular?: boolean;
  description: string;
}

// Mock data
const doctor = {
  name: 'Emily Carter',
  fullName: 'Dr. Emily Carter, MD',
  specialization: 'Neurology',
  experience: '15+',
};

const features: Feature[] = [
  {
    title: 'Patient Management',
    description: 'Comprehensive tools to manage patient records, appointments, and treatment plans.',
    icon: '📋',
  },
  {
    title: 'Telemedicine',
    description: 'Secure video consultations with patients from anywhere.',
    icon: '📹',
  },
  {
    title: 'Medical Analytics',
    description: 'Advanced analytics to track patient outcomes and practice performance.',
    icon: '📊',
  },
  {
    title: 'E-Prescriptions',
    description: 'Generate and send prescriptions digitally with built-in drug interaction checks.',
    icon: '💊',
  },
  {
    title: 'Medical Records',
    description: 'Secure, centralized access to patient histories, lab results, and imaging reports.',
    icon: '📁',
  },
  {
    title: 'Billing & Insurance',
    description: 'Streamlined billing processes and insurance claim management.',
    icon: '💰',
  },
];

const stats: Stat[] = [
  { value: '10,000+', label: 'Patients Served' },
  { value: '500+', label: 'Medical Professionals' },
  { value: '24/7', label: 'Support Available' },
  { value: '98%', label: 'Satisfaction Rate' },
];

const testimonials: Testimonial[] = [
  {
    patientName: 'John Doe',
    feedback: "Dr. Carter's expertise and care made my recovery seamless. Highly recommend!",
    rating: 5,
  },
  {
    patientName: 'Sarah Lee',
    feedback: 'The telemedicine feature is a game-changer. Convenient and professional!',
    rating: 4,
  },
  {
    patientName: 'Michael Johnson',
    feedback: 'Medinet+ Circle membership has been worth every penny. Priority care when I need it most.',
    rating: 5,
  },
];

const pricingPlans: PricingPlan[] = [
  {
    name: 'Basic',
    price: '₹0',
    period: 'Forever',
    description: 'Essential healthcare services for individuals',
    features: [
      'Basic doctor consultations',
      'Access to health records',
      'Appointment booking',
      'Medicine reminders',
      'Basic health tracking'
    ]
  },
  {
    name: 'Medinet+ Circle',
    price: '₹999',
    period: 'per year',
    description: 'Premium healthcare membership with exclusive benefits',
    popular: true,
    features: [
      'Priority doctor consultations',
      'Unlimited health queries',
      'Free diagnostic tests (up to ₹2000)',
      'Home sample collection',
      'Personalized health plans',
      'Family health vault',
      'Emergency consultation credits',
      '24/7 health helpline'
    ]
  },
  {
    name: 'Medinet+ ProHealth',
    price: '₹2,499',
    period: 'per year',
    description: 'Advanced health management with AI-powered insights',
    features: [
      'All Circle benefits',
      'AI-powered health insights',
      'Predictive health assessments',
      'Comprehensive annual checkups',
      'Specialist consultations included',
      'Advanced health analytics',
      'Wellness coaching sessions',
      'Priority emergency services'
    ]
  }
];



// Simple Footer Component


// Simple AnimatedCard Component
const AnimatedCard = ({ title, description, icon, index }: { title: string; description: string; icon: string; index: number }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
    >
      <div className="text-center">
        <span className="text-4xl mb-4 block">{icon}</span>
        <h3 className="text-xl font-semibold text-indigo-700 mb-2">{title}</h3>
        <p className="text-gray-700">{description}</p>
      </div>
    </motion.div>
  );
};

const HomePage: React.FC = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <VoiceAssistant />
      <AICounselingBot />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-indigo-600 to-purple-700 text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                India's Most Trusted <span className="text-yellow-300">Digital Healthcare</span> Platform
              </h1>
              <p className="text-xl mb-8 opacity-90">
                Complete healthcare solutions with 40+ years of medical excellence, AI-powered insights, and 24/7 availability.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold text-lg shadow-lg"
                >
                  Get Started Free
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold text-lg hover:bg-white hover:text-indigo-600 transition-all"
                >
                  Book Consultation
                </motion.button>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="hidden md:block"
            >
              <img
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80"
                alt="Doctor using Medinet+ platform"
                className="rounded-xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Stats Dashboard */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Healthcare Excellence in Numbers
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Trusted by millions across India for comprehensive healthcare solutions
            </p>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: 'Daily Consultations', value: '25,000+', icon: '👩‍⚕️' },
              { label: 'Diagnostic Tests', value: '10M+', icon: '🔬' },
              { label: 'Collection Centers', value: '2,000+', icon: '🏥' },
              { label: 'Medical Specialists', value: '100+', icon: '🩺' },
            ].map((metric, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-indigo-50 p-6 rounded-lg shadow-md text-center hover:shadow-lg transition-shadow"
              >
                <span className="text-4xl mb-2 block">{metric.icon}</span>
                <h3 className="text-xl font-semibold text-indigo-700">{metric.label}</h3>
                <p className="text-3xl font-bold text-gray-800">{metric.value}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Complete <span className="text-indigo-600">Healthcare Ecosystem</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Everything you need for modern healthcare management in one platform
            </p>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedCard key={index} index={index} title={feature.title} description={feature.description} icon={feature.icon} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Choose Your <span className="text-indigo-600">Healthcare Plan</span>
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
              Flexible pricing options to suit your healthcare needs and budget
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`relative bg-white rounded-2xl shadow-lg p-8 ${
                  plan.popular ? 'ring-2 ring-indigo-500 scale-105' : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-indigo-500 text-white px-4 py-2 rounded-full text-sm font-medium">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                  <p className="text-gray-600 mb-4">{plan.description}</p>
                  <div className="flex items-baseline justify-center">
                    <span className="text-4xl font-bold text-indigo-600">{plan.price}</span>
                    <span className="text-gray-500 ml-2">/{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-3 flex-shrink-0" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 px-6 rounded-lg font-semibold ${
                    plan.popular
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                  } transition-colors`}
                >
                  {plan.price === '₹0' ? 'Get Started Free' : 'Choose Plan'}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Medinet+ About Us Section */}
      <section className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              ABOUT US
            </h2>
          </motion.div>
          
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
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
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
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
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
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
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h6 className="text-2xl font-bold text-indigo-700">
                Diagnostic Tests Made Easy with Medinet+
              </h6>
              <p className="text-gray-700 leading-relaxed">
                Manage your health with comprehensive check-ups from Medinet+
                Diagnostics. We offer an extensive range of laboratory services
                with accurate diagnostic results. Access India's most trusted
                diagnostic services through our platform.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h6 className="text-2xl font-bold text-indigo-700">
                Convenient Home Sample Collection
              </h6>
              <p className="text-gray-700 leading-relaxed">
                Regular health monitoring is essential for early disease
                detection and prevention. Medinet+ provides hassle-free home
                sample collection services. Book tests online and our certified
                phlebotomists will collect samples at your convenience. We offer
                a comprehensive range of tests including{" "}
                <strong className="font-semibold text-indigo-700">
                  Full Body Checkup | RT-PCR Test | Renal Profile Test |
                  Hemogram Test | Lipid Profile Test | Thyroid Profile Test |
                  D-Dimer Test | Complete Blood Count (CBC) | Liver Function
                  Test | Vitamin Panels
                </strong>{" "}
                and 1000+ more tests.
              </p>
              <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-4">
                {[
                  "Certified sample collection professionals",
                  "Transparent and competitive pricing",
                  "Digital reports within 24-48 hours",
                ].map((item, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-start"
                  >
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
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
            </motion.div>
          </div>
        </div>
      </section>

      {/* App Download Section */}
      <section className="py-20 bg-gradient-to-br from-blue-200 to-blue-400 text-cyan-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative w-full max-w-xl mx-auto"
            >
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Medinet+ Mobile App"
                className="w-full h-auto object-contain rounded-xl shadow-2xl"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Healthcare in Your Pocket
              </h2>
              <p className="text-lg md:text-xl opacity-90">
                Download the Medinet+ app to access all our services on the go.
                Available for iOS and Android devices.
              </p>
              
              <div className="space-y-4">
                {[
                  {
                    icon: <Clock className="h-5 w-5 text-green-600" />,
                    title: "24/7 Access",
                    description: "Healthcare services available anytime, anywhere"
                  },
                  {
                    icon: <Shield className="h-5 w-5 text-green-600" />,
                    title: "Secure Messaging",
                    description: "Direct communication with healthcare providers"
                  },
                  {
                    icon: <Users className="h-5 w-5 text-green-600" />,
                    title: "Appointment Management",
                    description: "Book, reschedule, or cancel appointments"
                  },
                  {
                    icon: <Star className="h-5 w-5 text-green-600" />,
                    title: "Health Tracking",
                    description: "Monitor vital signs and health metrics"
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-4"
                  >
                    <div className="text-2xl text-green-600">{item.icon}</div>
                    <div className="space-y-2">
                      <h6 className="font-semibold">{item.title}</h6>
                      <p className="text-gray-700">{item.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;