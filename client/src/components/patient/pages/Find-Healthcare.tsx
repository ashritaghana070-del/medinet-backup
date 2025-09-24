
import React, { useState, useEffect, useCallback } from "react"
import { Input } from "../../../ui/input"
import { Button } from "../../../ui/button"
import { MapPin, Hospital, Home, Heart, List, Search, Navigation, X } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api'

const HealthcareSearchSection = () => {
  const [pincode, setPincode] = useState("")
  const [selectedFacility, setSelectedFacility] = useState<string | null>(null)
  const [facilities, setFacilities] = useState<any[]>([])
  const [selectedPlace, setSelectedPlace] = useState<any>(null)
  const [mapCenter, setMapCenter] = useState({ lat: 19.0760, lng: 72.8777 }) 
  const [error, setError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const facilityTypes = [
    { label: "Hospitals", icon: Hospital, value: "hospital" },
    { label: "Clinics", icon: Home, value: "doctor" },
    { label: "Pharmacies", icon: Heart, value: "pharmacy" },
    { label: "Labs", icon: List, value: "diagnostic_center" },
  ]

  const containerStyle = {
    width: '100%',
    height: '400px'
  }

  // Use Vite's environment variable system
  const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ""

  // Convert pincode to lat/lng using Google Geocoding API
  const geocodePincode = async (pincode: string) => {
    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${pincode}&key=${GOOGLE_MAPS_API_KEY}`
      )
      const data = await response.json()
      if (data.status === 'OK' && data.results.length > 0) {
        return data.results[0].geometry.location
      }
      setError(`Invalid pincode: ${pincode}. Please try a different pincode.`)
      return null
    } catch (error) {
      console.error('Geocoding error:', error)
      setError('Failed to geocode pincode. Please check your network or API key.')
      return null
    }
  }

  // Fetch nearby facilities using Google Places API
  const searchFacilities = useCallback(async () => {
    if (!pincode || !selectedFacility || !GOOGLE_MAPS_API_KEY) {
      setFacilities([])
      if (!GOOGLE_MAPS_API_KEY) {
        setError('Google Maps API key is missing. Please contact the administrator.')
      }
      return
    }

    setIsLoading(true)
    setError(null)
    setFacilities([])

    const location = await geocodePincode(pincode)
    if (!location) {
      setIsLoading(false)
      return
    }

    setMapCenter(location)

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${location.lat},${location.lng}&radius=5000&type=${selectedFacility}&key=${GOOGLE_MAPS_API_KEY}`
      )
      const data = await response.json()

      if (data.status === 'OK') {
        const formattedFacilities = data.results.map((place: any) => ({
          id: place.place_id,
          name: place.name,
          address: place.vicinity,
          pincode: pincode,
          phone: place.formatted_phone_number || 'Not available',
          services: place.types || ['General'],
          location: {
            lat: place.geometry.location.lat,
            lng: place.geometry.location.lng
          }
        }))
        setFacilities(formattedFacilities)
      } else {
        setError(`No ${selectedFacility} found near pincode ${pincode}.`)
      }
    } catch (error) {
      console.error('Places API error:', error)
      setError('Failed to fetch facilities. Please check your network or API key.')
    } finally {
      setIsLoading(false)
    }
  }, [pincode, selectedFacility, GOOGLE_MAPS_API_KEY])

  const clearSearch = () => {
    setPincode("")
    setSelectedFacility(null)
    setFacilities([])
    setSelectedPlace(null)
    setMapCenter({ lat: 19.0760, lng: 72.8777 })
    setError(null)
    setIsLoading(false)
  }

  useEffect(() => {
    if (pincode && selectedFacility && GOOGLE_MAPS_API_KEY) {
      searchFacilities()
    }
  }, [pincode, selectedFacility, searchFacilities])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    searchFacilities()
  }

  const onMapLoad = useCallback((map: google.maps.Map) => {
    // Additional map initialization if needed
  }, [])

  return (
    <section className="py-20 bg-gradient-to-br from-[#f0f7ff] to-[#cde2fc]">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl font-bold mb-4">Find Healthcare Nearby</h2>
          <p className="text-lg text-gray-600">
            Locate hospitals, clinics, and other healthcare facilities by pincode
          </p>
        </div>

        <form onSubmit={handleSearch} className="bg-white p-6 rounded-xl shadow-md max-w-4xl mx-auto mb-12">
          <div className="mb-6">
            <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 mb-1">
              Enter Pincode
            </label>
            <div className="relative">
              <Input
                id="pincode"
                type="text"
                placeholder="Enter 6-digit pincode"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="pl-10"
                pattern="\d{6}"
                maxLength={6}
                required
              />
              <MapPin className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Facility Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {facilityTypes.map((facility, idx) => {
                const Icon = facility.icon
                const isSelected = selectedFacility === facility.value

                return (
                  <div
                    key={idx}
                    onClick={() => setSelectedFacility(facility.value)}
                    className={`border rounded-lg p-3 flex flex-col items-center justify-center cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-wellify-100 border-wellify-500"
                        : "hover:bg-wellify-50 hover:border-wellify-300"
                    }`}
                  >
                    <Icon
                      className={`h-6 w-6 mb-1 ${
                        isSelected ? "text-wellify-700" : "text-wellify-600"
                      }`}
                    />
                    <span className="text-sm">{facility.label}</span>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              type="submit"
              className="flex-1 bg-wellify-600 hover:bg-wellify-700"
              disabled={!pincode || !selectedFacility || !GOOGLE_MAPS_API_KEY || isLoading}
            >
              <Search className="mr-2 h-5 w-5" />
              {isLoading ? 'Searching...' : 'Find Healthcare Facilities'}
            </Button>
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={clearSearch}
            >
              <X className="mr-2 h-5 w-5" />
              Clear
            </Button>
          </div>
        </form>

        {error && (
          <div className="text-center text-red-600 p-4 max-w-6xl mx-auto bg-white rounded-xl shadow-md mb-6">
            {error}
          </div>
        )}

        {isLoading && (
          <div className="text-center text-gray-600 p-4 max-w-6xl mx-auto bg-white rounded-xl shadow-md mb-6">
            Loading facilities...
          </div>
        )}

        {facilities.length > 0 && GOOGLE_MAPS_API_KEY && (
          <div className="bg-white rounded-xl shadow-md p-6 max-w-6xl mx-auto">
            <h3 className="text-xl font-semibold mb-4">
              {selectedFacility?.toUpperCase()} in {pincode}
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="h-full">
                <LoadScript googleMapsApiKey={GOOGLE_MAPS_API_KEY}>
                  <GoogleMap
                    mapContainerStyle={containerStyle}
                    center={mapCenter}
                    zoom={14}
                    onLoad={onMapLoad}
                  >
                    {facilities.map((facility) => (
                      <Marker
                        key={facility.id}
                        position={facility.location}
                        onClick={() => setSelectedPlace(facility)}
                        icon={{
                          url: `https://maps.google.com/mapfiles/ms/icons/${
                            selectedFacility === 'hospital' ? 'red' : 
                            selectedFacility === 'doctor' ? 'green' :
                            selectedFacility === 'pharmacy' ? 'blue' : 'purple'
                          }-dot.png`
                        }}
                      />
                    ))}
                    
                    {selectedPlace && (
                      <InfoWindow
                        position={selectedPlace.location}
                        onCloseClick={() => setSelectedPlace(null)}
                      >
                        <div className="p-2">
                          <h4 className="font-bold">{selectedPlace.name}</h4>
                          <p className="text-sm">{selectedPlace.address}</p>
                          <p className="text-sm">{selectedPlace.phone}</p>
                          <Button
                            size="sm"
                            className="mt-2"
                            onClick={() => {
                              window.open(
                                `https://www.google.com/maps/dir/?api=1&destination=${selectedPlace.location.lat},${selectedPlace.location.lng}`,
                                '_blank'
                              )
                            }}
                          >
                            <Navigation className="mr-2 h-4 w-4" />
                            Get Directions
                          </Button>
                        </div>
                      </InfoWindow>
                    )}
                  </GoogleMap>
                </LoadScript>
              </div>
              
              <div className="space-y-4 overflow-y-auto max-h-[400px]">
                {facilities.map((facility) => (
                  <div key={facility.id} className="border rounded-lg p-4 hover:shadow-lg transition-shadow">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-lg">{facility.name}</h4>
                        <p className="text-sm text-gray-600">{facility.address}</p>
                        <p className="text-sm text-gray-600">{facility.phone}</p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedPlace(facility)
                          setMapCenter(facility.id ? facility.location : mapCenter)
                        }}
                      >
                        View on Map
                      </Button>
                    </div>
                    
                    <div className="mt-20">
                      <h5 className="text-sm font-medium mb-1">Services:</h5>
                      <div className="flex flex-wrap gap-2">
                        {facility.services.map((service: string, index: number) => (
                          <span
                            key={index}
                            className="bg-wellify-100 text-gray-900 text-sm px-2 py-1 rounded"
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default HealthcareSearchSection





