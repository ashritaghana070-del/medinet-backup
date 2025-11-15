import { useState, useEffect, useCallback, useMemo } from "react";
import { MapPin, Search, Activity, Navigation, RefreshCw, ArrowLeft, Filter, Truck, Clock, Star, CheckCircle, X, Phone, Navigation as NavIcon } from "lucide-react";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { Badge } from "../../../ui/badge";
import { Card, CardContent } from "../../../ui/card";
import { useNavigate } from "react-router-dom";
import { Skeleton } from "../../../ui/skeleton";

// Types
interface Location {
  lat: number;
  lng: number;
}

interface Medicine {
  id: string;
  name: string;
  genericName: string;
  manufacturer: string;
  form: string;
  strength: string;
  price: number;
  inStock: boolean;
  stockCount: number;
}

interface Pharmacy {
  id: string;
  name: string;
  address: string;
  location: Location;
  phone: string;
  rating: number;
  reviewCount: number;
  openingHours: string;
  deliveryAvailable: boolean;
  distance?: number;
  medicines: Medicine[];
}

// Custom Hook: useUserLocation
const useUserLocation = () => {
  const [userLocation, setUserLocation] = useState<Location | null>(null);
  const [locationName, setLocationName] = useState<string>("");
  const [isLocating, setIsLocating] = useState(true);
  const [locationError, setLocationError] = useState<string | null>(null);

  const getLocationName = async (lat: number, lng: number): Promise<string> => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`
      );
      const data = await response.json();
      
      if (data && data.address) {
        const { city, town, village, suburb, county, state, country } = data.address;
        const locationParts = [];
        
        if (city) locationParts.push(city);
        else if (town) locationParts.push(town);
        else if (village) locationParts.push(village);
        else if (suburb) locationParts.push(suburb);
        
        if (state) locationParts.push(state);
        else if (county) locationParts.push(county);
        
        if (country) locationParts.push(country);
        
        return locationParts.join(", ");
      }
      return "Unknown location";
    } catch (error) {
      console.error("Error fetching location name:", error);
      return "Location unavailable";
    }
  };

  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
      Math.sin(dLat/2) * Math.sin(dLat/2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
      Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const refreshLocation = useCallback(async () => {
    setIsLocating(true);
    setLocationError(null);
    
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      setIsLocating(false);
      return;
    }

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        });
      });

      const { latitude, longitude } = position.coords;
      setUserLocation({ lat: latitude, lng: longitude });
      
      const name = await getLocationName(latitude, longitude);
      setLocationName(name);
      
    } catch (error: any) {
      console.error("Error getting location:", error);
      setLocationError("Unable to get your location. Using default location.");
      // Set default location to a major city center
      setUserLocation({ lat: 19.0760, lng: 72.8777 }); // Mumbai coordinates
      setLocationName("Mumbai, Maharashtra");
    } finally {
      setIsLocating(false);
    }
  }, []);

  useEffect(() => {
    refreshLocation();
  }, [refreshLocation]);

  return {
    userLocation,
    locationName,
    isLocating,
    locationError,
    refreshLocation,
    calculateDistance
  };
};

// Enhanced Sample Data with Realistic Pharmacy Information
const useSamplePharmacies = () => {
  return useMemo((): Pharmacy[] => [
    {
      id: "1",
      name: "Apollo Pharmacy",
      address: "Bandra Kurla Complex, Bandra East, Mumbai",
      location: { lat: 19.066, lng: 72.868 },
      phone: "+91-22-12345678",
      rating: 4.5,
      reviewCount: 234,
      openingHours: "8:00 AM - 10:00 PM",
      deliveryAvailable: true,
      medicines: [
        {
          id: "med1",
          name: "Paracetamol",
          genericName: "Acetaminophen",
          manufacturer: "Cipla",
          form: "Tablet",
          strength: "500mg",
          price: 25.50,
          inStock: true,
          stockCount: 150
        },
        {
          id: "med2",
          name: "Amoxicillin",
          genericName: "Amoxicillin Trihydrate",
          manufacturer: "Sun Pharma",
          form: "Capsule",
          strength: "250mg",
          price: 89.75,
          inStock: true,
          stockCount: 45
        },
        {
          id: "med5",
          name: "Vitamin C",
          genericName: "Ascorbic Acid",
          manufacturer: "Himalaya",
          form: "Tablet",
          strength: "500mg",
          price: 120.00,
          inStock: true,
          stockCount: 89
        }
      ]
    },
    {
      id: "2",
      name: "MedPlus Pharmacy",
      address: "Andheri West, Near Station, Mumbai",
      location: { lat: 19.119, lng: 72.847 },
      phone: "+91-22-23456789",
      rating: 4.2,
      reviewCount: 189,
      openingHours: "9:00 AM - 9:00 PM",
      deliveryAvailable: true,
      medicines: [
        {
          id: "med1",
          name: "Paracetamol",
          genericName: "Acetaminophen",
          manufacturer: "Dr. Reddy's",
          form: "Tablet",
          strength: "500mg",
          price: 23.00,
          inStock: true,
          stockCount: 89
        },
        {
          id: "med3",
          name: "Ibuprofen",
          genericName: "Ibuprofen",
          manufacturer: "Mankind Pharma",
          form: "Tablet",
          strength: "400mg",
          price: 45.25,
          inStock: false,
          stockCount: 0
        },
        {
          id: "med6",
          name: "Cetirizine",
          genericName: "Cetirizine Hydrochloride",
          manufacturer: "Cipla",
          form: "Tablet",
          strength: "10mg",
          price: 35.50,
          inStock: true,
          stockCount: 67
        }
      ]
    },
    {
      id: "3",
      name: "Wellness Forever",
      address: "Dadar West, Near Plaza Cinema, Mumbai",
      location: { lat: 19.019, lng: 72.843 },
      phone: "+91-22-34567890",
      rating: 4.7,
      reviewCount: 312,
      openingHours: "24/7",
      deliveryAvailable: false,
      medicines: [
        {
          id: "med2",
          name: "Amoxicillin",
          genericName: "Amoxicillin Trihydrate",
          manufacturer: "Cipla",
          form: "Capsule",
          strength: "250mg",
          price: 85.00,
          inStock: true,
          stockCount: 23
        },
        {
          id: "med4",
          name: "Vitamin C",
          genericName: "Ascorbic Acid",
          manufacturer: "Himalaya",
          form: "Tablet",
          strength: "500mg",
          price: 120.00,
          inStock: true,
          stockCount: 67
        },
        {
          id: "med7",
          name: "Omeprazole",
          genericName: "Omeprazole",
          manufacturer: "Sun Pharma",
          form: "Capsule",
          strength: "20mg",
          price: 95.00,
          inStock: true,
          stockCount: 34
        }
      ]
    },
    {
      id: "4",
      name: "Fortis Pharmacy",
      address: "Mulund West, Near Station, Mumbai",
      location: { lat: 19.171, lng: 72.956 },
      phone: "+91-22-45678901",
      rating: 4.4,
      reviewCount: 156,
      openingHours: "7:00 AM - 11:00 PM",
      deliveryAvailable: true,
      medicines: [
        {
          id: "med1",
          name: "Paracetamol",
          genericName: "Acetaminophen",
          manufacturer: "GSK",
          form: "Tablet",
          strength: "500mg",
          price: 28.00,
          inStock: true,
          stockCount: 200
        },
        {
          id: "med8",
          name: "Metformin",
          genericName: "Metformin Hydrochloride",
          manufacturer: "USV",
          form: "Tablet",
          strength: "500mg",
          price: 78.00,
          inStock: true,
          stockCount: 56
        }
      ]
    }
  ], []);
};

// Custom Hook: useMedicineSearch
const useMedicineSearch = (userLocation: Location | null, calculateDistance: Function) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"distance" | "rating" | "name">("distance");
  
  const samplePharmacies = useSamplePharmacies();

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredResults = useMemo(() => {
    let results = samplePharmacies.map(pharmacy => {
      // Calculate distance if user location is available
      const distance = userLocation 
        ? calculateDistance(
            userLocation.lat,
            userLocation.lng,
            pharmacy.location.lat,
            pharmacy.location.lng
          )
        : undefined;

      return {
        ...pharmacy,
        distance: distance ? Number(distance.toFixed(1)) : undefined
      };
    });

    // Filter by search query
    if (debouncedQuery.trim()) {
      results = results.filter(pharmacy =>
        pharmacy.medicines.some(med =>
          med.name.toLowerCase().includes(debouncedQuery.toLowerCase()) ||
          med.genericName?.toLowerCase().includes(debouncedQuery.toLowerCase())
        )
      );
    }

    // Filter by stock availability
    if (inStockOnly) {
      results = results.filter(pharmacy =>
        pharmacy.medicines.some(med => med.inStock)
      );
    }

    // Sort results
    results.sort((a, b) => {
      switch (sortBy) {
        case "distance":
          return (a.distance || Infinity) - (b.distance || Infinity);
        case "rating":
          return b.rating - a.rating;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

    return results;
  }, [samplePharmacies, userLocation, debouncedQuery, inStockOnly, sortBy, calculateDistance]);

  return {
    searchQuery,
    setSearchQuery,
    debouncedQuery,
    filteredResults,
    inStockOnly,
    setInStockOnly,
    sortBy,
    setSortBy
  };
};

// Loading Skeleton Component
const PharmacyCardSkeleton = () => (
  <Card className="p-4 animate-pulse">
    <CardContent className="p-0">
      <div className="flex gap-4">
        <div className="w-16 h-16 bg-gray-200 rounded-lg"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gray-200 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
          <div className="h-3 bg-gray-200 rounded w-2/3"></div>
          <div className="h-3 bg-gray-200 rounded w-1/3"></div>
        </div>
      </div>
    </CardContent>
  </Card>
);

// Pharmacy Card Component
const PharmacyCard = ({ 
  pharmacy, 
  searchQuery,
  onMedicineSelect 
}: { 
  pharmacy: Pharmacy; 
  searchQuery: string;
  onMedicineSelect: (medicine: Medicine, pharmacy: Pharmacy) => void;
}) => {
  const matchingMedicines = pharmacy.medicines.filter(med =>
    med.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    med.genericName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCall = (phoneNumber: string) => {
    window.open(`tel:${phoneNumber}`, '_self');
  };

  const handleNavigate = (lat: number, lng: number) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  };

  return (
    <Card className="p-4 hover:shadow-lg transition-shadow duration-200 border-l-4 border-l-primary">
      <CardContent className="p-0">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Pharmacy Info */}
          <div className="flex-1">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-lg text-foreground">{pharmacy.name}</h3>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="font-medium">{pharmacy.rating}</span>
                      <span className="text-sm text-muted-foreground">({pharmacy.reviewCount})</span>
                    </div>
                    {pharmacy.distance && (
                      <Badge variant="secondary" className="mt-1 text-xs">
                        {pharmacy.distance} km away
                      </Badge>
                    )}
                  </div>
                </div>
                <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                  <MapPin className="h-3 w-3" />
                  {pharmacy.address}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              <Badge variant="outline" className="flex items-center gap-1 text-xs">
                <Clock className="h-3 w-3" />
                {pharmacy.openingHours}
              </Badge>
              {pharmacy.deliveryAvailable && (
                <Badge variant="outline" className="flex items-center gap-1 text-xs bg-green-50">
                  <Truck className="h-3 w-3" />
                  Delivery Available
                </Badge>
              )}
              <div className="flex gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 text-xs"
                  onClick={() => handleCall(pharmacy.phone)}
                >
                  <Phone className="h-3 w-3 mr-1" />
                  Call
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="h-7 px-2 text-xs"
                  onClick={() => handleNavigate(pharmacy.location.lat, pharmacy.location.lng)}
                >
                  <NavIcon className="h-3 w-3 mr-1" />
                  Navigate
                </Button>
              </div>
            </div>

            {/* Matching Medicines */}
            <div className="space-y-3">
              <h4 className="font-medium text-sm text-foreground">
                Available Medicines ({matchingMedicines.length})
              </h4>
              {matchingMedicines.map(medicine => (
                <div
                  key={`${pharmacy.id}-${medicine.id}`}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer border"
                  onClick={() => onMedicineSelect(medicine, pharmacy)}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h5 className="font-medium text-foreground">{medicine.name}</h5>
                      {medicine.inStock ? (
                        <Badge className="bg-green-100 text-green-800 border-green-200 text-xs">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          In Stock ({medicine.stockCount})
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-xs bg-red-50 text-red-700">
                          Out of Stock
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {medicine.genericName} • {medicine.strength} • {medicine.form}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Manufacturer: {medicine.manufacturer}
                    </p>
                  </div>
                  <div className="text-right min-w-[100px]">
                    <p className="font-semibold text-foreground">₹{medicine.price.toFixed(2)}</p>
                    <Button 
                      size="sm" 
                      className="mt-2 w-full" 
                      disabled={!medicine.inStock}
                      onClick={(e) => {
                        e.stopPropagation();
                        onMedicineSelect(medicine, pharmacy);
                      }}
                    >
                      {medicine.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Search Bar Component
const SearchBar = ({ 
  value, 
  onChange, 
  onSearch 
}: { 
  value: string; 
  onChange: (value: string) => void; 
  onSearch: (query: string) => void;
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          type="text"
          placeholder="Search for medicines (e.g., Paracetamol, Amoxicillin, Vitamin C...)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="pl-10 pr-20 py-6 text-base border-2 border-border focus:border-primary transition-colors"
        />
        <Button 
          type="submit" 
          className="absolute right-2 top-1/2 transform -translate-y-1/2"
        >
          <Search className="h-4 w-4 mr-2" />
          Search
        </Button>
      </div>
    </form>
  );
};

// Main Component
const MedicineFinder = () => {
  const navigate = useNavigate();
  const [selectedMedicine, setSelectedMedicine] = useState<{ medicine: Medicine; pharmacy: Pharmacy } | null>(null);
  
  const {
    userLocation,
    locationName,
    isLocating,
    locationError,
    refreshLocation,
    calculateDistance
  } = useUserLocation();

  const {
    searchQuery,
    setSearchQuery,
    debouncedQuery,
    filteredResults,
    inStockOnly,
    setInStockOnly,
    sortBy,
    setSortBy
  } = useMedicineSearch(userLocation, calculateDistance);

  const handleBackToHome = () => {
    navigate("/pharmacy-new");
  };

  const handleMedicineSelect = (medicine: Medicine, pharmacy: Pharmacy) => {
    setSelectedMedicine({ medicine, pharmacy });
    // Here you can implement cart functionality or show a modal
    console.log('Selected medicine:', medicine, 'from pharmacy:', pharmacy);
  };

  const popularSearches = [
    "Paracetamol", "Amoxicillin", "Ibuprofen", "Vitamin C", 
    "Cetirizine", "Omeprazole", "Metformin", "Aspirin"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-blue-50 to-green-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-md border-b border-border/50 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBackToHome}
                className="h-10 w-10 rounded-full"
                title="Back to home"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
                <Activity className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Medicine Finder</h1>
                <p className="text-sm text-gray-600">Find medicines with real-time availability</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isLocating ? (
                <div className="flex items-center text-sm text-gray-600 bg-blue-50 px-3 py-1 rounded-full">
                  <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
                  <span>Detecting location...</span>
                </div>
              ) : (
                <div className="flex items-center text-sm text-gray-700 bg-green-50 px-3 py-1 rounded-full">
                  <MapPin className="h-4 w-4 mr-1 text-green-600" />
                  <span className="font-medium">{locationName}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 h-6 w-6 p-0"
                    onClick={refreshLocation}
                    title="Refresh location"
                  >
                    <RefreshCw className="h-3 w-3" />
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Find Medicines Near You
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Search for medicines and check real-time availability from verified pharmacies in your area
            </p>
          </div>

          <SearchBar 
            value={searchQuery}
            onChange={setSearchQuery}
            onSearch={setSearchQuery}
          />
        </div>

        {/* Filters and Stats */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-600" />
              <span className="text-sm font-medium text-gray-700">Filters:</span>
            </div>
            
            <Button
              variant={inStockOnly ? "default" : "outline"}
              size="sm"
              onClick={() => setInStockOnly(!inStockOnly)}
              className="flex items-center gap-2"
            >
              <CheckCircle className="h-3 w-3" />
              In Stock Only
            </Button>

            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as "distance" | "rating" | "name")}
              className="px-3 py-2 text-sm border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="distance">Sort by Distance</option>
              <option value="rating">Sort by Rating</option>
              <option value="name">Sort by Name</option>
            </select>
          </div>

          {debouncedQuery && (
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="text-sm bg-blue-50 text-blue-700">
                {filteredResults.length} {filteredResults.length === 1 ? 'pharmacy' : 'pharmacies'} found
              </Badge>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSearchQuery("")}
                className="flex items-center gap-1 text-gray-600 hover:text-gray-800"
              >
                <X className="h-3 w-3" />
                Clear
              </Button>
            </div>
          )}
        </div>

        {/* Location Error Alert */}
        {locationError && (
          <div className="mb-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex items-center">
              <MapPin className="h-5 w-5 text-yellow-600 mr-2" />
              <span className="text-yellow-800">{locationError}</span>
            </div>
          </div>
        )}

        {/* Results */}
        <div className="space-y-4">
          {isLocating ? (
            // Loading Skeletons
            Array.from({ length: 3 }).map((_, index) => (
              <PharmacyCardSkeleton key={index} />
            ))
          ) : filteredResults.length > 0 ? (
            filteredResults.map((pharmacy) => (
              <PharmacyCard
                key={pharmacy.id}
                pharmacy={pharmacy}
                searchQuery={debouncedQuery}
                onMedicineSelect={handleMedicineSelect}
              />
            ))
          ) : debouncedQuery ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No medicines found
              </h3>
              <p className="text-gray-600 mb-4">
                Try searching with a different medicine name or check the spelling
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {popularSearches.slice(0, 4).map((medicine) => (
                  <Button
                    key={medicine}
                    variant="outline"
                    size="sm"
                    onClick={() => setSearchQuery(medicine)}
                    className="text-sm"
                  >
                    {medicine}
                  </Button>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Popular Searches */}
        {!debouncedQuery && !isLocating && (
          <div className="mt-12 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Popular Medicine Searches
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {popularSearches.map((medicine) => (
                <Button
                  key={medicine}
                  variant="outline"
                  size="sm"
                  onClick={() => setSearchQuery(medicine)}
                  className="text-sm hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-colors"
                >
                  {medicine}
                </Button>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default MedicineFinder;