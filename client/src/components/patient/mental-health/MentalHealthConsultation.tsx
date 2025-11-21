import { useState } from "react"
import { Card, CardContent } from "../../../ui/card"
import { Button } from "../../../ui/button"
import { Input } from "../../../ui/input"
import { Badge } from "../../../ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "../../../ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../ui/dialog"
import { Calendar } from "../../../ui/calendar"
import { useToast } from "../../../hooks/use-toast"
import { 
  Users, 
  Search, 
  MapPin, 
  Star, 
  DollarSign, 
  CalendarIcon, 
  Video, 
  Phone, 
  MessageSquare,
  Sparkles,
  Filter,
  Clock,
  Award,
  Shield,
  Heart,
  Zap
} from "lucide-react"

interface Therapist {
  id: string
  name: string
  title: string
  specializations: string[]
  location: string
  rating: number
  reviews: number
  price: number
  availability: string[]
  image: string
  bio: string
  sessionTypes: ("video" | "phone" | "chat")[]
  experience: string
  languages: string[]
  verified: boolean
}

const mockTherapists: Therapist[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    title: "Licensed Clinical Psychologist",
    specializations: ["Anxiety", "Depression", "CBT", "Trauma"],
    location: "New York, NY",
    rating: 4.9,
    reviews: 127,
    price: 150,
    availability: ["Mon", "Wed", "Fri"],
    image: "/placeholder.svg?height=100&width=100",
    bio: "Dr. Johnson has over 10 years of experience helping clients overcome anxiety and depression using evidence-based approaches. Specializes in CBT and mindfulness techniques.",
    sessionTypes: ["video", "phone", "chat"],
    experience: "10+ years",
    languages: ["English", "Spanish"],
    verified: true
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    title: "Licensed Marriage & Family Therapist",
    specializations: ["Couples Therapy", "Family Therapy", "Communication", "Relationships"],
    location: "Los Angeles, CA",
    rating: 4.8,
    reviews: 89,
    price: 180,
    availability: ["Tue", "Thu", "Sat"],
    image: "/placeholder.svg?height=100&width=100",
    bio: "Specializing in relationship counseling with a focus on improving communication and building stronger connections. Gottman Method certified.",
    sessionTypes: ["video", "phone"],
    experience: "8+ years",
    languages: ["English", "Mandarin"],
    verified: true
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    title: "Licensed Clinical Social Worker",
    specializations: ["PTSD", "Trauma", "EMDR", "Mindfulness", "Anxiety"],
    location: "Chicago, IL",
    rating: 4.9,
    reviews: 156,
    price: 140,
    availability: ["Mon", "Tue", "Thu", "Fri"],
    image: "/placeholder.svg?height=100&width=100",
    bio: "Expert in trauma-informed care with specialized training in EMDR and mindfulness-based interventions. Passionate about holistic healing.",
    sessionTypes: ["video", "chat"],
    experience: "12+ years",
    languages: ["English", "Spanish"],
    verified: true
  },
]

export default function Therapists() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialization, setSelectedSpecialization] = useState("All Specializations")
  const [selectedLocation, setSelectedLocation] = useState("All Locations")
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState("")
  const [selectedSessionType, setSelectedSessionType] = useState<string>("")
  const { toast } = useToast()

  const filteredTherapists = mockTherapists.filter((therapist) => {
    const matchesSearch =
      therapist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      therapist.specializations.some((spec) => spec.toLowerCase().includes(searchTerm.toLowerCase()))
    const matchesSpecialization =
      selectedSpecialization === "All Specializations" || therapist.specializations.includes(selectedSpecialization)
    const matchesLocation = selectedLocation === "All Locations" || therapist.location.includes(selectedLocation)

    return matchesSearch && matchesSpecialization && matchesLocation
  })

  const handleBookAppointment = () => {
    if (!selectedTherapist || !selectedDate || !selectedTime || !selectedSessionType) return

    toast({
      title: "🎉 Appointment Booked!",
      description: `Your ${selectedSessionType} session with ${selectedTherapist.name} is scheduled for ${selectedDate.toDateString()} at ${selectedTime}`,
    })
    setSelectedTherapist(null)
    setSelectedSessionType("")
  }

  const availableTimes = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"]

  const specializations = ["All Specializations", "Anxiety", "Depression", "Trauma", "Couples Therapy", "CBT", "PTSD", "Relationships", "Mindfulness"]
  const locations = ["All Locations", "New York", "Los Angeles", "Chicago", "Remote"]

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl shadow-lg">
                <Users className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-700 bg-clip-text text-transparent">
                  Find Your Therapist
                </h1>
                <p className="text-gray-600 text-lg mt-1">Connect with licensed mental health professionals tailored to your needs</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl border border-blue-200">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-800">{mockTherapists.length} verified therapists</span>
          </div>
        </div>
      </div>

      {/* Search and Filters */}
      <Card className="bg-gradient-to-br from-white to-blue-50/50 border-blue-200 shadow-lg hover:shadow-xl transition-all duration-300">
        <CardContent className="p-8">
          <div className="flex items-center gap-2 mb-6">
            <Filter className="h-5 w-5 text-blue-600" />
            <h3 className="text-lg font-semibold text-gray-900">Find Your Perfect Match</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
              <Input
                placeholder="Search therapists or specialties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 transition-colors"
              />
            </div>
            
            <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
              <SelectTrigger className="h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 transition-colors">
                <SelectValue placeholder="Specialization" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-2">
                {specializations.map((spec) => (
                  <SelectItem key={spec} value={spec} className="rounded-lg py-3">
                    {spec}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger className="h-12 border-2 border-gray-200 rounded-xl focus:border-blue-500 transition-colors">
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent className="rounded-xl border-2">
                {locations.map((location) => (
                  <SelectItem key={location} value={location} className="rounded-lg py-3">
                    {location}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedSpecialization("All Specializations")
                setSelectedLocation("All Locations")
              }}
              className="h-12 border-2 border-gray-300 rounded-xl hover:border-gray-400 transition-colors"
            >
              <Zap className="h-4 w-4 mr-2" />
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-lg font-semibold text-gray-900">
            {filteredTherapists.length} Therapists Found
          </span>
          <Badge variant="secondary" className="bg-blue-100 text-blue-700">
            Verified Professionals
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Shield className="h-4 w-4 text-green-600" />
          All therapists are licensed and verified
        </div>
      </div>

      {/* Therapist List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredTherapists.map((therapist) => (
          <Card 
            key={therapist.id} 
            className="group hover:shadow-2xl transition-all duration-300 border-2 border-gray-100 hover:border-blue-200 bg-gradient-to-br from-white to-gray-50/50 hover:to-blue-50/30 cursor-pointer transform hover:-translate-y-1"
          >
            <CardContent className="p-6">
              {/* Header with Avatar and Basic Info */}
              <div className="flex gap-4">
                <div className="relative">
                  <Avatar className="h-20 w-20 border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300">
                    <AvatarImage src={therapist.image || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                      {therapist.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {therapist.verified && (
                    <div className="absolute -bottom-1 -right-1 p-1 bg-green-500 rounded-full border-2 border-white">
                      <Shield className="h-3 w-3 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-700 transition-colors">
                        {therapist.name}
                      </h3>
                      <Award className="h-4 w-4 text-yellow-500" />
                    </div>
                    <p className="text-sm text-gray-600 font-medium">{therapist.title}</p>
                  </div>

                  {/* Rating and Location */}
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1 rounded-full">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-bold text-gray-900">{therapist.rating}</span>
                      <span className="text-sm text-gray-500">({therapist.reviews})</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <MapPin className="h-4 w-4" />
                      {therapist.location}
                    </div>
                  </div>
                </div>
              </div>

              {/* Specializations */}
              <div className="mt-4">
                <div className="flex flex-wrap gap-2">
                  {therapist.specializations.slice(0, 3).map((spec) => (
                    <Badge 
                      key={spec} 
                      variant="secondary" 
                      className="bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100 transition-colors"
                    >
                      {spec}
                    </Badge>
                  ))}
                  {therapist.specializations.length > 3 && (
                    <Badge variant="outline" className="text-gray-500">
                      +{therapist.specializations.length - 3} more
                    </Badge>
                  )}
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Clock className="h-4 w-4 text-blue-500" />
                  <span>{therapist.experience}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Heart className="h-4 w-4 text-pink-500" />
                  <span>{therapist.languages.join(", ")}</span>
                </div>
              </div>

              {/* Bio Preview */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <p className="text-sm text-gray-600 line-clamp-2">{therapist.bio}</p>
              </div>

              {/* Footer with Price and Action */}
              <div className="mt-4 pt-4 border-t border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 font-bold text-gray-900">
                      <DollarSign className="h-5 w-5 text-green-600" />
                      <span className="text-lg">${therapist.price}</span>
                      <span className="text-sm text-gray-500 font-normal">/session</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {therapist.sessionTypes.includes("video") && (
                        <Video className="h-4 w-4 text-blue-600" />
                      )}
                      {therapist.sessionTypes.includes("phone") && (
                        <Phone className="h-4 w-4 text-green-600" />
                      )}
                      {therapist.sessionTypes.includes("chat") && (
                        <MessageSquare className="h-4 w-4 text-purple-600" />
                      )}
                    </div>
                  </div>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button 
                        onClick={() => setSelectedTherapist(therapist)}
                        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                      >
                        <CalendarIcon className="h-4 w-4 mr-2" />
                        Book Session
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl rounded-2xl">
                      <DialogHeader className="space-y-3">
                        <div className="flex items-center gap-4">
                          <Avatar className="h-16 w-16 border-4 border-blue-100">
                            <AvatarImage src={therapist.image || "/placeholder.svg"} />
                            <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-600 text-white font-semibold">
                              {therapist.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <DialogTitle className="text-2xl flex items-center gap-2">
                              {therapist.name}
                              {therapist.verified && (
                                <Shield className="h-5 w-5 text-green-600" />
                              )}
                            </DialogTitle>
                            <DialogDescription className="text-base">
                              {therapist.title} • {therapist.experience}
                            </DialogDescription>
                          </div>
                        </div>
                      </DialogHeader>

                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left Column - Calendar */}
                        <div className="space-y-6">
                          <div>
                            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                              <CalendarIcon className="h-5 w-5 text-blue-600" />
                              Select Date
                            </h4>
                            <Calendar
                              mode="single"
                              selected={selectedDate}
                              onSelect={setSelectedDate}
                              className="rounded-2xl border-2 p-4"
                            />
                          </div>

                          {/* Therapist Info Card */}
                          <Card className="bg-gradient-to-br from-gray-50 to-blue-50 border-blue-200">
                            <CardContent className="p-4 space-y-3">
                              <div className="flex items-center justify-between">
                                <span className="font-semibold">Session Fee:</span>
                                <span className="text-xl font-bold text-green-600">${therapist.price}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <MapPin className="h-4 w-4" />
                                {therapist.location}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-gray-600">
                                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                                {therapist.rating} rating ({therapist.reviews} reviews)
                              </div>
                            </CardContent>
                          </Card>
                        </div>

                        {/* Right Column - Booking Details */}
                        <div className="space-y-6">
                          {/* Available Times */}
                          <div>
                            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                              <Clock className="h-5 w-5 text-blue-600" />
                              Available Times
                            </h4>
                            <div className="grid grid-cols-2 gap-3">
                              {availableTimes.map((time) => (
                                <Button
                                  key={time}
                                  variant={selectedTime === time ? "default" : "outline"}
                                  size="lg"
                                  onClick={() => setSelectedTime(time)}
                                  className={`rounded-xl h-12 font-medium ${
                                    selectedTime === time 
                                      ? "bg-blue-600 text-white shadow-lg" 
                                      : "border-2 hover:border-blue-300 hover:bg-blue-50"
                                  }`}
                                >
                                  {time}
                                </Button>
                              ))}
                            </div>
                          </div>

                          {/* Session Type */}
                          <div>
                            <h4 className="font-semibold text-lg mb-4 flex items-center gap-2">
                              <Video className="h-5 w-5 text-blue-600" />
                              Session Type
                            </h4>
                            <div className="flex gap-3">
                              {therapist.sessionTypes.map((type) => (
                                <Button
                                  key={type}
                                  variant={selectedSessionType === type ? "default" : "outline"}
                                  onClick={() => setSelectedSessionType(type)}
                                  className={`capitalize rounded-xl flex-1 ${
                                    selectedSessionType === type 
                                      ? "bg-purple-600 text-white shadow-lg" 
                                      : "border-2 hover:border-purple-300 hover:bg-purple-50"
                                  }`}
                                >
                                  {type === "video" && <Video className="h-4 w-4 mr-2" />}
                                  {type === "phone" && <Phone className="h-4 w-4 mr-2" />}
                                  {type === "chat" && <MessageSquare className="h-4 w-4 mr-2" />}
                                  {type}
                                </Button>
                              ))}
                            </div>
                          </div>

                          {/* Booking Summary */}
                          <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
                            <CardContent className="p-4 space-y-4">
                              <h4 className="font-semibold text-lg text-green-900">Booking Summary</h4>
                              <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                  <span className="text-gray-600">Therapist:</span>
                                  <span className="font-medium">{therapist.name}</span>
                                </div>
                                {selectedDate && (
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Date:</span>
                                    <span className="font-medium">{selectedDate.toDateString()}</span>
                                  </div>
                                )}
                                {selectedTime && (
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Time:</span>
                                    <span className="font-medium">{selectedTime}</span>
                                  </div>
                                )}
                                {selectedSessionType && (
                                  <div className="flex justify-between">
                                    <span className="text-gray-600">Session Type:</span>
                                    <span className="font-medium capitalize">{selectedSessionType}</span>
                                  </div>
                                )}
                                <div className="border-t pt-2">
                                  <div className="flex justify-between font-semibold">
                                    <span>Total:</span>
                                    <span className="text-green-600">${therapist.price}</span>
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>

                          {/* Confirm Button */}
                          <Button
                            onClick={handleBookAppointment}
                            className="w-full h-14 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                            disabled={!selectedDate || !selectedTime || !selectedSessionType}
                          >
                            <CalendarIcon className="h-5 w-5 mr-2" />
                            Confirm Booking
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {filteredTherapists.length === 0 && (
        <Card className="text-center py-16 bg-gradient-to-br from-gray-50 to-blue-50/30 border-2 border-dashed border-gray-300">
          <CardContent className="space-y-4">
            <Users className="h-16 w-16 text-gray-400 mx-auto" />
            <h3 className="text-xl font-semibold text-gray-900">No therapists found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Try adjusting your search criteria or filters to find available therapists that match your needs.
            </p>
            <Button
              onClick={() => {
                setSearchTerm("")
                setSelectedSpecialization("All Specializations")
                setSelectedLocation("All Locations")
              }}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
            >
              Clear All Filters
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}