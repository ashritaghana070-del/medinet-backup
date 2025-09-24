import React, { useState, useEffect } from "react";
import { Search, Filter, AlertTriangle, Heart, Shield, Zap, TrendingUp, Users, Clock, Info } from "lucide-react";
import { Layout } from "./Layout";

interface Disease {
  name: string;
  description: string;
  symptoms: string;
  cure: string;
  severity: 'low' | 'medium' | 'high';
  category: string;
  prevalence: string;
  contagious: boolean;
  icon: string;
}

const baseDiseases: Disease[] = [
  {
    name: "Type 2 Diabetes",
    description: "A chronic condition affecting blood sugar regulation and insulin production.",
    symptoms: "Frequent urination, increased thirst, fatigue, blurred vision, slow healing wounds",
    cure: "Lifestyle changes, metformin, insulin therapy, regular monitoring",
    severity: 'high',
    category: 'Metabolic',
    prevalence: '463M worldwide',
    contagious: false,
    icon: '🩸'
  },
  {
    name: "Hypertension",
    description: "Persistently high blood pressure that can damage arteries and organs over time.",
    symptoms: "Often no symptoms, occasional headaches, dizziness, chest pain",
    cure: "Lifestyle modifications, ACE inhibitors, diuretics, regular monitoring",
    severity: 'high',
    category: 'Cardiovascular',
    prevalence: '1.28B adults',
    contagious: false,
    icon: '💓'
  },
  {
    name: "Bronchial Asthma",
    description: "Airways become inflamed, narrow and swell, producing extra mucus.",
    symptoms: "Wheezing, persistent cough, shortness of breath, chest tightness",
    cure: "Bronchodilator inhalers, corticosteroids, avoiding triggers, action plan",
    severity: 'medium',
    category: 'Respiratory',
    prevalence: '262M people',
    contagious: false,
    icon: '🫁'
  },
  {
    name: "COVID-19",
    description: "Infectious respiratory disease caused by SARS-CoV-2 coronavirus.",
    symptoms: "Fever, dry cough, loss of smell/taste, fatigue, body aches",
    cure: "Supportive care, isolation, antivirals (Paxlovid), vaccination prevention",
    severity: 'medium',
    category: 'Infectious',
    prevalence: '770M cases',
    contagious: true,
    icon: '🦠'
  },
  {
    name: "Malaria",
    description: "Life-threatening disease transmitted through infected mosquito bites.",
    symptoms: "High fever, chills, nausea, vomiting, profuse sweating, headache",
    cure: "Antimalarial drugs (artemisinin), supportive therapy, prevention measures",
    severity: 'high',
    category: 'Parasitic',
    prevalence: '249M cases',
    contagious: false,
    icon: '🦟'
  },
  {
    name: "Influenza",
    description: "Highly contagious viral respiratory infection affecting nose, throat, and lungs.",
    symptoms: "Sudden fever, body aches, headache, dry cough, sore throat",
    cure: "Antiviral medications, rest, fluids, annual vaccination",
    severity: 'medium',
    category: 'Viral',
    prevalence: '1B cases/year',
    contagious: true,
    icon: '🤧'
  },
  {
    name: "Migraine",
    description: "Neurological condition causing severe recurring headaches with additional symptoms.",
    symptoms: "Intense headache, nausea, light sensitivity, visual disturbances",
    cure: "Pain relievers, triptans, preventive medications, lifestyle management",
    severity: 'medium',
    category: 'Neurological',
    prevalence: '1B people',
    contagious: false,
    icon: '🧠'
  },
  {
    name: "Gastroenteritis",
    description: "Inflammation of stomach and intestines, often called stomach flu.",
    symptoms: "Diarrhea, vomiting, stomach cramps, fever, dehydration",
    cure: "Fluid replacement, electrolyte solutions, rest, probiotics",
    severity: 'low',
    category: 'Gastrointestinal',
    prevalence: '2B cases/year',
    contagious: true,
    icon: '🤮'
  }
];

// Generate more diseases for pagination
const diseases = Array.from({ length: 48 }, (_, i) => {
  const base = baseDiseases[i % baseDiseases.length];
  const suffix = i < baseDiseases.length ? '' : ` Variant ${Math.floor(i / baseDiseases.length)}`;
  return { ...base, name: `${base.name}${suffix}` };
});

const categories = ['All', ...Array.from(new Set(diseases.map(d => d.category)))];

const DiseaseInfo: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedSeverity, setSelectedSeverity] = useState("all");
  const [animatedCards, setAnimatedCards] = useState<Set<number>>(new Set());

  const itemsPerPage = 12;

  const filteredDiseases = diseases.filter(disease => {
    const matchesSearch = disease.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         disease.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "All" || disease.category === selectedCategory;
    const matchesSeverity = selectedSeverity === "all" || disease.severity === selectedSeverity;
    return matchesSearch && matchesCategory && matchesSeverity;
  });

  const totalPages = Math.ceil(filteredDiseases.length / itemsPerPage);
  const currentDiseases = filteredDiseases.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  useEffect(() => {
    // Animate cards on page load
    const timer = setTimeout(() => {
      currentDiseases.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedCards(prev => new Set([...prev, index]));
        }, index * 100);
      });
    }, 100);

    return () => clearTimeout(timer);
  }, [currentPage, searchTerm, selectedCategory, selectedSeverity]);

  useEffect(() => {
    setAnimatedCards(new Set());
  }, [currentPage, searchTerm, selectedCategory, selectedSeverity]);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'text-green-600 bg-green-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'high': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleSeverityChange = (severity: string) => {
    setSelectedSeverity(severity);
    setCurrentPage(1);
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
        {/* Animated Header */}
        <div className="bg-white shadow-sm border-b relative overflow-hidden mt-20">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-green-600/5"></div>
          <div className="relative max-w-7xl mx-auto px-4 py-8 sm:px-8">
            <div className="text-center mb-6">
              <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent mb-4 animate-pulse">
                🦠 Disease Information Hub
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive medical information to help you understand common diseases and their treatments
              </p>
            </div>
            
            {/* Stats Section */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-blue-600">{diseases.length}</div>
                <div className="text-sm text-gray-600">Total Diseases</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-green-600">{categories.length - 1}</div>
                <div className="text-sm text-gray-600">Categories</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-purple-600">{diseases.filter(d => d.contagious).length}</div>
                <div className="text-sm text-gray-600">Contagious</div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-xl p-4 text-center shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="text-2xl font-bold text-orange-600">{diseases.filter(d => d.severity === 'high').length}</div>
                <div className="text-sm text-gray-600">High Severity</div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-8">
          {/* Search and Filter Section */}
          <div className="mb-8 space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search diseases by name or symptoms..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-lg text-lg"
              />
            </div>
            
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <Filter size={20} className="text-gray-500" />
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm bg-white"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>
              
              <select
                value={selectedSeverity}
                onChange={(e) => handleSeverityChange(e.target.value)}
                className="px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all shadow-sm bg-white"
              >
                <option value="all">All Severities</option>
                <option value="low">Low Severity</option>
                <option value="medium">Medium Severity</option>
                <option value="high">High Severity</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-[3fr_1fr] gap-8">
            {/* Main Content */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <p className="text-gray-600 text-lg">
                  Showing {currentDiseases.length} of {filteredDiseases.length} diseases
                </p>
              </div>

              {/* Disease Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentDiseases.map((disease, index) => (
                  <div
                    key={index}
                    className={`group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100 hover:border-blue-200 transform ${
                      animatedCards.has(index) 
                        ? 'translate-y-0 opacity-100' 
                        : 'translate-y-8 opacity-0'
                    } hover:scale-105`}
                    style={{
                      transitionDelay: `${index * 100}ms`
                    }}
                  >
                    {/* Card Header */}
                    <div className="bg-gradient-to-r from-blue-600 to-green-600 p-4 text-white relative overflow-hidden">
                      <div className="absolute inset-0 bg-black/10"></div>
                      <div className="relative flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-3xl">{disease.icon}</span>
                          <div>
                            <h3 className="text-lg font-bold">{disease.name}</h3>
                            <p className="text-blue-100 text-sm">{disease.category}</p>
                          </div>
                        </div>
                        {disease.contagious && (
                          <div className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1">
                            <AlertTriangle size={12} />
                            Contagious
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="p-6 space-y-4">
                      {/* Severity Badge */}
                      <div className="flex items-center justify-between">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getSeverityColor(disease.severity)}`}>
                          {disease.severity.toUpperCase()} SEVERITY
                        </span>
                        <div className="flex items-center gap-1 text-gray-600">
                          <Users size={14} />
                          <span className="text-xs">{disease.prevalence}</span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {disease.description}
                      </p>

                      {/* Symptoms */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <AlertTriangle size={16} className="text-orange-500" />
                          <span className="font-semibold text-gray-800 text-sm">Symptoms:</span>
                        </div>
                        <p className="text-gray-700 text-sm pl-6 leading-relaxed">
                          {disease.symptoms}
                        </p>
                      </div>

                      {/* Treatment */}
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <Heart size={16} className="text-green-500" />
                          <span className="font-semibold text-gray-800 text-sm">Treatment:</span>
                        </div>
                        <p className="text-gray-700 text-sm pl-6 leading-relaxed">
                          {disease.cure}
                        </p>
                      </div>

                      {/* Action Button */}
                      <button className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-all duration-200 hover:scale-105 flex items-center justify-center gap-2">
                        <Info size={16} />
                        Learn More
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Enhanced Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center mt-12 space-x-3">
                  <button
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                  >
                    Previous
                  </button>
                  
                  {Array.from({ length: Math.min(totalPages, 5) }).map((_, idx) => {
                    const pageNum = currentPage <= 3 ? idx + 1 : currentPage - 2 + idx;
                    if (pageNum > totalPages) return null;
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`w-12 h-12 rounded-xl font-bold transition-all duration-300 ${
                          currentPage === pageNum
                            ? "bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-lg scale-110"
                            : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 hover:scale-105"
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                  
                  <button
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="px-6 py-3 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
                  >
                    Next
                  </button>
                </div>
              )}
            </div>

            {/* Enhanced Sidebar */}
            <aside className="space-y-6">
              {/* Health Tips */}
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                <h4 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                  <Shield className="text-green-500" size={24} />
                  Daily Health Tips
                </h4>
                <div className="space-y-3">
                  {[
                    { icon: '💤', tip: 'Get 7-8 hours of quality sleep' },
                    { icon: '💧', tip: 'Stay hydrated - 8 glasses daily' },
                    { icon: '🧼', tip: 'Wash hands frequently' },
                    { icon: '🧘', tip: 'Practice meditation & yoga' },
                    { icon: '🥗', tip: 'Eat balanced, nutritious meals' },
                    { icon: '🏃', tip: 'Exercise 30 minutes daily' }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-sm text-gray-700">{item.tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Popular Diseases */}
              <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-6 text-white shadow-lg">
                <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <TrendingUp size={24} />
                  Most Searched
                </h4>
                <div className="space-y-3">
                  {baseDiseases.slice(0, 6).map((disease, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors cursor-pointer">
                      <span className="text-xl">{disease.icon}</span>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{disease.name}</p>
                        <p className="text-xs text-orange-100">{disease.prevalence}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default DiseaseInfo;