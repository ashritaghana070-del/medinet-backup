import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Input } from '../../../ui/input';
import { Badge } from '../../../ui/badge';
import {
  Search,
  X,
  Stethoscope,
  HeartPulse,
  Calendar,
  FileText,
  Mic,
  MicOff,
  Loader2,
  User,
  Hospital,
  Pill,
  Brain,
  Activity,
  Calculator,
  BookOpen,
  Utensils,
  Phone,
  MessageCircle,
  Ambulance,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Medical keywords mapped to relevant pages and information
const medicalKeywords = {
  // Diseases & Conditions
  cancer: {
    pages: ['/cancer', '/health-library', '/disease-info'],
    info: 'Cancer refers to diseases where abnormal cells divide uncontrollably and destroy body tissue.',
    icon: <Activity className="h-4 w-4" />,
  },
  diabetes: {
    pages: ['/health-library', '/lab-test-booking', '/diet-planner', '/disease-info'],
    info: 'Diabetes is a metabolic disease that causes high blood sugar due to insulin problems.',
    icon: <Activity className="h-4 w-4" />,
  },
  'chronic disease': {
    pages: ['/Chronic-desease-learn-more', '/health-library', '/disease-info'],
    info: 'Long-lasting conditions that can be controlled but not cured.',
    icon: <Activity className="h-4 w-4" />,
  },
  'heart disease': {
    pages: ['/health-library', '/disease-info', '/specialties'],
    info: 'Conditions affecting the heart and blood vessels, including coronary artery disease.',
    icon: <HeartPulse className="h-4 w-4" />,
  },

  // Mental Health
  'mental health': {
    pages: ['/mental-health', '/Mental-Health-Professionals', '/Mental-Health-dasboard'],
    info: 'Mental health includes emotional, psychological, and social well-being.',
    icon: <Brain className="h-4 w-4" />,
  },
  depression: {
    pages: ['/mental-health', '/Mental-Health-Professionals', '/health-library'],
    info: 'A mood disorder causing persistent feelings of sadness and loss of interest.',
    icon: <Brain className="h-4 w-4" />,
  },
  anxiety: {
    pages: ['/mental-health', '/Mental-Health-Professionals', '/health-library'],
    info: 'Intense, excessive worry about everyday situations that can affect daily living.',
    icon: <Brain className="h-4 w-4" />,
  },

  // Services & Bookings
  appointment: {
    pages: ['/appointment-booking', '/Person-Visit-Booking'],
    info: 'Schedule medical appointments with healthcare professionals.',
    icon: <Calendar className="h-4 w-4" />,
  },
  'lab test': {
    pages: ['/lab-test-booking', '/report-management'],
    info: 'Medical laboratory tests to diagnose, monitor, or screen for health conditions.',
    icon: <FileText className="h-4 w-4" />,
  },
  surgery: {
    pages: ['/surgery', '/hospital-info', '/specialties'],
    info: 'Surgical procedures range from minor outpatient operations to major interventions.',
    icon: <Activity className="h-4 w-4" />,
  },

  // Health Tools
  'bmi calculator': {
    pages: ['/bmi-calculator'],
    info: 'Calculate your Body Mass Index to assess weight category and health risks.',
    icon: <Calculator className="h-4 w-4" />,
  },
  'period tracker': {
    pages: ['/menstrual-cycle-calculator'],
    info: 'Track menstrual cycles, predict ovulation, and monitor reproductive health.',
    icon: <Calculator className="h-4 w-4" />,
  },
  'diet plan': {
    pages: ['/diet-planner'],
    info: 'Personalized nutrition plans based on health goals and dietary requirements.',
    icon: <Utensils className="h-4 w-4" />,
  },

  // Pharmacy & Equipment
  pharmacy: {
    pages: ['/pharmacy-new', '/pharmaProfile-page'],
    info: 'Online pharmacy services for medication and healthcare products.',
    icon: <Pill className="h-4 w-4" />,
  },
  'medical equipment': {
    pages: ['/Equipment-Rental-Page', '/First-Aid-store'],
    info: 'Rent or purchase medical equipment and first aid supplies.',
    icon: <Activity className="h-4 w-4" />,
  },
  'first aid': {
    pages: ['/First-Aid-store', '/health-library'],
    info: 'Essential supplies and knowledge for immediate medical care in emergencies.',
    icon: <Activity className="h-4 w-4" />,
  },

  // Emergency & Contact
  emergency: {
    pages: ['/emergency', '/contact'],
    info: 'Immediate medical assistance for urgent health situations.',
    icon: <Ambulance className="h-4 w-4" />,
  },
  'contact us': {
    pages: ['/contact', '/how-to-use'],
    info: 'Get in touch with healthcare providers and support services.',
    icon: <Phone className="h-4 w-4" />,
  },

  // Health Information
  'health tips': {
    pages: ['/health-tips', '/health-blogs'],
    info: 'Expert advice and information for maintaining good health and preventing diseases.',
    icon: <BookOpen className="h-4 w-4" />,
  },
  'health library': {
    pages: ['/health-library', '/disease-info'],
    info: 'Comprehensive medical information about diseases, treatments, and wellness.',
    icon: <BookOpen className="h-4 w-4" />,
  },

  // Specialized Care
  'men health': {
    pages: ['/men-health'],
    info: 'Specialized healthcare services and information for men\'s health issues.',
    icon: <User className="h-4 w-4" />,
  },
  'women health': {
    pages: ['/women-health'],
    info: 'Specialized healthcare services and information for women\'s health issues.',
    icon: <User className="h-4 w-4" />,
  },
  'nursing facility': {
    pages: ['/nursing-facility'],
    info: 'Skilled nursing care and rehabilitation services for various health conditions.',
    icon: <Hospital className="h-4 w-4" />,
  },
};

// Searchable items from your routes
const allSearchableItems = [
  // Health Tools & Calculators
  { id: 1, name: 'BMI Calculator', route: '/bmi-calculator', category: 'Health Tools', description: 'Calculate your Body Mass Index', tags: ['calculator', 'weight', 'health'] },
  { id: 2, name: 'Period Tracker', route: '/menstrual-cycle-calculator', category: 'Health Tools', description: 'Track menstrual cycles and ovulation', tags: ['women health', 'tracker', 'calculator'] },
  { id: 3, name: 'Diet Planner', route: '/diet-planner', category: 'Health Tools', description: 'Create personalized nutrition plans', tags: ['nutrition', 'food', 'health'] },
  
  // Bookings & Appointments
  { id: 4, name: 'Book Appointment', route: '/appointment-booking', category: 'Services', description: 'Schedule doctor appointments', tags: ['booking', 'doctor', 'schedule'] },
  { id: 5, name: 'Lab Test Booking', route: '/lab-test-booking', category: 'Services', description: 'Book medical laboratory tests', tags: ['tests', 'lab', 'booking'] },
  { id: 6, name: 'Home Visit Booking', route: '/Person-Visit-Booking', category: 'Services', description: 'Schedule home healthcare visits', tags: ['home', 'visit', 'booking'] },
  
  // Health Information
  { id: 7, name: 'Health Library', route: '/health-library', category: 'Information', description: 'Medical information and resources', tags: ['education', 'info', 'learning'] },
  { id: 8, name: 'Disease Information', route: '/disease-info', category: 'Information', description: 'Learn about various diseases', tags: ['diseases', 'symptoms', 'treatment'] },
  { id: 9, name: 'Health Tips', route: '/health-tips', category: 'Information', description: 'Daily health tips and advice', tags: ['wellness', 'advice', 'prevention'] },
  { id: 10, name: 'Health Blogs', route: '/health-blogs', category: 'Information', description: 'Latest health articles and blogs', tags: ['articles', 'news', 'updates'] },
  
  // Mental Health
  { id: 11, name: 'Mental Health', route: '/mental-health', category: 'Mental Health', description: 'Mental wellness resources and support', tags: ['therapy', 'counseling', 'wellness'] },
  { id: 12, name: 'Mental Health Professionals', route: '/Mental-Health-Professionals', category: 'Mental Health', description: 'Find mental health specialists', tags: ['therapists', 'psychologists', 'counselors'] },
  { id: 13, name: 'Mental Health Dashboard', route: '/Mental-Health-dasboard', category: 'Mental Health', description: 'Track your mental wellness journey', tags: ['tracking', 'progress', 'therapy'] },
  
  // Pharmacy & Equipment
  { id: 14, name: 'Pharmacy', route: '/pharmacy-new', category: 'Pharmacy', description: 'Online medication and healthcare products', tags: ['medication', 'drugs', 'prescription'] },
  { id: 15, name: 'Medical Equipment Rental', route: '/Equipment-Rental-Page', category: 'Pharmacy', description: 'Rent medical equipment and devices', tags: ['equipment', 'rental', 'devices'] },
  { id: 16, name: 'First Aid Store', route: '/First-Aid-store', category: 'Pharmacy', description: 'First aid supplies and kits', tags: ['emergency', 'supplies', 'safety'] },
  
  // Specialized Care
  { id: 17, name: 'Cancer Care', route: '/cancer', category: 'Specialized Care', description: 'Cancer treatment and support services', tags: ['oncology', 'treatment', 'support'] },
  { id: 18, name: 'Surgery Services', route: '/surgery', category: 'Specialized Care', description: 'Surgical procedures and consultations', tags: ['surgery', 'operation', 'procedures'] },
  { id: 19, name: "Men's Health", route: '/men-health', category: 'Specialized Care', description: "Men's health services and information", tags: ['men', 'prostate', 'male health'] },
  { id: 20, name: "Women's Health", route: '/women-health', category: 'Specialized Care', description: "Women's health services and information", tags: ['women', 'gynecology', 'female health'] },
  
  // Emergency & Contact
  { id: 21, name: 'Emergency Services', route: '/emergency', category: 'Emergency', description: 'Emergency medical assistance', tags: ['urgent', 'critical', 'help'] },
  { id: 22, name: 'Contact Support', route: '/contact', category: 'Emergency', description: 'Get in touch with support team', tags: ['help', 'support', 'contact'] },
  
  // Reports & Management
  { id: 23, name: 'Report Management', route: '/report-management', category: 'Medical Records', description: 'View and manage medical reports', tags: ['reports', 'records', 'results'] },
  { id: 24, name: 'Medical Dashboard', route: '/dashboard', category: 'Medical Records', description: 'Personal health dashboard', tags: ['overview', 'tracking', 'health data'] },
];

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [showResults, setShowResults] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isVoiceSupported, setIsVoiceSupported] = useState(false);
  const [voiceError, setVoiceError] = useState('');
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const debounceRef = useRef(null);
  const recognitionRef = useRef(null);

  // Voice recognition initialization
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setIsVoiceSupported(false);
      return;
    }

    setIsVoiceSupported(true);
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.lang = 'en-US';

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceError('');
    };

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript.trim();
      setSearchQuery(transcript);
      setIsListening(false);
      setShowResults(true);
    };

    recognition.onerror = (event) => {
      setIsListening(false);
      const messages = {
        'no-speech': 'No speech detected. Please try again.',
        'audio-capture': 'No microphone found. Please ensure a microphone is connected.',
        'not-allowed': 'Microphone permission denied. Please allow microphone access.',
      };
      setVoiceError(messages[event.error] || `Error: ${event.error}`);
    };

    recognition.onend = () => setIsListening(false);
    recognitionRef.current = recognition;

    return () => recognition.stop();
  }, []);

  // Build search index
  const searchIndex = useMemo(
    () =>
      allSearchableItems.map((item) => ({
        ...item,
        searchString: `${item.name} ${item.category} ${
          item.tags?.join(' ') || ''
        }`.toLowerCase(),
      })),
    []
  );

  // Auto-focus input
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Debounced results
  useEffect(() => {
    clearTimeout(debounceRef.current);
    if (searchQuery.trim().length >= 2) {
      debounceRef.current = setTimeout(() => setShowResults(true), 300);
    } else {
      setShowResults(false);
    }
    return () => clearTimeout(debounceRef.current);
  }, [searchQuery]);

  // Match medical keywords
  const matchedKeywords = useMemo(() => {
    if (!searchQuery) return [];
    const query = searchQuery.toLowerCase();
    return Object.entries(medicalKeywords)
      .filter(([keyword]) => keyword.includes(query) || query.includes(keyword))
      .map(([keyword, data]) => ({ keyword, ...data }));
  }, [searchQuery]);

  // Search results
  const searchResults = useMemo(() => {
    if (!searchQuery && !activeCategory) return [];
    const query = searchQuery.toLowerCase();
    return searchIndex.filter((item) => {
      const matchesCategory = !activeCategory || item.category === activeCategory;
      const matchesQuery = !query || item.searchString.includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory, searchIndex]);

  // Combine results
  const combinedResults = useMemo(() => {
    if (matchedKeywords.length > 0) {
      return [
        ...matchedKeywords.map((match, index) => ({
          id: `keyword-${index}`,
          type: 'medical_info',
          keyword: match.keyword,
          info: match.info,
          pages: match.pages,
          icon: match.icon,
          isKeywordMatch: true,
        })),
        ...searchResults,
      ];
    }
    return searchResults;
  }, [matchedKeywords, searchResults]);

  // Voice handlers
  const startVoiceSearch = () => {
    if (!isVoiceSupported) {
      setVoiceError('Voice search is not supported in your browser.');
      return;
    }
    try {
      recognitionRef.current?.start();
    } catch {
      setVoiceError('Voice recognition already started or unavailable.');
    }
  };

  const stopVoiceSearch = () => recognitionRef.current?.stop();

  // UI Handlers
  const handleResultClick = (item) => {
    if (item.isKeywordMatch) {
      navigate(item.pages[0], {
        state: { searchContext: item.keyword, medicalInfo: item.info },
      });
    } else {
      navigate(item.route, { state: { itemData: item } });
    }
    setShowResults(false);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setActiveCategory(null);
    setShowResults(false);
    setVoiceError('');
    inputRef.current?.focus();
  };

  // Get unique categories for filtering
  const categories = useMemo(() => {
    return [...new Set(allSearchableItems.map(item => item.category))];
  }, []);

  return (
    <section className="flex flex-col bg-gradient-to-b from-[#f8fafc] to-[#f0f7ff] mt-20">
      <div className="flex-1">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Find Your Healthcare Needs
            </h1>
            <p className="text-gray-600">Search services, information, or book appointments</p>
          </div>

          {/* Input */}
          <div className="relative mb-6">
            <div className="relative shadow-sm rounded-lg">
              <Input
                ref={inputRef}
                type="text"
                placeholder="Search services, doctors, symptoms, or say your needs..."
                className="w-full pl-12 pr-20 py-4 text-base border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && handleClearSearch()}
                onFocus={() => searchQuery.length >= 2 && setShowResults(true)}
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Search className="h-5 w-5" />
              </div>

              {/* Voice Button */}
              <div className="absolute right-10 top-1/2 transform -translate-y-1/2">
                <button
                  onClick={isListening ? stopVoiceSearch : startVoiceSearch}
                  disabled={!isVoiceSupported}
                  className={`p-2 rounded-full transition-all ${
                    isListening
                      ? 'bg-red-100 text-red-600 animate-pulse'
                      : isVoiceSupported
                      ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  {isListening ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : isVoiceSupported ? (
                    <Mic className="h-4 w-4" />
                  ) : (
                    <MicOff className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Clear Button */}
              {(searchQuery || activeCategory) && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Voice Feedback */}
            {isListening && (
              <div className="mt-2 bg-blue-50 border border-blue-200 rounded-lg p-2 text-center text-blue-700 text-sm flex items-center justify-center gap-2">
                <Mic className="h-4 w-4 animate-pulse" />
                Listening... Speak now
              </div>
            )}
            {voiceError && (
              <div className="mt-2 bg-red-50 border border-red-200 rounded-lg p-2 text-red-700 text-sm flex items-center gap-2">
                <X className="h-4 w-4" />
                {voiceError}
              </div>
            )}
            {!voiceError && isVoiceSupported && (
              <div className="mt-2 text-xs text-gray-500 text-center">
                Try saying: "book appointment", "mental health", or "lab test"
              </div>
            )}
          </div>

          {/* Category Filters */}
          
        </div>
      </div>

      {/* Results */}
      {showResults && (
        <div className="border-t border-gray-200 bg-white">
          <div className="max-w-4xl mx-auto py-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-900">
                Search Results{' '}
                {combinedResults.length > 0 && (
                  <span className="text-sm text-gray-500 ml-2">
                    ({combinedResults.length}{' '}
                    {combinedResults.length > 1 ? 'results' : 'result'})
                  </span>
                )}
              </h2>
              <button
                onClick={() => setShowResults(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Result List */}
            {combinedResults.length > 0 ? (
              <div className="space-y-3 max-h-[60vh] overflow-y-auto">
                {combinedResults.map((item) => {
                  if ('isKeywordMatch' in item && item.isKeywordMatch) {
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleResultClick(item)}
                        className="p-4 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-md bg-blue-100 text-blue-800">
                            {item.icon}
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-2">
                              Medical Info:{' '}
                              <span className="text-blue-700 capitalize">{item.keyword}</span>
                            </h3>
                            <p className="text-gray-700 mb-2 text-sm">{item.info}</p>
                            <div className="flex gap-1.5 flex-wrap">
                              <Badge className="text-xs bg-blue-100 text-blue-800">
                                Medical Term
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                Related to {item.pages.length} pages
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  if (!('isKeywordMatch' in item)) {
                    return (
                      <div
                        key={item.id}
                        onClick={() => handleResultClick(item)}
                        className="p-4 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-md bg-gray-100 text-gray-600">
                            <Search className="h-4 w-4" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 mb-1">
                              {item.name}
                            </h3>
                            <p className="text-gray-600 text-sm mb-2">
                              {item.description}
                            </p>
                            <div className="flex flex-wrap gap-1.5">
                              <Badge className="text-xs bg-gray-100 text-gray-700">
                                {item.category}
                              </Badge>
                              {item.tags?.slice(0, 3).map((tag: string) => (
                                <Badge key={tag} variant="outline" className="text-xs">
                                  {tag}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  }
                })}
              </div>
            ) : (
              <div className="text-center text-gray-500 py-8 border rounded-lg">
                <Search className="h-6 w-6 mx-auto mb-2 text-gray-400" />
                <p>No results found. Try a different search term.</p>
                <p className="text-sm mt-1">Try: appointment, mental health, pharmacy, or lab test</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default SearchPage;