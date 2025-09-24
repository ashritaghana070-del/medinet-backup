import { useState, useEffect } from "react";
import { MapPin, Search, Activity, Navigation, RefreshCw, ArrowLeft } from "lucide-react";
import { Button } from "../../../ui/button";
import { Input } from "../../../ui/input";
import { Badge } from "../../../ui/badge";
import { useNavigate } from "react-router-dom";
import {
  PharmacyCard,
} from "../../patient/pharma/finder-data/PharmacyCard.tsx";
import { SearchBar } from "../../patient/pharma/finder-data/SearchBar.tsx";
import {
  sampleMedicines,
  samplePharmacies,
} from "../../patient/pharma/finder-data/sampleData.ts";

const MedicineFinder = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [locationName, setLocationName] = useState<string>("");
  const [isLocating, setIsLocating] = useState(true);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [filteredResults, setFilteredResults] = useState(samplePharmacies);
  const navigate = useNavigate();

  // Function to get location name from coordinates (reverse geocoding)
  const getLocationName = async (lat: number, lng: number) => {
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

  // Function to get user's current location
  const getUserLocation = async () => {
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
          maximumAge: 300000, // 5 minutes
        });
      });

      const { latitude, longitude } = position.coords;
      setUserLocation({ lat: latitude, lng: longitude });
      
      // Get location name from coordinates
      const name = await getLocationName(latitude, longitude);
      setLocationName(name);
      
    } catch (error: any) {
      console.error("Error getting location:", error);
      setLocationError("Unable to get your location");
      // Fallback to a default location (Mumbai)
      setUserLocation({ lat: 19.076, lng: 72.8777 });
      setLocationName("Mumbai, Maharashtra");
    } finally {
      setIsLocating(false);
    }
  };

  useEffect(() => {
    getUserLocation();
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      // Filter pharmacies that have the searched medicine
      const results = samplePharmacies.filter((pharmacy) =>
        pharmacy.medicines.some(
          (med) =>
            med.name.toLowerCase().includes(query.toLowerCase()) ||
            med.genericName?.toLowerCase().includes(query.toLowerCase())
        )
      );
      setFilteredResults(results);
    } else {
      setFilteredResults(samplePharmacies);
    }
  };

  const handleRefreshLocation = () => {
    getUserLocation();
  };

  const handleBackToHome = () => {
    navigate("/pharmacy-new"); // Navigate to home page
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/5 to-primary/5">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              {/* Back arrow button */}
              <Button
                variant="ghost"
                size="icon"
                onClick={handleBackToHome}
                className="h-10 w-10 rounded-full mr-1"
                title="Back to home"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary-hover rounded-xl flex items-center justify-center">
                <Activity className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Real-time medicine availability</h1>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {isLocating ? (
                <div className="flex items-center text-sm text-muted-foreground">
                  <RefreshCw className="h-4 w-4 mr-1 animate-spin" />
                  <span>Detecting location...</span>
                </div>
              ) : locationError ? (
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{locationName}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 h-7 px-2"
                    onClick={handleRefreshLocation}
                    title="Refresh location"
                  >
                    <RefreshCw className="h-3 w-3" />
                  </Button>
                </div>
              ) : (
                <div className="flex items-center text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{locationName}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-2 h-7 px-2"
                    onClick={handleRefreshLocation}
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
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="mb-8">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              Find medicines near you
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Search for medicines with real-time availability from verified
              pharmacies within 5km radius
            </p>
          </div>

          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Results Stats */}
        {searchQuery && (
          <div className="mb-6">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-foreground">
                Results for "{searchQuery}"
              </h3>
              <Badge variant="outline" className="text-sm">
                {filteredResults.length} pharmacies found
              </Badge>
            </div>
          </div>
        )}

        {/* Pharmacy Results */}
        <div className="space-y-4">
          {filteredResults.length > 0 ? (
            filteredResults.map((pharmacy) => (
              <PharmacyCard
                key={pharmacy.id}
                pharmacy={pharmacy}
                searchQuery={searchQuery}
                userLocation={userLocation}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 bg-muted rounded-full flex items-center justify-center">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No medicines found
              </h3>
              <p className="text-muted-foreground">
                Try searching with a different medicine name or check the
                spelling
              </p>
            </div>
          )}
        </div>

        {!searchQuery && (
          <div className="mt-12 text-center">
            <h3 className="text-lg font-semibold text-foreground mb-4">
              Popular searches
            </h3>
            <div className="flex flex-wrap justify-center gap-2">
              {sampleMedicines.slice(0, 8).map((medicine) => (
                <Button
                  key={medicine.id}
                  variant="outline"
                  size="sm"
                  onClick={() => handleSearch(medicine.name)}
                  className="text-sm"
                >
                  {medicine.name}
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