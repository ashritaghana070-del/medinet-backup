import { useState } from 'react';
import { Layout } from '../pages/Layout';
import { ChevronDown, Search, MapPin, Clock, DollarSign, Star } from 'lucide-react'; // Assuming lucide-react for icons

const SurgeryPage = () => {
  const [selectedCity, setSelectedCity] = useState('Bangalore');
  const [selectedAilment, setSelectedAilment] = useState('');
  const [selectedHospital, setSelectedHospital] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState(''); // Added email field for better user contact
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState('ailments'); // Now using activeTab for tabbed content
  const [searchQuery, setSearchQuery] = useState(''); // Added search for hospitals/ailments

  // Expanded cities list
  const cities = [
    { name: 'Bangalore', icon: '🌆' },
    { name: 'Delhi', icon: '🏛️' },
    { name: 'Mumbai', icon: '🌉' },
    { name: 'Hyderabad', icon: '🕌' },
    { name: 'Chennai', icon: '🏖️' },
    { name: 'Kolkata', icon: '🌉' },
    { name: 'Pune', icon: '🏰' },
    { name: 'Ahmedabad', icon: '🕌' },
  ];

  // Expanded ailments with more details
  const ailments = [
    { name: 'Piles', icon: '🩹', recovery: '2-3 days', cost: '₹15,000-25,000', description: 'Minimally invasive treatment for hemorrhoids.' },
    { name: 'Hernia Treatment', icon: '🦵', recovery: '1-2 weeks', cost: '₹25,000-40,000', description: 'Surgical repair of hernia with mesh.' },
    { name: 'Kidney Stone', icon: '💎', recovery: '3-5 days', cost: '₹35,000-50,000', description: 'Laser lithotripsy for stone removal.' },
    { name: 'Cataract', icon: '👁️', recovery: '1 day', cost: '₹10,000-20,000', description: 'Phacoemulsification with IOL implant.' },
    { name: 'Varicose Veins', icon: '🦵', recovery: '2 weeks', cost: '₹40,000-60,000', description: 'Endovenous laser ablation.' },
    { name: 'Gallstone', icon: '🟡', recovery: '1 week', cost: '₹30,000-45,000', description: 'Laparoscopic cholecystectomy.' },
    { name: 'Appendectomy', icon: '🔪', recovery: '1 week', cost: '₹20,000-35,000', description: 'Removal of inflamed appendix.' },
    { name: 'Thyroid Surgery', icon: '🦋', recovery: '1-2 weeks', cost: '₹25,000-40,000', description: 'Thyroidectomy for nodules or cancer.' },
  ];

  // Expanded hospitals with more data
  const hospitals = [
    { 
      name: 'AIIMS Delhi', 
      type: 'Government Hospital',
      icon: '🏥',
      specialties: ['Cardiac Surgery', 'Neuro Surgery', 'Oncology', 'Urology'],
      rating: 4.8,
      doctors: 250,
      location: 'Delhi',
      waitTime: '2-4 weeks',
    },
    { 
      name: 'PGI Chandigarh', 
      type: 'Government Hospital',
      icon: '🏥',
      specialties: ['General Surgery', 'Orthopedics', 'Urology', 'Pediatrics'],
      rating: 4.7,
      doctors: 180,
      location: 'Chandigarh',
      waitTime: '1-3 weeks',
    },
    { 
      name: 'NIMHANS Bangalore', 
      type: 'Government Hospital',
      icon: '🏥',
      specialties: ['Neuro Surgery', 'Psychiatry', 'Neurology', 'Spine Surgery'],
      rating: 4.6,
      doctors: 120,
      location: 'Bangalore',
      waitTime: '3-5 weeks',
    },
    { 
      name: 'Apollo Hospitals', 
      type: 'Private Partner',
      icon: '🔗',
      specialties: ['All Major Surgeries', 'Minimally Invasive', 'Robotic Surgery'],
      rating: 4.9,
      doctors: 300,
      location: 'Multiple Cities',
      waitTime: '1-2 days',
    },
    { 
      name: 'Fortis Hospitals', 
      type: 'Private Partner',
      icon: '🔗',
      specialties: ['Cardiac Care', 'Orthopedics', 'Transplant', 'Oncology'],
      rating: 4.8,
      doctors: 280,
      location: 'Multiple Cities',
      waitTime: '2-3 days',
    },
    { 
      name: 'Manipal Hospitals', 
      type: 'Private Partner',
      icon: '🔗',
      specialties: ['Multi-Specialty', 'Emergency Care', 'ICU Services'],
      rating: 4.7,
      doctors: 200,
      location: 'Bangalore',
      waitTime: '1 week',
    },
  ];

  // Filter hospitals based on selected city and search query
  const filteredHospitals = hospitals.filter(h => 
    (h.location === selectedCity || h.location === 'Multiple Cities') &&
    h.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Filter ailments based on search query
  const filteredAilments = ailments.filter(a => 
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const surgicalProcedures = [
    { name: 'Laparoscopic', description: 'Minimally invasive surgery with small incisions', icon: '🔍' },
    { name: 'Robotic', description: 'Precision robotic-assisted surgery for complex procedures', icon: '🤖' },
    { name: 'Laser', description: 'Advanced laser treatments for precise tissue removal', icon: '💫' },
    { name: 'Endoscopic', description: 'Internal examination and treatment using endoscopes', icon: '📹' },
  ];

  const testimonials = [
    {
      name: 'Rahul Sharma',
      city: 'Delhi',
      text: 'Got my hernia surgery done at AIIMS through this platform. The process was smooth and transparent.',
      rating: 5,
      hospital: 'AIIMS Delhi',
      image: 'https://via.placeholder.com/64?text=RS', // Placeholder image
    },
    {
      name: 'Priya Patel',
      city: 'Mumbai',
      text: 'Excellent platform connecting patients with government hospitals. Saved 60% on my surgery costs.',
      rating: 5,
      hospital: 'JJ Hospital',
      image: 'https://via.placeholder.com/64?text=PP',
    },
    {
      name: 'Amit Kumar',
      city: 'Bangalore',
      text: 'Quick and efficient booking for my cataract surgery. Highly recommended!',
      rating: 4.5,
      hospital: 'NIMHANS Bangalore',
      image: 'https://via.placeholder.com/64?text=AK',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    // Basic validation
    if (!name || !phone || !email || !selectedAilment || !selectedHospital) {
      alert('Please fill all required fields.');
      return;
    }
    console.log({ selectedCity, selectedAilment, selectedHospital, name, email, phone });
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setSelectedAilment('');
      setSelectedHospital('');
      setName('');
      setEmail('');
      setPhone('');
    }, 3000);
  };

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
    ));
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Upgraded Hero Section with better gradient and animation */}
        <div className="relative bg-gradient-to-br from-green-600 to-blue-600 text-white py-24 overflow-hidden">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute inset-0 opacity-10 animate-pulse" style={{ backgroundImage: 'radial-gradient(circle, white 10%, transparent 10%)', backgroundSize: '50px 50px' }}></div>
          <div className="container mx-auto px-4 text-center relative z-10">
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight animate-fade-in">
              Top Surgeons and Surgical Care
            </h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">Connecting you with government hospitals and private partners for affordable, high-quality surgeries.</p>
            
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <div className="bg-white bg-opacity-20 px-6 py-3 rounded-full backdrop-blur-md font-medium">🏥 50+ Government Hospitals</div>
              <div className="bg-white bg-opacity-20 px-6 py-3 rounded-full backdrop-blur-md font-medium">👨‍⚕️ 500+ Expert Surgeons</div>
              <div className="bg-white bg-opacity-20 px-6 py-3 rounded-full backdrop-blur-md font-medium">💰 Up to 60% Cost Savings</div>
            </div>
          </div>
        </div>

        {/* How It Works - Added icons and better spacing */}
        <div className="container mx-auto px-4 py-16">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">How Our Platform Works</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: 1, title: 'Choose Hospital', desc: 'Select from government hospitals or partner clinics', icon: <MapPin className="w-8 h-8" /> },
              { step: 2, title: 'Find Surgeon', desc: 'Browse profiles of experienced surgeons', icon: <Search className="w-8 h-8" /> },
              { step: 3, title: 'Book Consultation', desc: 'Free initial consultation with specialists', icon: <Clock className="w-8 h-8" /> },
              { step: 4, title: 'Get Treatment', desc: 'Complete your surgery with best care', icon: <DollarSign className="w-8 h-8" /> },
            ].map((item) => (
              <div key={item.step} className="text-center group">
                <div className="bg-blue-100 w-16 h-16 mx-auto rounded-full flex items-center justify-center text-blue-600 mb-4 text-2xl group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="font-bold mb-2 text-lg">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabbed Content for Ailments, Hospitals, Procedures */}
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-4xl font-bold text-center mb-8 text-gray-800">Explore Our Services</h2>
          
          {/* Tabs */}
          <div className="flex justify-center mb-8 border-b">
            {['ailments', 'hospitals', 'procedures'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 font-medium text-sm md:text-base capitalize ${activeTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder={`Search ${activeTab}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 pl-10"
              />
              <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === 'ailments' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {filteredAilments.map((ailment, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow hover:scale-105">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{ailment.icon}</span>
                    <div>
                      <h3 className="font-bold text-lg">{ailment.name}</h3>
                      <p className="text-sm text-gray-600">{ailment.description}</p>
                    </div>
                  </div>
                  <div className="flex justify-between text-sm text-gray-600 mb-4">
                    <span><Clock className="inline w-4 h-4 mr-1" /> {ailment.recovery}</span>
                    <span><DollarSign className="inline w-4 h-4 mr-1" /> {ailment.cost}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedAilment(ailment.name)}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Select & Book
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'hospitals' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
              {filteredHospitals.map((hospital, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow hover:scale-105">
                  <div className="flex items-center mb-4">
                    <span className="text-3xl mr-3">{hospital.icon}</span>
                    <div>
                      <h3 className="font-bold text-lg">{hospital.name}</h3>
                      <span className={`text-sm px-2 py-1 rounded-full ${hospital.type === 'Government Hospital' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>
                        {hospital.type}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                      {renderStars(hospital.rating)}
                      <span className="ml-2 text-sm text-gray-600">{hospital.rating}</span>
                    </div>
                    <span className="text-sm text-gray-600">{hospital.doctors}+ doctors</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 mb-3">
                    <MapPin className="w-4 h-4 mr-1" /> {hospital.location}
                    <Clock className="w-4 h-4 ml-4 mr-1" /> Wait: {hospital.waitTime}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {hospital.specialties.slice(0, 3).map((spec, i) => (
                      <span key={i} className="bg-gray-100 px-2 py-1 rounded text-xs text-gray-700">
                        {spec}
                      </span>
                    ))}
                  </div>
                  <button 
                    onClick={() => setSelectedHospital(hospital.name)}
                    className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    View Surgeons
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'procedures' && (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
              {surgicalProcedures.map((proc, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow hover:scale-105 text-center">
                  <span className="text-4xl mb-4 block">{proc.icon}</span>
                  <h3 className="font-bold text-lg mb-2">{proc.name}</h3>
                  <p className="text-sm text-gray-600">{proc.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Consultation Form Section - Upgraded with email and better UI */}
        <div className="bg-gradient-to-br from-blue-50 to-green-50 py-20">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="flex flex-col md:flex-row gap-12">
              <div className="md:w-1/2">
                <h2 className="text-4xl font-bold text-gray-800 mb-6">Book Your Hospital Consultation</h2>
                <p className="text-xl text-gray-600 mb-8">
                  Connect with top government hospitals and private partners for transparent, affordable surgical care.
                </p>
                
                <div className="space-y-6">
                  <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="font-bold text-lg mb-3">🏥 Government Hospital Benefits</h3>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center"><ChevronDown className="w-4 h-4 mr-2 text-green-500" /> Subsidized treatment costs</li>
                      <li className="flex items-center"><ChevronDown className="w-4 h-4 mr-2 text-green-500" /> Experienced senior surgeons</li>
                      <li className="flex items-center"><ChevronDown className="w-4 h-4 mr-2 text-green-500" /> Advanced medical equipment</li>
                      <li className="flex items-center"><ChevronDown className="w-4 h-4 mr-2 text-green-500" /> Insurance and scheme support</li>
                    </ul>
                  </div>
                  
                  <div className="bg-white p-6 rounded-xl shadow-sm">
                    <h3 className="font-bold text-lg mb-3">🔗 Private Partner Advantages</h3>
                    <ul className="text-gray-600 space-y-2">
                      <li className="flex items-center"><ChevronDown className="w-4 h-4 mr-2 text-blue-500" /> Faster appointment scheduling</li>
                      <li className="flex items-center"><ChevronDown className="w-4 h-4 mr-2 text-blue-500" /> Modern facilities</li>
                      <li className="flex items-center"><ChevronDown className="w-4 h-4 mr-2 text-blue-500" /> Comprehensive care packages</li>
                      <li className="flex items-center"><ChevronDown className="w-4 h-4 mr-2 text-blue-500" /> 24/7 support</li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="md:w-1/2">
                <div className="bg-white rounded-xl shadow-xl p-8">
                  {isSubmitted ? (
                    <div className="text-center py-12 animate-fade-in">
                      <div className="inline-flex items-center justify-center bg-green-100 rounded-full p-6 mb-6">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h3 className="text-3xl font-bold text-gray-800 mb-4">Request Submitted!</h3>
                      <p className="text-gray-600 mb-6">Our team will connect you with the best hospital and surgeon shortly.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <h3 className="text-3xl font-bold text-gray-800 mb-4">Find Your Surgeon</h3>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select City*</label>
                        <select
                          value={selectedCity}
                          onChange={(e) => setSelectedCity(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        >
                          {cities.map((city) => (
                            <option key={city.name} value={city.name}>{city.name}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Select Hospital*</label>
                        <select
                          value={selectedHospital}
                          onChange={(e) => setSelectedHospital(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        >
                          <option value="">Choose a hospital</option>
                          {hospitals.map((hospital) => (
                            <option key={hospital.name} value={hospital.name}>
                              {hospital.name} ({hospital.type})
                            </option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Surgery Type*</label>
                        <select
                          value={selectedAilment}
                          onChange={(e) => setSelectedAilment(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        >
                          <option value="">Select surgery type</option>
                          {ailments.map((ailment) => (
                            <option key={ailment.name} value={ailment.name}>{ailment.name}</option>
                          ))}
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name*</label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email*</label>
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number*</label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                      
                      <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white py-3 rounded-lg hover:from-green-700 hover:to-blue-700 font-medium transition-all hover:shadow-lg"
                      >
                        Connect with Hospital
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials Section - New addition */}
        <div className="container mx-auto px-4 py-16 bg-gray-100">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">What Our Patients Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <img src={testimonial.image} alt={testimonial.name} className="w-12 h-12 rounded-full mr-4" />
                  <div>
                    <h3 className="font-bold">{testimonial.name}</h3>
                    <p className="text-sm text-gray-600">{testimonial.city} • {testimonial.hospital}</p>
                  </div>
                </div>
                <p className="text-gray-600 mb-4">"{testimonial.text}"</p>
                <div className="flex">{renderStars(testimonial.rating)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Features - Upgraded with more features */}
        <div className="container mx-auto px-4 py-16">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '💰', title: 'Cost Comparison', desc: 'Compare costs between government and private hospitals in real-time.' },
              { icon: '🏥', title: 'Hospital Reviews', desc: 'Read real patient reviews and ratings for informed decisions.' },
              { icon: '⚡', title: 'Fast Tracking', desc: 'Reduce waiting times for government hospital appointments.' },
              { icon: '🛡️', title: 'Insurance Integration', desc: 'Seamless support for health insurance claims and schemes.' },
              { icon: '📱', title: 'Mobile App', desc: 'Track your appointments and get updates on the go.' },
              { icon: '🤝', title: '24/7 Support', desc: 'Dedicated support team for all your queries.' },
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow">
                <div className="bg-indigo-100 w-20 h-20 mx-auto rounded-full flex items-center justify-center text-indigo-600 mb-4 text-3xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SurgeryPage;