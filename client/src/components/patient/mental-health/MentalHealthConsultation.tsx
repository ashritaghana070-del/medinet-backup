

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
import { Users, Search, MapPin, Star, DollarSign, CalendarIcon, Video, Phone, MessageSquare } from "lucide-react"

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
    bio: "Dr. Johnson has over 10 years of experience helping clients overcome anxiety and depression using evidence-based approaches.",
    sessionTypes: ["video", "phone", "chat"],
  },
  {
    id: "2",
    name: "Dr. Michael Chen",
    title: "Licensed Marriage & Family Therapist",
    specializations: ["Couples Therapy", "Family Therapy", "Communication"],
    location: "Los Angeles, CA",
    rating: 4.8,
    reviews: 89,
    price: 180,
    availability: ["Tue", "Thu", "Sat"],
    image: "/placeholder.svg?height=100&width=100",
    bio: "Specializing in relationship counseling with a focus on improving communication and building stronger connections.",
    sessionTypes: ["video", "phone"],
  },
  {
    id: "3",
    name: "Dr. Emily Rodriguez",
    title: "Licensed Clinical Social Worker",
    specializations: ["PTSD", "Trauma", "EMDR", "Mindfulness"],
    location: "Chicago, IL",
    rating: 4.9,
    reviews: 156,
    price: 140,
    availability: ["Mon", "Tue", "Thu", "Fri"],
    image: "/placeholder.svg?height=100&width=100",
    bio: "Expert in trauma-informed care with specialized training in EMDR and mindfulness-based interventions.",
    sessionTypes: ["video", "chat"],
  },
]

export default function Therapists() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedSpecialization, setSelectedSpecialization] = useState("All Specializations")
  const [selectedLocation, setSelectedLocation] = useState("All Locations")
  const [selectedTherapist, setSelectedTherapist] = useState<Therapist | null>(null)
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [selectedTime, setSelectedTime] = useState("")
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
    if (!selectedTherapist || !selectedDate || !selectedTime) return

    toast({
      title: "Appointment Booked!",
      description: `Your session with ${selectedTherapist.name} is scheduled for ${selectedDate.toDateString()} at ${selectedTime}`,
    })
    setSelectedTherapist(null)
  }

  const availableTimes = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"]

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Users className="h-8 w-8 text-blue-600" />
          Find a Therapist
        </h1>
        <p className="text-gray-600">Connect with licensed mental health professionals</p>
      </div>

      {/* Search and Filters */}
      <Card>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
              <Input
                placeholder="Search therapists..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
              <SelectTrigger>
                <SelectValue placeholder="Specialization" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Specializations">All Specializations</SelectItem>
                <SelectItem value="Anxiety">Anxiety</SelectItem>
                <SelectItem value="Depression">Depression</SelectItem>
                <SelectItem value="Trauma">Trauma</SelectItem>
                <SelectItem value="Couples Therapy">Couples Therapy</SelectItem>
                <SelectItem value="CBT">CBT</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedLocation} onValueChange={setSelectedLocation}>
              <SelectTrigger>
                <SelectValue placeholder="Location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All Locations">All Locations</SelectItem>
                <SelectItem value="New York">New York</SelectItem>
                <SelectItem value="Los Angeles">Los Angeles</SelectItem>
                <SelectItem value="Chicago">Chicago</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              onClick={() => {
                setSearchTerm("")
                setSelectedSpecialization("All Specializations")
                setSelectedLocation("All Locations")
              }}
            >
              Clear Filters
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Therapist List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTherapists.map((therapist) => (
          <Card key={therapist.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={therapist.image || "/placeholder.svg"} />
                  <AvatarFallback>
                    {therapist.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-2">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{therapist.name}</h3>
                    <p className="text-sm text-gray-600">{therapist.title}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium">{therapist.rating}</span>
                      <span className="text-sm text-gray-500">({therapist.reviews} reviews)</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    {therapist.location}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {therapist.specializations.map((spec) => (
                      <Badge key={spec} variant="secondary" className="text-xs">
                        {spec}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />${therapist.price}/session
                      </div>
                      <div className="flex items-center gap-1">
                        {therapist.sessionTypes.includes("video") && <Video className="h-4 w-4" />}
                        {therapist.sessionTypes.includes("phone") && <Phone className="h-4 w-4" />}
                        {therapist.sessionTypes.includes("chat") && <MessageSquare className="h-4 w-4" />}
                      </div>
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button onClick={() => setSelectedTherapist(therapist)}>Book Session</Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Book Session with {therapist.name}</DialogTitle>
                          <DialogDescription>
                            Choose your preferred date and time for your therapy session
                          </DialogDescription>
                        </DialogHeader>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-medium mb-3">Select Date</h4>
                            <Calendar
                              mode="single"
                              selected={selectedDate}
                              onSelect={setSelectedDate}
                              className="rounded-md border"
                            />
                          </div>

                          <div className="space-y-4">
                            <div>
                              <h4 className="font-medium mb-3">Available Times</h4>
                              <div className="grid grid-cols-2 gap-2">
                                {availableTimes.map((time) => (
                                  <Button
                                    key={time}
                                    variant={selectedTime === time ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => setSelectedTime(time)}
                                  >
                                    {time}
                                  </Button>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-medium mb-2">Session Type</h4>
                              <div className="flex gap-2">
                                {therapist.sessionTypes.map((type) => (
                                  <Badge key={type} variant="outline" className="capitalize">
                                    {type}
                                  </Badge>
                                ))}
                              </div>
                            </div>

                            <div className="pt-4 border-t">
                              <div className="flex items-center justify-between mb-4">
                                <span className="font-medium">Session Fee:</span>
                                <span className="text-lg font-bold">${therapist.price}</span>
                              </div>
                              <Button
                                onClick={handleBookAppointment}
                                className="w-full"
                                disabled={!selectedDate || !selectedTime}
                              >
                                <CalendarIcon className="h-4 w-4 mr-2" />
                                Confirm Booking
                              </Button>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t">
                <p className="text-sm text-gray-600">{therapist.bio}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}