import React, { useState } from 'react';
import CancerTypesSection from '../store/CancerTypesSection.tsx';
import { 
  FaUserMd, FaPills, FaHandHoldingHeart, 
  FaFlask, FaHandsHelping, FaChartLine,
  FaChevronRight, FaPhoneAlt, FaShieldAlt,FaChevronDown, FaChevronUp
} from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { Layout } from "./Layout";

const CancerCarePage = () => {
  const [activeService, setActiveService] = useState<string | null>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Data
  const services = [
    {
      id: 'second-opinion',
      icon: <FaUserMd className="text-blue-600 text-2xl" />,
      title: "Second Opinion",
      description: "Get expert reviews of your diagnosis and treatment plan"
    },
    {
      id: 'medicines',
      icon: <FaPills className="text-purple-600 text-2xl" />,
      title: "Cancer Medicines",
      description: "Authentic drugs with discounts and doorstep delivery"
    },
    {
      id: 'financial-aid',
      icon: <FaHandHoldingHeart className="text-green-600 text-2xl" />,
      title: "Financial Support",
      description: "Access government schemes and crowdfunding options"
    },
    {
      id: 'diagnostics',
      icon: <FaFlask className="text-red-600 text-2xl" />,
      title: "Book Tests",
      description: "CT scans, biopsies, and other cancer diagnostics"
    },
    {
      id: 'support-programs',
      icon: <FaHandsHelping className="text-orange-600 text-2xl" />,
      title: "Patient Support",
      description: "Free medicines, nurse visits, and counseling"
    },
    {
      id: 'ngo',
      icon: <FaChartLine className="text-teal-600 text-2xl" />,
      title: "NGO Support",
      description: "Connect with trusted cancer charities"
    }
  ];

  const faqs = [
    {
      question: "How accurate are second opinions?",
      answer: "Our partner network includes oncologists from Tata Memorial and other premier institutes with >90% diagnostic accuracy."
    },
    {
      question: "Do you provide generic cancer drugs?",
      answer: "Yes, we offer FDA/DCGI-approved generics at 30-70% lower costs with identical efficacy to branded versions."
    },
    {
      question: "What financial aid options exist?",
      answer: "We help access PMJAY, state cancer schemes, and partner with Ketto/Milaap for crowdfunding."
    }
  ];

  const stats = [
    { value: "2.25M+", label: "Patients Supported" },
    { value: "95%", label: "Medicine Availability" },
    { value: "50+", label: "Partner Hospitals" },
    { value: "24/7", label: "Helpline Access" }
  ];

  return (
    <Layout>
    <div className="min-h-screen bg-gray-50 mt-16">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-blue-900 to-purple-800 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1470')] bg-cover"></div>
        
        <div className="max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Access to Quality Cancer Care <br className="hidden md:block" /> 
              <span className="text-blue-300">Does Not Occur By Chance</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Welify connects you to India's leading oncologists, affordable medicines, and comprehensive support programs.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-800 px-6 py-3 rounded-lg font-semibold shadow-lg flex items-center"
              >
                Get Second Opinion <FaChevronRight className="ml-2" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg flex items-center"
              >
                Explore Specialists <FaChevronRight className="ml-2" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              whileHover={{ y: -5 }}
              onClick={() => setActiveService(service.id)}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg cursor-pointer transition-all border-l-4 border-blue-500"
            >
              <div className="flex items-start">
                <div className="bg-blue-50 p-3 rounded-full mr-4">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{service.title}</h3>
                  <p className="text-gray-600">{service.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Stats Bar */}
      <div className="bg-blue-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-6 rounded-lg shadow-sm"
              >
                <p className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</p>
                <p className="text-gray-600">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <div>
            <CancerTypesSection />
      </div>

      {/* Second Opinion Section */}
      <div id="second-opinion" className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/2 p-8 md:p-12">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Expert Second Opinion</h2>
              <ul className="space-y-4 mb-8">
                {[
                  "Review by top oncologists from Tata Memorial, AIIMS & more",
                  "48-hour turnaround time",
                  "Personalized treatment recommendations",
                  "Cost comparison across hospitals"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <FaChevronRight className="text-green-600 text-xs" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-md">
                Start Second Opinion Process
              </button>
            </div>
            <div className="md:w-1/2 bg-blue-50 flex items-center justify-center p-8">
              <img 
                src="https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=1470" 
                alt="Doctor consultation"
                className="rounded-lg shadow-md w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Medicine Section */}
      <div id="medicines" className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Cancer Medicines & Supplements</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <FaPills className="text-purple-600 mr-3" /> 
                Essential Medications
              </h3>
              <div className="space-y-4">
                {[
                  "Chemotherapy drugs (Cisplatin, Paclitaxel)",
                  "Targeted therapy (Trastuzumab, Imatinib)",
                  "Immunotherapy (Pembrolizumab, Nivolumab)",
                  "Hormone therapy (Tamoxifen, Letrozole)"
                ].map((item, index) => (
                  <div key={index} className="flex items-center p-3 hover:bg-purple-50 rounded-lg transition-colors">
                    <div className="bg-purple-100 p-2 rounded-full mr-4">
                      <FaChevronRight className="text-purple-600 text-sm" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-8 rounded-xl shadow-md">
              <h3 className="text-2xl font-semibold text-gray-800 mb-6 flex items-center">
                <FaPills className="text-orange-500 mr-3" /> 
                Supportive Care
              </h3>
              <div className="space-y-4">
                {[
                  "Anti-nausea (Ondansetron, Aprepitant)",
                  "Pain management (Morphine, Fentanyl)",
                  "Nutritional supplements (Omega-3, Whey protein)",
                  "Ayurvedic adjuncts (Curcumin, Ashwagandha)"
                ].map((item, index) => (
                  <div key={index} className="flex items-center p-3 hover:bg-orange-50 rounded-lg transition-colors">
                    <div className="bg-orange-100 p-2 rounded-full mr-4">
                      <FaChevronRight className="text-orange-500 text-sm" />
                    </div>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="mt-8 text-center">
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg">
              View Full Medicine Catalog
            </button>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Frequently Asked Questions</h2>
        
        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="border border-gray-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center focus:outline-none"
              >
                <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                {expandedFaq === index ? (
                  <FaChevronUp className="text-blue-500" />
                ) : (
                  <FaChevronDown className="text-blue-500" />
                )}
              </button>
              <AnimatePresence>
                {expandedFaq === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-6 pb-4 text-gray-600"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-blue-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-6">Need Immediate Assistance?</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Our cancer care specialists are available 24/7 to guide you through treatment options, side effect management, and emotional support.
          </p>
          <button className="bg-white text-blue-800 hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold text-lg shadow-lg flex items-center mx-auto">
            <FaPhoneAlt className="mr-3" /> Call Helpline: 1800-123-4567
          </button>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="bg-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {[
              { text: "Verified Medicines", icon: <FaShieldAlt className="text-green-600 text-3xl" /> },
              { text: "HIPAA Compliant", icon: <FaShieldAlt className="text-blue-600 text-3xl" /> },
              { text: "100% Confidential", icon: <FaShieldAlt className="text-purple-600 text-3xl" /> }
            ].map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                {badge.icon}
                <p className="mt-2 font-medium text-gray-700">{badge.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
      </Layout>
  );
};

export default CancerCarePage;