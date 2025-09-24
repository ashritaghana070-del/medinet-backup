import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Input } from '../../../ui/input';
import { Badge } from '../../../ui/badge';
import { Search, X, Stethoscope, HeartPulse, Calendar, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
  allSearchableItems, 
  categoryConfig, 
  featuredCategories 
} from '../search-system/searchData';

// Medical keywords mapped to relevant pages and information
const medicalKeywords = {
  "cancer": {
    pages: ["/cancer", "/health-library", "/doctor-finder"],
    info: "Cancer refers to diseases where abnormal cells divide uncontrollably and destroy body tissue."
  },
  "diabetes": {
    pages: ["/health-library", "/TestBookingpage", "/diet-planner"],
    info: "Diabetes is a metabolic disease that causes high blood sugar due to insulin problems."
  },
  "heart": {
    pages: ["/health-library", "/doctor-finder", "/symptom-checker"],
    info: "Cardiovascular health is crucial. Common issues include hypertension, arrhythmia, and coronary artery disease."
  },
  "pain": {
    pages: ["/symptom-checker", "/primary-care-booking", "/health-library"],
    info: "Pain can be acute or chronic. It's important to identify the cause for proper treatment."
  },
  "fever": {
    pages: ["/symptom-checker", "/primary-care-booking", "/health-library"],
    info: "Fever is a temporary increase in body temperature, often a sign of infection."
  },
  "pregnancy": {
    pages: ["/pregnancy-due-date-calculator", "/doctor-finder", "/health-library"],
    info: "Pregnancy care includes regular checkups, nutrition planning, and monitoring fetal development."
  },
  "mental health": {
    pages: ["/mental-health", "/health-library", "/doctor-finder"],
    info: "Mental health includes emotional, psychological, and social well-being affecting how we think, feel, and act."
  },
  "vaccine": {
    pages: ["/primary-care-booking", "/health-library", "/services"],
    info: "Vaccines help prevent infectious diseases by stimulating the immune system."
  },
  "surgery": {
    pages: ["/surgery", "/hospital-network", "/doctor-finder"],
    info: "Surgical procedures range from minor outpatient operations to major interventions requiring hospitalization."
  },
  "emergency": {
    pages: ["/emergency", "/emergency-services-call", "/hospital-network"],
    info: "Emergency services provide immediate care for acute illnesses and injuries."
  }
};

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const debounceRef = useRef(null);

  // Create optimized search index
  const searchIndex = useMemo(() => {
    return allSearchableItems.map(item => ({
      ...item,
      searchString: `${item.name || item.title} ${item.category} ${item.tags?.join(' ') || ''}`.toLowerCase()
    }));
  }, []);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Debounced search for results
  useEffect(() => {
    clearTimeout(debounceRef.current);
    
    if (searchQuery.length >= 2) {
      debounceRef.current = setTimeout(() => {
        setShowResults(true);
      }, 300);
    } else {
      setShowResults(false);
    }

    return () => clearTimeout(debounceRef.current);
  }, [searchQuery]);

  // Find matching medical keywords
  const matchedKeywords = useMemo(() => {
    if (!searchQuery) return [];
    
    const query = searchQuery.toLowerCase();
    return Object.entries(medicalKeywords)
      .filter(([keyword]) => keyword.includes(query) || query.includes(keyword))
      .map(([keyword, data]) => ({ keyword, ...data }));
  }, [searchQuery]);

  // Memoized search results
  const searchResults = useMemo(() => {
    if (!searchQuery && !activeCategory) return [];

    const query = searchQuery.toLowerCase();
    return searchIndex.filter(item => {
      const matchesCategory = !activeCategory || item.category === activeCategory;
      const matchesQuery = !query || item.searchString.includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, activeCategory, searchIndex]);

  // Combined results (both items and keyword matches)
  const combinedResults = useMemo(() => {
    // If we have medical keyword matches, prioritize them
    if (matchedKeywords.length > 0) {
      return [
        ...matchedKeywords.map((match, index) => ({
          id: `keyword-${index}`,
          type: 'medical_info',
          keyword: match.keyword,
          info: match.info,
          pages: match.pages,
          isKeywordMatch: true
        })),
        ...searchResults
      ];
    }
    
    return searchResults;
  }, [searchResults, matchedKeywords]);

  // Handlers
  const handleCategoryFilter = (category) => {
    setActiveCategory(activeCategory === category ? null : category);
    setSearchQuery('');
    setShowResults(false);
  };

  const handleResultClick = (item) => {
    if (item.isKeywordMatch) {
      // For keyword matches, navigate to the first relevant page
      navigate(item.pages[0], { 
        state: { 
          searchContext: item.keyword,
          medicalInfo: item.info 
        } 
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
    inputRef.current?.focus();
  };

  const displayedCategories = showAllCategories ? Object.keys(categoryConfig) : featuredCategories;

  // Get icon for medical info items
  const getMedicalIcon = (keyword) => {
    if (keyword.includes('heart')) return <HeartPulse className="h-4 w-4" />;
    if (keyword.includes('emergency')) return <Stethoscope className="h-4 w-4" />;
    if (keyword.includes('appointment') || keyword.includes('booking')) return <Calendar className="h-4 w-4" />;
    if (keyword.includes('test') || keyword.includes('result')) return <FileText className="h-4 w-4" />;
    return <Search className="h-4 w-4" />;
  };

  return (
    <section className="flex flex-col bg-gradient-to-b from-[#f8fafc] to-[#f0f7ff] mt-20">
      <div className="flex-1">
        <div className="max-w-4xl mx-auto">
          {/* Search Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Find Your Needs</h1>
          </div>

          {/* Search Input */}
          <div className="relative mb-6">
            <div className="relative shadow-sm rounded-lg">
              <Input
                ref={inputRef}
                type="text"
                placeholder="Search services, doctors, articles, or medical terms..."
                className="w-full pl-12 pr-10 py-4 text-base border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && handleClearSearch()}
                onFocus={() => searchQuery.length >= 2 && setShowResults(true)}
                onBlur={() => setTimeout(() => setShowResults(false), 200)}
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                <Search className="h-5 w-5" />
              </div>
              {(searchQuery || activeCategory) && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                  aria-label="Clear search"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Results Dropdown */}
            {showResults && combinedResults.length > 0 && (
              <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden max-h-[400px] overflow-y-auto">
                <div className="p-2 border-b bg-gray-50">
                  <p className="text-sm font-medium text-gray-600">
                    {combinedResults.length} {combinedResults.length === 1 ? 'result' : 'results'} found
                    {matchedKeywords.length > 0 && ` (including ${matchedKeywords.length} medical term${matchedKeywords.length === 1 ? '' : 's'})`}
                  </p>
                </div>
                {combinedResults.map((item) => {
                  if (item.isKeywordMatch) {
                    // Medical keyword match
                    return (
                      <div
                        key={item.id}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors flex items-start border-b last:border-b-0"
                        onClick={() => handleResultClick(item)}
                      >
                        <div className="p-2 rounded-md mr-3 bg-blue-100 text-blue-800">
                          {getMedicalIcon(item.keyword)}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 mb-1">
                            Medical Information: {item.keyword}
                          </h3>
                          <p className="text-sm text-gray-700 mb-2">{item.info}</p>
                          <div className="flex flex-wrap gap-1.5">
                            <Badge variant="secondary" className="text-xs">
                              Medical Term
                            </Badge>
                            <Badge variant="outline" className="text-xs">
                              Related to: {item.pages.length} pages
                            </Badge>
                          </div>
                        </div>
                      </div>
                    );
                  } else {
                    // Regular search result
                    const config = categoryConfig[item.category] || {};
                    return (
                      <div
                        key={item.id}
                        className="px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors flex items-start border-b last:border-b-0"
                        onClick={() => handleResultClick(item)}
                      >
                        <div className={`p-2 rounded-md mr-3 ${config.color || 'bg-gray-100'}`}>
                          {config.icon || <Search className="h-4 w-4" />}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 mb-1">{item.name || item.title}</h3>
                          <p className="text-sm text-gray-500 mb-2 line-clamp-2">{item.description}</p>
                          <div className="flex flex-wrap gap-1.5">
                            <Badge variant="secondary" className="text-xs">
                              {item.category}
                            </Badge>
                            {item.tags?.slice(0, 2).map(tag => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  }
                })}
              </div>
            )}

            {/* No Results Message */}
            {showResults && searchQuery.length >= 2 && combinedResults.length === 0 && (
              <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
                <p className="text-gray-500 text-center">
                  No results found for "{searchQuery}"
                </p>
              </div>
            )}
          </div>

          {/* Category Filters */}
          <div className="mb-2">
            <div className="flex flex-wrap gap-2 justify-center mb-2">
              {displayedCategories.map((category) => {
                const config = categoryConfig[category];
                return (
                  <Badge
                    key={category}
                    variant={activeCategory === category ? 'default' : 'secondary'}
                    className={`cursor-pointer py-1.5 px-3 rounded-md transition-all ${
                      activeCategory === category ? 'ring-2 ring-blue-300' : 'hover:bg-gray-100'
                    }`}
                    onClick={() => handleCategoryFilter(category)}
                  >
                    <span className="mr-1.5">{config.icon}</span>
                    {category}
                  </Badge>
                );
              })}
            </div>
            {!showAllCategories && Object.keys(categoryConfig).length > featuredCategories.length && (
              <button
                onClick={() => setShowAllCategories(true)}
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors mx-auto block"
              >
                Show all categories
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SearchPage;