"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { motion } from "framer-motion"
import {
  TestTube,
  Clock,
  Home,
  Check,
  Info,
  AlertCircle,
  ScanLine,
  CreditCard,
  Smartphone,
  Wallet,
  Building2,
} from "lucide-react"
import { Button } from "../../../ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../../../ui/card"
import { Label } from "../../../ui/label"
import { Input } from "../../../ui/input"
import { Badge } from "../../../ui/badge"
import { cn } from "../../../lib/utils"
import { useToast } from "../../../hooks/use-toast"
import { RadioGroup, RadioGroupItem } from "../../../ui/radio-group"
import { Layout } from "./Layout";

// Types
interface Test {
  id: number
  name: string
  description: string
  price: number
  duration: string
  category: string
  categoryId: number
  type: string
  requiresFacility: boolean
  requiredEquipment?: string[]
}

interface Location {
  id: number
  name: string
  address: string
  type: string
  isHospital: boolean
  equipment?: string[]
}

interface Address {
  street: string
  city: string
  state: string
  zipCode: string
}

// Constants
const TEST_TYPES = {
  LAB: "lab",
  RADIOLOGY: "radiology",
}

const VISIT_TYPES = {
  HOME: "home",
  FACILITY: "facility",
}

const PAYMENT_METHODS = {
  CARD: "card",
  MOBILE: "mobile",
  INSURANCE: "insurance",
}

// Sample data
const tests: Test[] = [
  // Lab Tests
  {
    id: 1,
    name: "Complete Blood Count (CBC)",
    description: "Evaluates overall health and detects a wide range of disorders.",
    price: 49.99,
    duration: "10-15 minutes",
    category: "Blood",
    categoryId: 1,
    type: TEST_TYPES.LAB,
    requiresFacility: false,
  },
  {
    id: 2,
    name: "Blood Glucose Test",
    description: "Measures the amount of glucose in your blood to screen for diabetes.",
    price: 29.99,
    duration: "5 minutes",
    category: "Blood",
    categoryId: 1,
    type: TEST_TYPES.LAB,
    requiresFacility: false,
  },
  {
    id: 3,
    name: "Lipid Panel",
    description: "Measures cholesterol and triglycerides to assess heart disease risk.",
    price: 39.99,
    duration: "10 minutes",
    category: "Blood",
    categoryId: 1,
    type: TEST_TYPES.LAB,
    requiresFacility: false,
  },
  {
    id: 4,
    name: "Thyroid Function Test",
    description: "Evaluates thyroid hormone levels to check thyroid function.",
    price: 59.99,
    duration: "10 minutes",
    category: "Endocrine",
    categoryId: 3,
    type: TEST_TYPES.LAB,
    requiresFacility: false,
  },
  // Radiology Tests
  {
    id: 7,
    name: "X-Ray Chest",
    description: "Imaging of chest to evaluate lungs and heart",
    price: 89.99,
    duration: "15-20 minutes",
    category: "Imaging",
    categoryId: 5,
    type: TEST_TYPES.RADIOLOGY,
    requiresFacility: true,
    requiredEquipment: ["X-Ray"],
  },
  {
    id: 8,
    name: "MRI Brain",
    description: "Detailed imaging of brain structures",
    price: 299.99,
    duration: "30-45 minutes",
    category: "Imaging",
    categoryId: 5,
    type: TEST_TYPES.RADIOLOGY,
    requiresFacility: true,
    requiredEquipment: ["MRI"],
  },
  {
    id: 9,
    name: "CT Scan Abdomen",
    description: "Cross-sectional imaging of abdominal organs",
    price: 199.99,
    duration: "20-30 minutes",
    category: "Imaging",
    categoryId: 5,
    type: TEST_TYPES.RADIOLOGY,
    requiresFacility: true,
    requiredEquipment: ["CT Scan"],
  },
]

const testCategories = [
  { id: 1, name: "Blood" },
  { id: 2, name: "Respiratory" },
  { id: 3, name: "Endocrine" },
  { id: 4, name: "Nutritional" },
  { id: 5, name: "Imaging" },
]

const locations: Location[] = [
  {
    id: 1,
    name: "Wellify Central Lab",
    address: "123 Health St, Medical City",
    type: TEST_TYPES.LAB,
    isHospital: true,
  },
  {
    id: 2,
    name: "City Diagnostic Center",
    address: "456 Wellness Ave, Health Town",
    type: TEST_TYPES.LAB,
    isHospital: false,
  },
  {
    id: 3,
    name: "Metro Imaging Center",
    address: "789 Care Blvd, Metro City",
    type: TEST_TYPES.RADIOLOGY,
    isHospital: false,
    equipment: ["X-Ray", "MRI", "CT Scan"],
  },
]

const timeSlots = [
  "9:00 AM",
  "9:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "2:30 PM",
  "3:00 PM",
  "3:30 PM",
  "4:00 PM",
]

// Animation variants
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
}

const slideUp = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.3 } },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Payment Option Component
const PaymentOption = ({
  icon,
  name,
  selected,
  onClick,
}: {
  icon: React.ReactNode
  name: string
  selected: boolean
  onClick: () => void
}) => (
  <motion.div
    whileHover={{ scale: 1.03 }}
    whileTap={{ scale: 0.98 }}
    onClick={onClick}
    className={`p-4 border rounded-lg cursor-pointer flex flex-col items-center ${
      selected ? "border-blue-500 bg-blue-50" : "border-gray-200 hover:border-blue-300"
    }`}
  >
    <div className="mb-2">{icon}</div>
    <span className="text-sm font-medium">{name}</span>
  </motion.div>
)

const DiagnosticTestBooking = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm()
  const { toast } = useToast()
  const [selectedTests, setSelectedTests] = useState<Test[]>([])
  const [availableLocations, setAvailableLocations] = useState<Location[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [bookingSuccess, setBookingSuccess] = useState(false)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const [activeTestType, setActiveTestType] = useState(TEST_TYPES.LAB)
  const [visitType, setVisitType] = useState(VISIT_TYPES.HOME)
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS.CARD)
  const [step, setStep] = useState(1)
  const [date, setDate] = useState("")
  const [timeSlot, setTimeSlot] = useState("")
  const [address, setAddress] = useState<Address>({
    street: "",
    city: "",
    state: "",
    zipCode: "",
  })

  // Filter tests by type, category and search term
  const filteredTests = tests
    .filter((test) => test.type === activeTestType)
    .filter((test) => (activeCategory ? test.categoryId === activeCategory : true))
    .filter((test) => (searchTerm ? test.name.toLowerCase().includes(searchTerm.toLowerCase()) : true))

  // Calculate total price with additional fees
  const calculateTotal = () => {
    const baseTotal = selectedTests.reduce((sum, test) => sum + test.price, 0)
    let additional = 0

    // Home collection fee
    if (visitType === VISIT_TYPES.HOME) {
      additional += 15
    }

    // Facility fee for radiology tests
    if (selectedTests.some((t) => t.requiresFacility)) {
      additional += 25
    }

    // Discount for multiple tests
    if (selectedTests.length > 3) {
      additional -= 10
    }

    return baseTotal + additional
  }

  const handleTestSelect = (test: Test) => {
    // Prevent selecting at-home for tests requiring facility
    if (visitType === VISIT_TYPES.HOME && test.requiresFacility) {
      toast({
        title: "Facility Required",
        description: "This test requires a facility visit. Please change to facility visit or deselect this test.",
        variant: "destructive",
      })
      return
    }

    setSelectedTests((prev) =>
      prev.some((t) => t.id === test.id) ? prev.filter((t) => t.id !== test.id) : [...prev, test],
    )
  }

  const handleNextStep = () => {
    // Validation for each step
    if (step === 1 && selectedTests.length === 0) {
      toast({
        title: "Selection Required",
        description: "Please select at least one test to continue.",
        variant: "destructive",
      })
      return
    }

    // Fix step 2 validation - should check visit type and location if facility
    if (step === 2) {
      if (visitType === VISIT_TYPES.FACILITY && !watch("location")) {
        toast({
          title: "Location Required",
          description: "Please select a facility location.",
          variant: "destructive",
        })
        return
      }
      // Check if selected tests are compatible with visit type
      if (visitType === VISIT_TYPES.HOME && selectedTests.some((t) => t.requiresFacility)) {
        toast({
          title: "Incompatible Selection",
          description:
            "Some selected tests require a facility visit. Please change to facility visit or deselect facility-required tests.",
          variant: "destructive",
        })
        return
      }
    }

    // Fix step 3 validation - this is where date and time should be checked
    if (step === 3 && (!date || !timeSlot)) {
      toast({
        title: "Schedule Required",
        description: "Please select both a date and time slot.",
        variant: "destructive",
      })
      return
    }

    if (step === 4 && visitType === VISIT_TYPES.HOME) {
      const { street, city, state, zipCode } = address
      if (!street || !city || !state || !zipCode) {
        toast({
          title: "Address Required",
          description: "Please fill in all address fields.",
          variant: "destructive",
        })
        return
      }
    }

    // Add this validation before the existing step 5 validation
    if (step === 5 && paymentMethod === PAYMENT_METHODS.INSURANCE) {
      const requiredInsuranceFields = [
        "insuranceProvider",
        "policyNumber",
        "memberId",
        "subscriberName",
        "subscriberDob",
        "relationshipToSubscriber",
      ]
      const missingFields = requiredInsuranceFields.filter((field) => !watch(field))

      if (missingFields.length > 0) {
        toast({
          title: "Insurance Information Required",
          description: "Please fill in all required insurance fields.",
          variant: "destructive",
        })
        return
      }
    }

    setStep(step + 1)
  }

  // Update available locations when visit type or test type changes
  useEffect(() => {
    const suitableLocations = locations.filter((loc) => {
      // Filter by test type
      if (activeTestType === TEST_TYPES.RADIOLOGY && loc.type !== TEST_TYPES.RADIOLOGY) {
        return false
      }

      // Filter by equipment requirements if radiology
      if (activeTestType === TEST_TYPES.RADIOLOGY) {
        const requiredEquipment = selectedTests
          .filter((t) => t.requiresFacility && t.requiredEquipment)
          .flatMap((t) => t.requiredEquipment || [])

        return requiredEquipment.every((req) => loc.equipment?.includes(req))
      }

      return true
    })

    setAvailableLocations(suitableLocations)
  }, [activeTestType, visitType, selectedTests])

  // Add this useEffect after the existing useEffect
  useEffect(() => {
    // If home visit is selected but some tests require facility, switch to facility
    if (visitType === VISIT_TYPES.HOME && selectedTests.some((t) => t.requiresFacility)) {
      setVisitType(VISIT_TYPES.FACILITY)
      toast({
        title: "Visit Type Changed",
        description: "Switched to facility visit because some selected tests require it.",
      })
    }
  }, [selectedTests, visitType, toast])

  // Render loading state
  if (isLoading)
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex justify-center items-center h-screen"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1, ease: "linear" }}
          className="w-16 h-16 rounded-full border-t-4 border-b-4 border-blue-600"
        />
      </motion.div>
    )

  // Render success state
  if (bookingSuccess) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="max-w-md mx-auto my-10 p-8 bg-white rounded-xl shadow-lg text-center"
      >
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="mb-6">
          <Check className="w-20 h-20 mx-auto text-green-500" />
        </motion.div>
        <h2 className="text-3xl font-bold text-blue-800 mb-4">Booking Confirmed!</h2>
        <div className="bg-blue-50 p-4 rounded-lg mb-6">
          <p className="font-medium">Reference #: WLF-{Date.now().toString().slice(-6)}</p>
          <p className="text-sm mt-1">
            {visitType === VISIT_TYPES.HOME
              ? "Our technician will visit your home at the scheduled time."
              : "Please arrive at the facility 15 minutes before your appointment."}
          </p>
        </div>
        <Button
          onClick={() => {
            setBookingSuccess(false)
            setSelectedTests([])
            setStep(1)
          }}
          className="w-full"
        >
          Book Another Test
        </Button>
      </motion.div>
    )
  }

  return (
    <Layout>
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-4 mt-6">
            Diagnostic Test Booking
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Book lab tests or radiology scans with flexible visit options
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Progress indicator */}
          <div className="mb-10">
            <div className="flex items-center justify-center w-full mb-4 gap-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <div
                  key={s}
                  className={`flex flex-col items-center ${s < step ? "text-blue-600" : s === step ? "text-blue-700 font-medium" : "text-gray-400"}`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center mb-2
                    ${
                      s < step
                        ? "bg-blue-100 text-blue-700 border-2 border-blue-600"
                        : s === step
                          ? "bg-blue-600 text-white"
                          : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {s}
                  </div>
                  <span className="text-xs">
                    {s === 1 && "Tests"}
                    {s === 2 && "Visit Type"}
                    {s === 3 && "Schedule"}
                    {s === 4 && "Details"}
                    {s === 5 && "Payment"}
                  </span>
                </div>
              ))}
            </div>
            <div className="w-full bg-gray-200 h-2 rounded-full">
              <div
                className="bg-gradient-to-r from-blue-600 to-green-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(step - 1) * 25}%` }}
              />
            </div>
          </div>

          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle>
                {step === 1 && "Select Tests"}
                {step === 2 && "Choose Visit Type"}
                {step === 3 && "Schedule Appointment"}
                {step === 4 && "Provide Details"}
                {step === 5 && "Payment"}
              </CardTitle>
              <CardDescription>
                {step === 1 && "Choose the diagnostic tests you need"}
                {step === 2 && "Select between at-home or facility visit"}
                {step === 3 && "Pick a date and time for your appointment"}
                {step === 4 && "Enter your contact and address information"}
                {step === 5 && "Select payment method and complete booking"}
              </CardDescription>
            </CardHeader>

            <CardContent>
              {/* Step 1: Test Selection */}
              {step === 1 && (
                <motion.div variants={fadeIn} initial="hidden" animate="visible">
                  <div className="flex gap-4 mb-6">
                    <Button
                      variant={activeTestType === TEST_TYPES.LAB ? "default" : "outline"}
                      onClick={() => setActiveTestType(TEST_TYPES.LAB)}
                      className="flex items-center gap-2"
                    >
                      <TestTube size={16} />
                      Lab Tests
                    </Button>
                    <Button
                      variant={activeTestType === TEST_TYPES.RADIOLOGY ? "default" : "outline"}
                      onClick={() => setActiveTestType(TEST_TYPES.RADIOLOGY)}
                      className="flex items-center gap-2"
                    >
                      <ScanLine size={16} />
                      Radiology
                    </Button>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-6">
                    <Badge
                      variant="outline"
                      className={cn(
                        "cursor-pointer",
                        !activeCategory ? "bg-blue-100 border-blue-600 text-blue-700" : "",
                      )}
                      onClick={() => setActiveCategory(null)}
                    >
                      All Categories
                    </Badge>
                    {testCategories
                      .filter((cat) => tests.some((t) => t.categoryId === cat.id && t.type === activeTestType))
                      .map((category) => (
                        <Badge
                          key={category.id}
                          variant="outline"
                          className={cn(
                            "cursor-pointer",
                            activeCategory === category.id ? "bg-blue-100 border-blue-600 text-blue-700" : "",
                          )}
                          onClick={() => setActiveCategory(category.id)}
                        >
                          {category.name}
                        </Badge>
                      ))}
                  </div>

                  <div className="mb-4 relative">
                    <Input
                      type="text"
                      placeholder="Search for tests..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                    <div className="absolute left-3 top-3 text-gray-400">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                  </div>

                  {filteredTests.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">No tests found matching your criteria</div>
                  ) : (
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6"
                    >
                      {filteredTests.map((test) => (
                        <motion.div
                          key={test.id}
                          variants={slideUp}
                          whileHover={{ y: -5 }}
                          className={`p-4 border rounded-lg cursor-pointer transition-all ${
                            selectedTests.some((t) => t.id === test.id)
                              ? "border-blue-500 bg-blue-50 ring-2 ring-blue-200"
                              : "border-gray-200 hover:border-blue-300"
                          }`}
                          onClick={() => handleTestSelect(test)}
                        >
                          <div className="flex items-start gap-3">
                            {test.type === TEST_TYPES.LAB ? (
                              <TestTube className="h-5 w-5 text-blue-600 mt-0.5" />
                            ) : (
                              <ScanLine className="h-5 w-5 text-purple-600 mt-0.5" />
                            )}
                            <div>
                              <h3 className="font-medium">{test.name}</h3>
                              <p className="text-sm text-gray-600 mt-1">{test.description}</p>
                              <div className="mt-3 flex justify-between items-center">
                                <div className="flex items-center text-xs text-gray-500">
                                  <Clock className="h-3 w-3 mr-1" />
                                  <span>{test.duration}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-green-600">${test.price}</span>
                                  {selectedTests.some((t) => t.id === test.id) ? (
                                    <Check className="h-4 w-4 text-green-600" />
                                  ) : (
                                    <div className="w-4 h-4 border rounded border-gray-300" />
                                  )}
                                </div>
                              </div>
                              {test.requiresFacility && (
                                <div className="mt-2 text-xs text-purple-600 flex items-center">
                                  <Building2 className="h-3 w-3 mr-1" />
                                  Requires facility visit
                                </div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </motion.div>
                  )}

                  {selectedTests.length > 0 && (
                    <div className="mt-6 bg-blue-50 p-4 rounded-lg">
                      <div className="flex justify-between items-center">
                        <div>
                          <span className="font-medium">Selected Tests:</span> {selectedTests.length}
                        </div>
                        <div className="font-semibold text-blue-700">
                          Subtotal: ${selectedTests.reduce((sum, test) => sum + test.price, 0).toFixed(2)}
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Step 2: Visit Type */}
              {step === 2 && (
                <motion.div variants={fadeIn} initial="hidden" animate="visible" className="space-y-6">
                  <RadioGroup value={visitType} onValueChange={setVisitType} className="grid grid-cols-2 gap-4">
                    <div>
                      <RadioGroupItem value={VISIT_TYPES.HOME} id={VISIT_TYPES.HOME} className="peer sr-only" />
                      <Label
                        htmlFor={VISIT_TYPES.HOME}
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <Home className="mb-2 h-6 w-6" />
                        <span className="font-medium">At-Home Visit</span>
                        <p className="text-sm text-muted-foreground mt-1 text-center">
                          Technician comes to your location
                        </p>
                      </Label>
                    </div>
                    <div>
                      <RadioGroupItem value={VISIT_TYPES.FACILITY} id={VISIT_TYPES.FACILITY} className="peer sr-only" />
                      <Label
                        htmlFor={VISIT_TYPES.FACILITY}
                        className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                      >
                        <Building2 className="mb-2 h-6 w-6" />
                        <span className="font-medium">Facility Visit</span>
                        <p className="text-sm text-muted-foreground mt-1 text-center">Visit our diagnostic center</p>
                      </Label>
                    </div>
                  </RadioGroup>

                  {selectedTests.some((t) => t.requiresFacility) && visitType === VISIT_TYPES.HOME && (
                    <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                      <div className="flex items-start">
                        <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 mt-0.5" />
                        <div>
                          <p className="font-medium text-yellow-800">Some tests require facility visit</p>
                          <p className="text-sm text-yellow-700 mt-1">
                            The following tests cannot be performed at home:{" "}
                            {selectedTests
                              .filter((t) => t.requiresFacility)
                              .map((t) => t.name)
                              .join(", ")}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}

                  {visitType === VISIT_TYPES.FACILITY && availableLocations.length > 0 && (
                    <div>
                      <Label className="mb-2 block">Select Facility</Label>
                      <div className="grid grid-cols-1 gap-3">
                        {availableLocations.map((location) => (
                          <div
                            key={location.id}
                            className={`p-4 border rounded-lg cursor-pointer ${
                              watch("location") === location.id.toString()
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-blue-300"
                            }`}
                            onClick={() => setValue("location", location.id.toString())}
                          >
                            <div className="flex items-start gap-3">
                              <Building2 className="h-5 w-5 text-blue-600 mt-0.5" />
                              <div>
                                <h3 className="font-medium">{location.name}</h3>
                                <p className="text-sm text-gray-600 mt-1">{location.address}</p>
                                {location.equipment && (
                                  <div className="mt-2 flex flex-wrap gap-1">
                                    {location.equipment.map((equip) => (
                                      <Badge key={equip} variant="secondary" className="text-xs">
                                        {equip}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* Step 3: Schedule */}
              {step === 3 && (
                <motion.div variants={fadeIn} initial="hidden" animate="visible" className="space-y-6">
                  <div>
                    <Label htmlFor="date">Select Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label>Select Time Slot</Label>
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {timeSlots.map((slot) => (
                        <motion.div
                          key={slot}
                          whileHover={{ scale: 1.02 }}
                          onClick={() => setTimeSlot(slot)}
                          className={`p-2 border rounded-md text-center cursor-pointer ${
                            timeSlot === slot
                              ? "bg-blue-600 text-white border-blue-600"
                              : "border-gray-200 hover:border-blue-300"
                          }`}
                        >
                          {slot}
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <div className="flex items-start">
                      <Info className="h-5 w-5 text-blue-600 mr-2 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-800">
                          {visitType === VISIT_TYPES.HOME ? "At-Home Visit Information" : "Facility Visit Information"}
                        </p>
                        <p className="text-sm text-blue-700 mt-1">
                          {visitType === VISIT_TYPES.HOME
                            ? "Our technician will arrive within your selected time window. Please ensure someone is available to let them in."
                            : "Please arrive 15 minutes before your appointment time. Bring your ID and any insurance information."}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Step 4: Details */}
              {step === 4 && (
                <motion.div variants={fadeIn} initial="hidden" animate="visible" className="space-y-4">
                  {visitType === VISIT_TYPES.HOME && (
                    <>
                      <h3 className="font-medium">Home Visit Address</h3>
                      <div className="space-y-3">
                        <div>
                          <Label htmlFor="street">Street Address</Label>
                          <Input
                            id="street"
                            placeholder="123 Main St, Apt 4B"
                            value={address.street}
                            onChange={(e) => setAddress({ ...address, street: e.target.value })}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="city">City</Label>
                            <Input
                              id="city"
                              placeholder="City"
                              value={address.city}
                              onChange={(e) => setAddress({ ...address, city: e.target.value })}
                            />
                          </div>
                          <div>
                            <Label htmlFor="state">State</Label>
                            <Input
                              id="state"
                              placeholder="State"
                              value={address.state}
                              onChange={(e) => setAddress({ ...address, state: e.target.value })}
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="zipCode">Zip Code</Label>
                          <Input
                            id="zipCode"
                            placeholder="Zip Code"
                            value={address.zipCode}
                            onChange={(e) => setAddress({ ...address, zipCode: e.target.value })}
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" placeholder="+1 (555) 123-4567" {...register("phone", { required: true })} />
                    {errors.phone && <p className="text-sm text-red-500 mt-1">Phone number is required</p>}
                  </div>

                  <div>
                    <Label htmlFor="notes">Special Instructions (Optional)</Label>
                    <Input id="notes" placeholder="Any special requirements or notes" {...register("notes")} />
                  </div>
                </motion.div>
              )}

              {/* Step 5: Payment */}
              {step === 5 && (
                <motion.div variants={fadeIn} initial="hidden" animate="visible" className="space-y-6">
                  <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-800 mb-4">Order Summary</h3>

                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Tests ({selectedTests.length})</span>
                        <span>${selectedTests.reduce((sum, test) => sum + test.price, 0).toFixed(2)}</span>
                      </div>

                      {visitType === VISIT_TYPES.HOME && (
                        <div className="flex justify-between">
                          <span>Home Collection Fee</span>
                          <span>$15.00</span>
                        </div>
                      )}

                      {selectedTests.some((t) => t.requiresFacility) && (
                        <div className="flex justify-between">
                          <span>Facility Usage Fee</span>
                          <span>$25.00</span>
                        </div>
                      )}

                      {selectedTests.length > 3 && (
                        <div className="flex justify-between text-green-600">
                          <span>Multi-Test Discount</span>
                          <span>-$10.00</span>
                        </div>
                      )}

                      <div className="border-t border-gray-200 pt-3 mt-3 flex justify-between font-semibold">
                        <span>Total</span>
                        <span>${calculateTotal().toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <Label className="mb-3 block">Payment Method</Label>
                    <div className="grid grid-cols-3 gap-3">
                      <PaymentOption
                        icon={<CreditCard className="h-6 w-6" />}
                        name="Card"
                        selected={paymentMethod === PAYMENT_METHODS.CARD}
                        onClick={() => setPaymentMethod(PAYMENT_METHODS.CARD)}
                      />
                      <PaymentOption
                        icon={<Smartphone className="h-6 w-6" />}
                        name="Mobile"
                        selected={paymentMethod === PAYMENT_METHODS.MOBILE}
                        onClick={() => setPaymentMethod(PAYMENT_METHODS.MOBILE)}
                      />
                      <PaymentOption
                        icon={<Wallet className="h-6 w-6" />}
                        name="Insurance"
                        selected={paymentMethod === PAYMENT_METHODS.INSURANCE}
                        onClick={() => setPaymentMethod(PAYMENT_METHODS.INSURANCE)}
                      />
                    </div>
                  </div>

                  {paymentMethod === PAYMENT_METHODS.CARD && (
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor="cardNumber">Card Number</Label>
                        <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="expiry">Expiry Date</Label>
                          <Input id="expiry" placeholder="MM/YY" />
                        </div>
                        <div>
                          <Label htmlFor="cvv">CVV</Label>
                          <Input id="cvv" placeholder="123" />
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === PAYMENT_METHODS.MOBILE && (
                    <div className="space-y-4">
                      <div className="text-center">
                        <h4 className="font-medium mb-4">Scan QR Code to Pay</h4>
                        <div className="flex justify-center mb-4">
                          <div className="bg-white p-4 rounded-lg border-2 border-gray-200 shadow-sm">
                            {/* QR Code Placeholder */}
                            <div className="w-48 h-48 bg-gray-100 border-2 border-dashed border-gray-300 flex items-center justify-center relative">
                              <div className="absolute inset-2 grid grid-cols-8 gap-1">
                                {Array.from({ length: 64 }).map((_, i) => (
                                  <div
                                    key={i}
                                    className={`aspect-square ${Math.random() > 0.5 ? "bg-black" : "bg-white"}`}
                                  />
                                ))}
                              </div>
                              <div className="absolute top-2 left-2 w-8 h-8 border-2 border-black">
                                <div className="w-4 h-4 bg-black m-1"></div>
                              </div>
                              <div className="absolute top-2 right-2 w-8 h-8 border-2 border-black">
                                <div className="w-4 h-4 bg-black m-1"></div>
                              </div>
                              <div className="absolute bottom-2 left-2 w-8 h-8 border-2 border-black">
                                <div className="w-4 h-4 bg-black m-1"></div>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                          <div className="flex items-center justify-center mb-2">
                            <Smartphone className="h-5 w-5 text-blue-600 mr-2" />
                            <span className="font-medium text-blue-800">Mobile Payment Instructions</span>
                          </div>
                          <div className="text-sm text-blue-700 space-y-1">
                            <p>1. Open your mobile payment app (PayPal, Venmo, etc.)</p>
                            <p>2. Scan the QR code above</p>
                            <p>3. Confirm payment of ${calculateTotal().toFixed(2)}</p>
                            <p>4. Return here to complete booking</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {paymentMethod === PAYMENT_METHODS.INSURANCE && (
                    <div className="space-y-4">
                      <h4 className="font-medium">Insurance Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                          <Input
                            id="insuranceProvider"
                            placeholder="e.g., Blue Cross Blue Shield"
                            {...register("insuranceProvider", {
                              required: paymentMethod === PAYMENT_METHODS.INSURANCE,
                            })}
                          />
                          {errors.insuranceProvider && (
                            <p className="text-sm text-red-500 mt-1">Insurance provider is required</p>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="policyNumber">Policy Number</Label>
                          <Input
                            id="policyNumber"
                            placeholder="Policy/Plan Number"
                            {...register("policyNumber", { required: paymentMethod === PAYMENT_METHODS.INSURANCE })}
                          />
                          {errors.policyNumber && (
                            <p className="text-sm text-red-500 mt-1">Policy number is required</p>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="memberId">Member ID</Label>
                          <Input
                            id="memberId"
                            placeholder="Member/Subscriber ID"
                            {...register("memberId", { required: paymentMethod === PAYMENT_METHODS.INSURANCE })}
                          />
                          {errors.memberId && <p className="text-sm text-red-500 mt-1">Member ID is required</p>}
                        </div>
                        <div>
                          <Label htmlFor="groupNumber">Group Number (Optional)</Label>
                          <Input id="groupNumber" placeholder="Group Number" {...register("groupNumber")} />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="subscriberName">Subscriber Name</Label>
                          <Input
                            id="subscriberName"
                            placeholder="Primary insured person's name"
                            {...register("subscriberName", { required: paymentMethod === PAYMENT_METHODS.INSURANCE })}
                          />
                          {errors.subscriberName && (
                            <p className="text-sm text-red-500 mt-1">Subscriber name is required</p>
                          )}
                        </div>
                        <div>
                          <Label htmlFor="subscriberDob">Subscriber Date of Birth</Label>
                          <Input
                            id="subscriberDob"
                            type="date"
                            {...register("subscriberDob", { required: paymentMethod === PAYMENT_METHODS.INSURANCE })}
                          />
                          {errors.subscriberDob && (
                            <p className="text-sm text-red-500 mt-1">Subscriber date of birth is required</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="relationshipToSubscriber">Relationship to Subscriber</Label>
                        <select
                          id="relationshipToSubscriber"
                          className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                          {...register("relationshipToSubscriber", {
                            required: paymentMethod === PAYMENT_METHODS.INSURANCE,
                          })}
                        >
                          <option value="">Select relationship</option>
                          <option value="self">Self</option>
                          <option value="spouse">Spouse</option>
                          <option value="child">Child</option>
                          <option value="parent">Parent</option>
                          <option value="other">Other</option>
                        </select>
                        {errors.relationshipToSubscriber && (
                          <p className="text-sm text-red-500 mt-1">Relationship to subscriber is required</p>
                        )}
                      </div>

                      <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                        <div className="flex items-start">
                          <Info className="h-5 w-5 text-yellow-600 mr-2 mt-0.5" />
                          <div>
                            <p className="font-medium text-yellow-800">Important Insurance Information</p>
                            <div className="text-sm text-yellow-700 mt-1 space-y-1">
                              <p>• Please bring your physical insurance card to your appointment</p>
                              <p>• You may be responsible for co-pays, deductibles, or non-covered services</p>
                              <p>• We will verify your insurance benefits before your appointment</p>
                              <p>
                                • If insurance doesn't cover the full amount, you'll be notified of any remaining
                                balance
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center">
                    <input
                      id="terms"
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      {...register("terms", { required: true })}
                    />
                    <label htmlFor="terms" className="ml-2 block text-sm text-gray-700">
                      I agree to the terms and conditions
                    </label>
                  </div>
                  {errors.terms && <p className="text-sm text-red-500">You must accept the terms and conditions</p>}
                </motion.div>
              )}
            </CardContent>

            <CardFooter className="flex justify-between">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}

              <div className="ml-auto">
                {step < 5 ? (
                  <Button
                    onClick={handleNextStep}
                    className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  >
                    Continue
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      setIsLoading(true)
                      setTimeout(() => {
                        setBookingSuccess(true)
                        setIsLoading(false)
                      }, 1500)
                    }}
                    className="bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700"
                  >
                    Complete Booking
                  </Button>
                )}
              </div>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
    </Layout>
  )
  
}


export default DiagnosticTestBooking;
