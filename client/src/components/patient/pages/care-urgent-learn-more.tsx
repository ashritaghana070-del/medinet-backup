import { AlertTriangle, Bandage, ChevronDown, Clock, MapPin, Phone, Info, Plus, Minus } from 'lucide-react';
import { useState } from 'react';

const UrgentCarePage = () => {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [waitTime, setWaitTime] = useState<number | null>(null);
  const [faqExpanded, setFaqExpanded] = useState<number | null>(null);

  const checkWaitTime = () => {
    // Simulate API call
    setWaitTime(Math.floor(Math.random() * 30) + 5);
  };

  const faqs = [
    {
      question: "What's the difference between urgent care and the ER?",
      answer: "Urgent care centers handle non-life-threatening conditions like fevers, minor fractures, or infections. The ER is for severe, life-threatening conditions like chest pain, major trauma, or difficulty breathing."
    },
    {
      question: "Do I need an appointment for urgent care?",
      answer: "No, most urgent care centers accept walk-ins, though some offer online check-in to reduce wait times."
    },
    {
      question: "What should I bring to urgent care?",
      answer: "Bring your ID, insurance card, list of medications, and any relevant medical history. Payment method for any copays or self-pay costs."
    },
    {
      question: "Can urgent care handle X-rays and lab tests?",
      answer: "Yes, most centers have on-site X-ray and basic lab testing capabilities for fractures, infections, and other common conditions."
    }
  ];

  const preparationTips = [
    "Write down symptoms and when they started",
    "Note any medications you're taking",
    "Bring vaccination records if needed",
    "Have your pharmacy's contact information ready",
    "Wear comfortable clothing for easy examination"
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-orange-800 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Urgent Care Center</h1>
          <p className="text-xl mb-6">Prompt medical attention for non-emergency situations</p>
          <div className="flex flex-wrap justify-center gap-4">
            <div className="bg-orange-500/30 p-4 rounded-lg flex items-center">
              <Clock className="mr-2" /> Open 7 Days a Week: 8AM - 8PM
            </div>
            <div className="bg-orange-500/30 p-4 rounded-lg flex items-center">
              <MapPin className="mr-2" /> 123 Medical Drive, Healthville
            </div>
            <div className="bg-orange-500/30 p-4 rounded-lg flex items-center">
              <Phone className="mr-2" /> (555) 123-4567
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 container mx-auto px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* When to Visit */}
          <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <AlertTriangle className="mr-3" /> When to Choose Urgent Care
            </h2>
            <p className="mb-4">Urgent care bridges the gap between primary care and emergency rooms for illnesses and injuries that need prompt attention but aren't life-threatening.</p>
            
            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-bold text-green-600 mb-2">✔ Choose Urgent Care For:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start"><Plus className="mr-2 mt-1 flex-shrink-0 text-green-500" size={16} /> Fever or flu symptoms</li>
                  <li className="flex items-start"><Plus className="mr-2 mt-1 flex-shrink-0 text-green-500" size={16} /> Minor cuts requiring stitches</li>
                  <li className="flex items-start"><Plus className="mr-2 mt-1 flex-shrink-0 text-green-500" size={16} /> Sprains and possible fractures</li>
                  <li className="flex items-start"><Plus className="mr-2 mt-1 flex-shrink-0 text-green-500" size={16} /> Ear infections or sinus pain</li>
                  <li className="flex items-start"><Plus className="mr-2 mt-1 flex-shrink-0 text-green-500" size={16} /> Mild to moderate asthma</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <h3 className="font-bold text-red-600 mb-2">✖ Go to ER For:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start"><Minus className="mr-2 mt-1 flex-shrink-0 text-red-500" size={16} /> Chest pain or difficulty breathing</li>
                  <li className="flex items-start"><Minus className="mr-2 mt-1 flex-shrink-0 text-red-500" size={16} /> Severe head trauma</li>
                  <li className="flex items-start"><Minus className="mr-2 mt-1 flex-shrink-0 text-red-500" size={16} /> Uncontrolled bleeding</li>
                  <li className="flex items-start"><Minus className="mr-2 mt-1 flex-shrink-0 text-red-500" size={16} /> Loss of consciousness</li>
                  <li className="flex items-start"><Minus className="mr-2 mt-1 flex-shrink-0 text-red-500" size={16} /> Severe burns</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Treated Conditions */}
          <div 
            className="bg-orange-50 rounded-lg overflow-hidden cursor-pointer border-l-4 border-orange-500"
            onClick={() => setExpandedSection(expandedSection === 'conditions' ? null : 'conditions')}
          >
            <div className="p-6 flex justify-between items-center">
              <h2 className="text-2xl font-semibold flex items-center">
                <Bandage className="mr-3" /> Common Conditions We Treat
              </h2>
              <ChevronDown className={`transition-transform ${expandedSection === 'conditions' ? 'rotate-180' : ''}`} />
            </div>
            {expandedSection === 'conditions' && (
              <div className="px-6 pb-6 pt-0 grid md:grid-cols-2 gap-8">
                <div className="bg-white p-4 rounded-lg shadow">
                  <h3 className="font-medium text-lg mb-3 text-orange-700">Illnesses</h3>
                  <ul className="space-y-2">
                    <li>• Fever, cold, and flu symptoms</li>
                    <li>• Ear infections and sinusitis</li>
                    <li>• Strep throat and sore throat</li>
                    <li>• Urinary tract infections</li>
                    <li>• Pink eye and styes</li>
                    <li>• Skin rashes and infections</li>
                    <li>• Mild to moderate asthma attacks</li>
                    <li>• Allergic reactions (non-severe)</li>
                  </ul>
                </div>
                <div className="bg-white p-4 rounded-lg shadow">
                  <h3 className="font-medium text-lg mb-3 text-orange-700">Injuries</h3>
                  <ul className="space-y-2">
                    <li>• Sprains and strains</li>
                    <li>• Minor fractures (fingers, toes)</li>
                    <li>• Minor burns and sunburns</li>
                    <li>• Small cuts requiring stitches</li>
                    <li>• Insect bites and stings</li>
                    <li>• Foreign object removal</li>
                    <li>• Minor sports injuries</li>
                    <li>• Back and joint pain</li>
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Services Offered */}
          <div className="bg-orange-50 p-6 rounded-lg border-l-4 border-orange-500">
            <h2 className="text-2xl font-semibold mb-4">Services Available</h2>
            <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
              {['X-rays', 'Lab Testing', 'Vaccinations', 'Physicals', 'Stitches', 'IV Fluids', 'EKG', 'Splinting', 'TB Testing'].map(service => (
                <div key={service} className="bg-white px-4 py-3 rounded shadow-sm flex items-center">
                  <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                  {service}
                </div>
              ))}
            </div>
          </div>

          {/* Preparation Tips */}
          <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
            <h2 className="text-2xl font-semibold mb-4 flex items-center">
              <Info className="mr-3" /> How to Prepare for Your Visit
            </h2>
            <div className="grid sm:grid-cols-2 gap-4 mt-4">
              {preparationTips.map((tip, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-blue-100 p-2 rounded-full mr-3">
                    <span className="text-blue-600 font-bold">{index + 1}</span>
                  </div>
                  <p>{tip}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-10">
            <h2 className="text-2xl font-semibold mb-6 text-center">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div 
                  key={index} 
                  className="border rounded-lg overflow-hidden cursor-pointer"
                  onClick={() => setFaqExpanded(faqExpanded === index ? null : index)}
                >
                  <div className="p-4 flex justify-between items-center bg-gray-50">
                    <h3 className="font-medium">{faq.question}</h3>
                    <ChevronDown className={`transition-transform ${faqExpanded === index ? 'rotate-180' : ''}`} />
                  </div>
                  {faqExpanded === index && (
                    <div className="p-4 bg-white">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Wait Time Checker */}
          <div className="bg-orange-50 p-6 rounded-lg text-center mt-10">
            <h2 className="text-2xl font-semibold mb-4">Current Wait Times</h2>
            {waitTime ? (
              <div className="text-3xl font-bold text-orange-600 my-6">
                Approximately {waitTime} minutes
              </div>
            ) : (
              <p className="mb-6">Check our current wait time to plan your visit</p>
            )}
            <button 
              className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-lg text-lg font-medium transition-colors"
              onClick={checkWaitTime}
            >
              {waitTime ? 'Refresh Wait Time' : 'Check Wait Time'}
            </button>
            <p className="text-sm text-gray-600 mt-4">Wait times are approximate and may vary based on patient volume</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default UrgentCarePage;