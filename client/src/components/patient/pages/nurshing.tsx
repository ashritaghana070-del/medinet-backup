
import type React from "react"

import { useState, useCallback } from "react"
import { Button } from "../../../ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../ui/card"
import { Input } from "../../../ui/input"
import { Label } from "../../../ui/label"
import { Textarea } from "../../../ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../ui/select"
import { Checkbox } from "../../../ui/checkbox"
import { RadioGroup, RadioGroupItem } from "../../../ui/radio-group"
import { Progress } from "../../../ui/progress"
import { Badge } from "../../../ui/badge"
import { Separator } from "../../../ui/separator"
import { Layout } from "./Layout" 

import {
  Heart,
  Stethoscope,
  Phone,
  Mail,
  CheckCircle,
  Activity,
  Shield,
  Clock,
  Calendar,
  User,
  Brain,
  Plus,
  Users,
  ArrowRight,
  CreditCard,
  DollarSign,
  Home,
  Banknote,
  Wallet,
  Receipt,
  Lock,
  AlertCircle,
  Award,
  RefreshCw,
} from "lucide-react"

// Types
interface PersonalInfo {
  patientName: string
  age: string
  gender: string
  phone: string
  email: string
  address: string
  emergencyContact: string
  emergencyPhone: string
}

interface Schedule {
  frequency: string
  duration: string
  preferredTime: string
  startDate: string
  nurseGender: string
}

interface PaymentInfo {
  method: "insurance" | "credit-card" | "bank-transfer" | "payment-plan" | ""
  insuranceProvider?: string
  policyNumber?: string
  cardNumber?: string
  expiryDate?: string
  cvv?: string
  billingAddress?: string
  agreedToTerms: boolean
}

interface BookingFormData {
  personalInfo: PersonalInfo
  healthConditions: string[]
  careServices: string[]
  careLevel: string
  schedule: Schedule
  paymentInfo: PaymentInfo
  additionalInfo: string
}

interface ValidationErrors {
  [key: string]: string
}



// Custom Hook for Form Management
const useBookingForm = () => {
  const initialFormData: BookingFormData = {
    personalInfo: {
      patientName: "",
      age: "",
      gender: "",
      phone: "",
      email: "",
      address: "",
      emergencyContact: "",
      emergencyPhone: "",
    },
    healthConditions: [],
    careServices: [],
    careLevel: "",
    schedule: {
      frequency: "",
      duration: "",
      preferredTime: "",
      startDate: "",
      nurseGender: "",
    },
    paymentInfo: {
      method: "",
      agreedToTerms: false,
    },
    additionalInfo: "",
  }

  const [formData, setFormData] = useState<BookingFormData>(initialFormData)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const validateStep = useCallback(
    (step: number): boolean => {
      const newErrors: ValidationErrors = {}

      switch (step) {
        case 1: // Personal Info
          if (!formData.personalInfo.patientName.trim()) {
            newErrors.patientName = "Patient name is required"
          }
          if (!formData.personalInfo.age.trim()) {
            newErrors.age = "Age is required"
          }
          if (!formData.personalInfo.phone.trim()) {
            newErrors.phone = "Phone number is required"
          }
          if (!formData.personalInfo.address.trim()) {
            newErrors.address = "Address is required"
          }
          if (!formData.personalInfo.emergencyContact.trim()) {
            newErrors.emergencyContact = "Emergency contact is required"
          }
          if (!formData.personalInfo.emergencyPhone.trim()) {
            newErrors.emergencyPhone = "Emergency phone is required"
          }
          break

        case 2: // Health Conditions
          if (formData.healthConditions.length === 0) {
            newErrors.healthConditions = "Please select at least one health condition"
          }
          break

        case 3: // Care Services
          if (formData.careServices.length === 0) {
            newErrors.careServices = "Please select at least one care service"
          }
          break

        case 4: // Care Level
          if (!formData.careLevel) {
            newErrors.careLevel = "Please select a care level"
          }
          break

        case 5: // Schedule
          if (!formData.schedule.frequency) {
            newErrors.frequency = "Care frequency is required"
          }
          if (!formData.schedule.duration) {
            newErrors.duration = "Session duration is required"
          }
          if (!formData.schedule.preferredTime) {
            newErrors.preferredTime = "Preferred time is required"
          }
          if (!formData.schedule.startDate) {
            newErrors.startDate = "Start date is required"
          }
          break

        case 6: // Payment
          if (!formData.paymentInfo.method) {
            newErrors.paymentMethod = "Payment method is required"
          }
          if (!formData.paymentInfo.agreedToTerms) {
            newErrors.terms = "You must agree to the terms and conditions"
          }
          if (formData.paymentInfo.method === "insurance" && !formData.paymentInfo.insuranceProvider) {
            newErrors.insuranceProvider = "Insurance provider is required"
          }
          if (formData.paymentInfo.method === "credit-card" && !formData.paymentInfo.cardNumber) {
            newErrors.cardNumber = "Card number is required"
          }
          break
      }

      setErrors(newErrors)
      return Object.keys(newErrors).length === 0
    },
    [formData],
  )

  const updateFormData = useCallback((updates: Partial<BookingFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
    // Clear related errors when data is updated
    setErrors((prev) => {
      const newErrors = { ...prev }
      Object.keys(updates).forEach((key) => {
        delete newErrors[key]
      })
      return newErrors
    })
  }, [])

  const submitForm = useCallback(async (): Promise<boolean> => {
    setIsSubmitting(true)
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000))
      console.log("Home nursing booking submitted:", formData)
      return true
    } catch (error) {
      console.error("Submission error:", error)
      return false
    } finally {
      setIsSubmitting(false)
    }
  }, [formData])

  const resetForm = useCallback(() => {
    setFormData(initialFormData)
    setErrors({})
    setIsSubmitting(false)
  }, [])

  return {
    formData,
    errors,
    isSubmitting,
    validateStep,
    updateFormData,
    submitForm,
    resetForm,
  }
}

// Main Component
export default function HomeNursingBooking() {
  const [currentStep, setCurrentStep] = useState(0)
  const { formData, errors, isSubmitting, validateStep, updateFormData, submitForm, resetForm } = useBookingForm()
  const totalSteps = 6
  const progress = currentStep > 0 ? (currentStep / totalSteps) * 100 : 0

  // Data Arrays
  const healthConditions = [
    {
      category: "Chronic Diseases",
      icon: Activity,
      conditions: [
        {
          id: "diabetes",
          label: "Diabetes Management",
          description: "Blood sugar monitoring, insulin administration, diet guidance",
        },
        {
          id: "hypertension",
          label: "High Blood Pressure",
          description: "BP monitoring, medication management, lifestyle support",
        },
        {
          id: "heart-disease",
          label: "Heart Disease",
          description: "Cardiac monitoring, medication support, activity guidance",
        },
        {
          id: "kidney-disease",
          label: "Kidney Disease",
          description: "Dialysis support, fluid monitoring, medication management",
        },
        {
          id: "copd",
          label: "COPD/Respiratory Issues",
          description: "Breathing support, oxygen therapy, medication administration",
        },
      ],
    },
    {
      category: "Cancer Care",
      icon: Heart,
      conditions: [
        {
          id: "chemotherapy",
          label: "Chemotherapy Support",
          description: "Side effect management, IV care, comfort measures",
        },
        {
          id: "radiation",
          label: "Radiation Therapy Care",
          description: "Skin care, symptom management, emotional support",
        },
        { id: "palliative", label: "Palliative Care", description: "Pain management, comfort care, family support" },
        {
          id: "oncology",
          label: "General Cancer Care",
          description: "Comprehensive cancer patient support and monitoring",
        },
      ],
    },
    {
      category: "Neurological Conditions",
      icon: Brain,
      conditions: [
        {
          id: "stroke",
          label: "Stroke Recovery",
          description: "Rehabilitation support, mobility assistance, speech therapy aid",
        },
        {
          id: "paralysis",
          label: "Paralysis Care",
          description: "Mobility support, pressure sore prevention, daily care assistance",
        },
        {
          id: "alzheimers",
          label: "Alzheimer's/Dementia",
          description: "Memory care, safety supervision, behavioral support",
        },
        {
          id: "parkinsons",
          label: "Parkinson's Disease",
          description: "Movement assistance, medication timing, fall prevention",
        },
        {
          id: "spinal-injury",
          label: "Spinal Cord Injury",
          description: "Specialized mobility care, catheter care, rehabilitation support",
        },
      ],
    },
    {
      category: "Post-Surgery & Recovery",
      icon: Stethoscope,
      conditions: [
        {
          id: "post-surgery",
          label: "Post-Surgical Care",
          description: "Wound care, pain management, recovery monitoring",
        },
        {
          id: "orthopedic",
          label: "Orthopedic Recovery",
          description: "Joint replacement care, mobility assistance, physical therapy support",
        },
        {
          id: "cardiac-surgery",
          label: "Cardiac Surgery Recovery",
          description: "Heart surgery aftercare, monitoring, medication management",
        },
        {
          id: "transplant",
          label: "Organ Transplant Care",
          description: "Post-transplant monitoring, medication compliance, infection prevention",
        },
      ],
    },
  ]

  const careServices = [
    {
      category: "Medical Care",
      icon: Stethoscope,
      services: [
        {
          id: "medication-mgmt",
          label: "Medication Management",
          description: "Organizing, administering, and monitoring medications",
        },
        {
          id: "injections",
          label: "Injections & IV Care",
          description: "Insulin, vaccines, IV medications, and infusion therapy",
        },
        {
          id: "wound-care",
          label: "Wound Care & Dressing",
          description: "Cleaning, dressing, and monitoring wound healing",
        },
        {
          id: "vital-signs",
          label: "Vital Signs Monitoring",
          description: "Blood pressure, temperature, pulse, oxygen levels",
        },
        {
          id: "catheter-care",
          label: "Catheter & Tube Care",
          description: "Urinary catheters, feeding tubes, tracheostomy care",
        },
        { id: "pain-management", label: "Pain Management", description: "Pain assessment and comfort measures" },
      ],
    },
    {
      category: "Personal Care",
      icon: User,
      services: [
        { id: "bathing", label: "Bathing & Hygiene", description: "Personal hygiene assistance and skin care" },
        {
          id: "feeding",
          label: "Feeding Assistance",
          description: "Meal preparation, feeding help, nutrition monitoring",
        },
        {
          id: "mobility",
          label: "Mobility & Transfer Help",
          description: "Walking assistance, wheelchair transfers, positioning",
        },
        {
          id: "toileting",
          label: "Toileting Assistance",
          description: "Bathroom help, incontinence care, dignity preservation",
        },
        { id: "grooming", label: "Grooming & Dressing", description: "Hair care, nail care, clothing assistance" },
      ],
    },
    {
      category: "Specialized Support",
      icon: Brain,
      services: [
        {
          id: "emotional-support",
          label: "Emotional & Psychological Support",
          description: "Companionship, mental health support, counseling",
        },
        {
          id: "family-education",
          label: "Family Education",
          description: "Teaching family members about care techniques",
        },
        {
          id: "therapy-support",
          label: "Therapy Support",
          description: "Assisting with physical, occupational, or speech therapy",
        },
        {
          id: "emergency-response",
          label: "Emergency Response",
          description: "24/7 emergency support and rapid response",
        },
        {
          id: "health-monitoring",
          label: "Health Status Monitoring",
          description: "Regular health assessments and reporting",
        },
      ],
    },
  ]

  const careLevels = [
    {
      id: "basic",
      label: "Basic Care",
      description: "Essential daily care and basic medical support",
      duration: "2-4 hours/day",
      price: "Starting from $25/hour",
      monthlyEstimate: "$1,500 - $3,000",
    },
    {
      id: "intermediate",
      label: "Intermediate Care",
      description: "Comprehensive care with specialized medical needs",
      duration: "4-8 hours/day",
      price: "Starting from $30/hour",
      monthlyEstimate: "$3,600 - $7,200",
    },
    {
      id: "intensive",
      label: "Intensive Care",
      description: "24/7 care for complex medical conditions",
      duration: "8-24 hours/day",
      price: "Starting from $35/hour",
      monthlyEstimate: "$8,400 - $25,200",
    },
    {
      id: "respite",
      label: "Respite Care",
      description: "Temporary care to give family caregivers a break",
      duration: "Flexible timing",
      price: "Starting from $28/hour",
      monthlyEstimate: "Variable based on usage",
    },
  ]

  const paymentMethods = [
    {
      id: "insurance",
      label: "Health Insurance",
      description: "Medicare, Medicaid, or Private Insurance",
      icon: Shield,
      details: "Most insurance plans cover home nursing services",
    },
    {
      id: "credit-card",
      label: "Credit/Debit Card",
      description: "Visa, MasterCard, American Express",
      icon: CreditCard,
      details: "Secure payment processing with automatic billing",
    },
    {
      id: "bank-transfer",
      label: "Bank Transfer",
      description: "Direct bank account transfer",
      icon: Banknote,
      details: "ACH transfers with lower processing fees",
    },
    {
      id: "payment-plan",
      label: "Payment Plan",
      description: "Flexible monthly payment options",
      icon: Wallet,
      details: "0% interest payment plans available",
    },
  ]

  // Event Handlers
  const handleConditionChange = (conditionId: string, checked: boolean) => {
    const updatedConditions = checked
      ? [...formData.healthConditions, conditionId]
      : formData.healthConditions.filter((id) => id !== conditionId)
    updateFormData({ healthConditions: updatedConditions })
  }

  const handleServiceChange = (serviceId: string, checked: boolean) => {
    const updatedServices = checked
      ? [...formData.careServices, serviceId]
      : formData.careServices.filter((id) => id !== serviceId)
    updateFormData({ careServices: updatedServices })
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1)
      }
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const startBooking = () => {
    setCurrentStep(1)
  }

  const handleSubmit = async () => {
    if (validateStep(6)) {
      const success = await submitForm()
      if (success) {
        setCurrentStep(7)
      }
    }
  }

  const goToHome = () => {
    setCurrentStep(0)
    resetForm()
  }

  const startNewBooking = () => {
    resetForm()
    setCurrentStep(1)
  }

  const getSelectedCareLevel = () => {
    return careLevels.find((level) => level.id === formData.careLevel)
  }

  return (
     <Layout>
      <div className="min-h-screen bg-[#28623A] relative overflow-hidden mt-6">
        {/* Decorative Elements */}
        <div className="absolute top-20 right-20 opacity-20">
          <Plus className="h-32 w-32 text-white transform rotate-12" />
        </div>
        <div className="absolute bottom-20 left-20 opacity-20">
          <Plus className="h-24 w-24 text-white transform -rotate-12" />
        </div>
        <div className="absolute top-1/2 right-10 opacity-10">
          <Plus className="h-16 w-16 text-white" />
        </div>

        {/* Content wrapper */}
        <div className="relative z-10">
          

          <main className="container mx-auto px-6 py-12">
            {/* Landing Page */}
            {currentStep === 0 && (
              <div className="space-y-16">
                {/* Hero Section */}
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                    <div className="space-y-4">
                      <h2 className="text-6xl md:text-7xl font-bold text-white leading-tight">
                        CareNurse
                        <Plus className="inline-block h-12 w-12 text-cyan-300 ml-4" />
                      </h2>
                      <p className="text-2xl text-white/90 font-medium">Professional Home Healthcare</p>
                      <p className="text-lg text-white/80 max-w-lg">
                        Expert nursing care delivered to your home. Our licensed professionals provide personalized care
                        for chronic conditions, post-surgery recovery, and comprehensive health support.
                      </p>
                    </div>
                    <Button
                      onClick={startBooking}
                      className="bg-white text-green-600 hover:bg-gray-50 px-8 py-4 rounded-2xl text-lg font-semibold flex items-center space-x-2 shadow-xl hover:shadow-2xl transition-all duration-300"
                    >
                      <span>Start Your Care Journey</span>
                      <ArrowRight className="h-5 w-5" />
                    </Button>
                  </div>
                  <div className="relative">
                    <Card className="bg-white/95 backdrop-blur-sm rounded-3xl overflow-hidden shadow-2xl">
                      <CardContent className="p-0">
                        <img
                          src="/placeholder.svg?height=400&width=600"
                          alt="Professional Nurse"
                          className="w-full h-96 object-cover"
                        />
                        <div className="p-6">
                          <h3 className="text-xl font-bold text-gray-800 mb-2">Professional Care Team</h3>
                          <p className="text-gray-600">Licensed RNs & LPNs ready to provide exceptional home care</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Statistics Cards */}
                <div className="grid md:grid-cols-4 gap-6">
                  <Card className="bg-white/20 backdrop-blur-sm rounded-2xl border-0 text-center p-6 hover:bg-white/30 transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="text-4xl font-bold text-white mb-2">5,247</div>
                      <div className="text-white/80">Patients Served</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/20 backdrop-blur-sm rounded-2xl border-0 text-center p-6 hover:bg-white/30 transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="text-4xl font-bold text-white mb-2">98.5%</div>
                      <div className="text-white/80">Satisfaction Rate</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/20 backdrop-blur-sm rounded-2xl border-0 text-center p-6 hover:bg-white/30 transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="text-4xl font-bold text-white mb-2">24/7</div>
                      <div className="text-white/80">Emergency Support</div>
                    </CardContent>
                  </Card>
                  <Card className="bg-white/20 backdrop-blur-sm rounded-2xl border-0 text-center p-6 hover:bg-white/30 transition-all duration-300">
                    <CardContent className="p-0">
                      <div className="text-4xl font-bold text-white mb-2">150+</div>
                      <div className="text-white/80">Licensed Nurses</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Call to Action */}
                <div className="text-center space-y-6">
                  <h3 className="text-4xl font-bold text-white">Ready to Experience Premium Care?</h3>
                  <p className="text-white/80 text-xl max-w-3xl mx-auto">
                    Join thousands of families who trust us with their healthcare needs. Start your personalized care
                    journey today.
                  </p>
                  <Button
                    onClick={startBooking}
                    className="bg-white text-green-600 hover:bg-gray-50 px-12 py-4 rounded-2xl text-xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                  >
                    Book Your Premium Care Now
                  </Button>
                </div>
              </div>
            )}

            {/* Progress Section for Steps 1-6 */}
            {currentStep > 0 && currentStep <= 6 && (
              <div className="max-w-4xl mx-auto mb-12">
                <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
                  <div className="flex justify-between text-sm text-white/90 mb-3">
                    <span className="font-medium">
                      Step {currentStep} of {totalSteps}
                    </span>
                    <span className="font-medium">{Math.round(progress)}% Complete</span>
                  </div>
                  <Progress value={progress} className="h-3 bg-white/20" />
                  <div className="flex justify-between text-xs text-white/70 mt-3">
                    <span>Patient Info</span>
                    <span>Health Conditions</span>
                    <span>Care Services</span>
                    <span>Care Level</span>
                    <span>Schedule</span>
                    <span>Payment</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step Content */}
            <div className="max-w-5xl mx-auto">
              {/* Step 1: Patient Information */}
              {currentStep === 1 && (
                <Card className="border-0 shadow-2xl bg-white rounded-3xl overflow-hidden">
                  <CardHeader className="text-center bg-gradient-to-r from-green-50 to-cyan-50 py-8">
                    <div className="flex items-center justify-center mb-4">
                      <div className="bg-green-600 p-3 rounded-2xl mr-4">
                        <User className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Patient Information</CardTitle>
                        <CardDescription className="text-gray-600 text-lg mt-2">
                          Please provide the patient's details for personalized care planning.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-8 p-10">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-3">
                        <Label htmlFor="patientName" className="text-base font-semibold text-gray-700">
                          Patient Name *
                        </Label>
                        <Input
                          id="patientName"
                          value={formData.personalInfo.patientName}
                          onChange={(e) =>
                            updateFormData({
                              personalInfo: { ...formData.personalInfo, patientName: e.target.value },
                            })
                          }
                          placeholder="Full name of patient"
                          className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                        />
                        {errors.patientName && <p className="text-red-600 text-sm">{errors.patientName}</p>}
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="age" className="text-base font-semibold text-gray-700">
                          Age *
                        </Label>
                        <Input
                          id="age"
                          type="number"
                          value={formData.personalInfo.age}
                          onChange={(e) =>
                            updateFormData({
                              personalInfo: { ...formData.personalInfo, age: e.target.value },
                            })
                          }
                          placeholder="Patient's age"
                          className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                        />
                        {errors.age && <p className="text-red-600 text-sm">{errors.age}</p>}
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="gender" className="text-base font-semibold text-gray-700">
                          Gender
                        </Label>
                        <Select
                          value={formData.personalInfo.gender}
                          onValueChange={(value) =>
                            updateFormData({
                              personalInfo: { ...formData.personalInfo, gender: value },
                            })
                          }
                        >
                          <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label htmlFor="phone" className="text-base font-semibold text-gray-700">
                          Phone Number *
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.personalInfo.phone}
                          onChange={(e) =>
                            updateFormData({
                              personalInfo: { ...formData.personalInfo, phone: e.target.value },
                            })
                          }
                          placeholder="(555) 123-4567"
                          className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                        />
                        {errors.phone && <p className="text-red-600 text-sm">{errors.phone}</p>}
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="email" className="text-base font-semibold text-gray-700">
                          Email Address
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.personalInfo.email}
                          onChange={(e) =>
                            updateFormData({
                              personalInfo: { ...formData.personalInfo, email: e.target.value },
                            })
                          }
                          placeholder="patient@example.com"
                          className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                        />
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="address" className="text-base font-semibold text-gray-700">
                        Home Address *
                      </Label>
                      <Input
                        id="address"
                        value={formData.personalInfo.address}
                        onChange={(e) =>
                          updateFormData({
                            personalInfo: { ...formData.personalInfo, address: e.target.value },
                          })
                        }
                        placeholder="123 Main St, City, State 12345"
                        className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                      />
                      {errors.address && <p className="text-red-600 text-sm">{errors.address}</p>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-3">
                        <Label htmlFor="emergencyContact" className="text-base font-semibold text-gray-700">
                          Emergency Contact Name *
                        </Label>
                        <Input
                          id="emergencyContact"
                          value={formData.personalInfo.emergencyContact}
                          onChange={(e) =>
                            updateFormData({
                              personalInfo: { ...formData.personalInfo, emergencyContact: e.target.value },
                            })
                          }
                          placeholder="Emergency contact person"
                          className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                        />
                        {errors.emergencyContact && <p className="text-red-600 text-sm">{errors.emergencyContact}</p>}
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="emergencyPhone" className="text-base font-semibold text-gray-700">
                          Emergency Contact Phone *
                        </Label>
                        <Input
                          id="emergencyPhone"
                          type="tel"
                          value={formData.personalInfo.emergencyPhone}
                          onChange={(e) =>
                            updateFormData({
                              personalInfo: { ...formData.personalInfo, emergencyPhone: e.target.value },
                            })
                          }
                          placeholder="(555) 987-6543"
                          className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                        />
                        {errors.emergencyPhone && <p className="text-red-600 text-sm">{errors.emergencyPhone}</p>}
                      </div>
                    </div>
                    <div className="flex justify-between pt-6">
                      <Button
                        variant="outline"
                        onClick={() => setCurrentStep(0)}
                        className="px-12 py-3 rounded-xl text-lg font-semibold border-2 bg-transparent"
                      >
                        Back to Home
                      </Button>
                      <Button
                        onClick={nextStep}
                        className="bg-green-600 hover:bg-green-700 px-12 py-3 rounded-xl text-lg font-semibold"
                      >
                        Continue
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Health Conditions */}
              {currentStep === 2 && (
                <Card className="border-0 shadow-2xl bg-white rounded-3xl overflow-hidden">
                  <CardHeader className="text-center bg-gradient-to-r from-green-50 to-cyan-50 py-8">
                    <div className="flex items-center justify-center mb-4">
                      <div className="bg-green-600 p-3 rounded-2xl mr-4">
                        <Activity className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Health Conditions & Medical Needs</CardTitle>
                        <CardDescription className="text-gray-600 text-lg mt-2">
                          Select all health conditions that require nursing care and support.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-10 p-10">
                    {healthConditions.map((category) => (
                      <div key={category.category} className="space-y-6">
                        <div className="flex items-center space-x-3 mb-6">
                          <div className="bg-green-100 p-2 rounded-xl">
                            <category.icon className="h-6 w-6 text-green-600" />
                          </div>
                          <h3 className="text-xl font-bold text-gray-800">{category.category}</h3>
                        </div>
                        <div className="grid gap-4">
                          {category.conditions.map((condition) => (
                            <div
                              key={condition.id}
                              className="flex items-start space-x-4 p-6 rounded-2xl border-2 border-gray-200 hover:border-green-400 hover:bg-green-50/50 transition-all duration-200"
                            >
                              <Checkbox
                                id={condition.id}
                                checked={formData.healthConditions.includes(condition.id)}
                                onCheckedChange={(checked) => handleConditionChange(condition.id, checked as boolean)}
                                className="mt-1 h-5 w-5"
                              />
                              <div className="flex-1">
                                <Label
                                  htmlFor={condition.id}
                                  className="text-lg font-semibold text-gray-800 cursor-pointer"
                                >
                                  {condition.label}
                                </Label>
                                <p className="text-gray-600 mt-2">{condition.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    {errors.healthConditions && <p className="text-red-600 text-sm">{errors.healthConditions}</p>}
                    <div className="flex justify-between pt-8">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="px-12 py-3 rounded-xl text-lg font-semibold border-2 bg-transparent"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={nextStep}
                        className="bg-green-600 hover:bg-green-700 px-12 py-3 rounded-xl text-lg font-semibold"
                      >
                        Continue
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Care Services */}
              {currentStep === 3 && (
                <Card className="border-0 shadow-2xl bg-white rounded-3xl overflow-hidden">
                  <CardHeader className="text-center bg-gradient-to-r from-green-50 to-cyan-50 py-8">
                    <div className="flex items-center justify-center mb-4">
                      <div className="bg-green-600 p-3 rounded-2xl mr-4">
                        <Stethoscope className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Care Services Needed</CardTitle>
                        <CardDescription className="text-gray-600 text-lg mt-2">
                          Choose the specific nursing services and care assistance required.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-10 p-10">
                    {careServices.map((category) => (
                      <div key={category.category} className="space-y-6">
                        <div className="flex items-center space-x-3 mb-6">
                          <div className="bg-cyan-100 p-2 rounded-xl">
                            <category.icon className="h-6 w-6 text-cyan-600" />
                          </div>
                          <h3 className="text-xl font-bold text-gray-800">{category.category}</h3>
                        </div>
                        <div className="grid gap-4">
                          {category.services.map((service) => (
                            <div
                              key={service.id}
                              className="flex items-start space-x-4 p-6 rounded-2xl border-2 border-gray-200 hover:border-cyan-400 hover:bg-cyan-50/50 transition-all duration-200"
                            >
                              <Checkbox
                                id={service.id}
                                checked={formData.careServices.includes(service.id)}
                                onCheckedChange={(checked) => handleServiceChange(service.id, checked as boolean)}
                                className="mt-1 h-5 w-5"
                              />
                              <div className="flex-1">
                                <Label
                                  htmlFor={service.id}
                                  className="text-lg font-semibold text-gray-800 cursor-pointer"
                                >
                                  {service.label}
                                </Label>
                                <p className="text-gray-600 mt-2">{service.description}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                    {errors.careServices && <p className="text-red-600 text-sm">{errors.careServices}</p>}
                    <div className="flex justify-between pt-8">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="px-12 py-3 rounded-xl text-lg font-semibold border-2 bg-transparent"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={nextStep}
                        className="bg-green-600 hover:bg-green-700 px-12 py-3 rounded-xl text-lg font-semibold"
                      >
                        Continue
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 4: Care Level */}
              {currentStep === 4 && (
                <Card className="border-0 shadow-2xl bg-white rounded-3xl overflow-hidden">
                  <CardHeader className="text-center bg-gradient-to-r from-green-50 to-cyan-50 py-8">
                    <div className="flex items-center justify-center mb-4">
                      <div className="bg-green-600 p-3 rounded-2xl mr-4">
                        <Heart className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Care Level & Package</CardTitle>
                        <CardDescription className="text-gray-600 text-lg mt-2">
                          Select the level of care that best matches your needs and budget.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-8 p-10">
                    <RadioGroup
                      value={formData.careLevel}
                      onValueChange={(value) => updateFormData({ careLevel: value })}
                      className="space-y-6"
                    >
                      {careLevels.map((level) => (
                        <div
                          key={level.id}
                          className="flex items-start space-x-6 p-8 rounded-2xl border-2 border-gray-200 hover:border-green-400 hover:bg-green-50/30 transition-all duration-200"
                        >
                          <RadioGroupItem value={level.id} id={level.id} className="mt-3 h-5 w-5" />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-3">
                              <Label htmlFor={level.id} className="text-xl font-bold text-gray-800 cursor-pointer">
                                {level.label}
                              </Label>
                              <div className="text-right">
                                <Badge
                                  variant="secondary"
                                  className="bg-green-100 text-green-800 px-4 py-2 text-sm mb-2"
                                >
                                  {level.price}
                                </Badge>
                                <div className="text-sm text-gray-600">{level.monthlyEstimate}</div>
                              </div>
                            </div>
                            <p className="text-gray-600 mb-3 text-lg">{level.description}</p>
                            <div className="flex items-center space-x-2 text-gray-500">
                              <Clock className="h-5 w-5" />
                              <span className="font-medium">{level.duration}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </RadioGroup>
                    {errors.careLevel && <p className="text-red-600 text-sm">{errors.careLevel}</p>}
                    <div className="bg-green-50 rounded-2xl p-8">
                      <h4 className="font-bold text-gray-800 mb-4 text-lg">What's Included in All Packages:</h4>
                      <ul className="text-gray-700 space-y-2">
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span>Licensed and certified nursing professionals</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span>Comprehensive care planning and documentation</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span>Regular health monitoring and reporting</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span>24/7 emergency support and consultation</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span>Coordination with your healthcare providers</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <CheckCircle className="h-5 w-5 text-green-600" />
                          <span>Family education and support</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex justify-between pt-8">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="px-12 py-3 rounded-xl text-lg font-semibold border-2 bg-transparent"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={nextStep}
                        className="bg-green-600 hover:bg-green-700 px-12 py-3 rounded-xl text-lg font-semibold"
                      >
                        Continue
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 5: Schedule */}
              {currentStep === 5 && (
                <Card className="border-0 shadow-2xl bg-white rounded-3xl overflow-hidden">
                  <CardHeader className="text-center bg-gradient-to-r from-green-50 to-cyan-50 py-8">
                    <div className="flex items-center justify-center mb-4">
                      <div className="bg-green-600 p-3 rounded-2xl mr-4">
                        <Calendar className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Schedule & Preferences</CardTitle>
                        <CardDescription className="text-gray-600 text-lg mt-2">
                          Set your care schedule and any specific preferences for your nursing team.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-8 p-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label htmlFor="frequency" className="text-base font-semibold text-gray-700">
                          Care Frequency *
                        </Label>
                        <Select
                          value={formData.schedule.frequency}
                          onValueChange={(value) =>
                            updateFormData({
                              schedule: { ...formData.schedule, frequency: value },
                            })
                          }
                        >
                          <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500">
                            <SelectValue placeholder="How often do you need care?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="every-other-day">Every Other Day</SelectItem>
                            <SelectItem value="3-times-week">3 Times per Week</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="bi-weekly">Bi-weekly</SelectItem>
                            <SelectItem value="as-needed">As Needed</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.frequency && <p className="text-red-600 text-sm">{errors.frequency}</p>}
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="duration" className="text-base font-semibold text-gray-700">
                          Session Duration *
                        </Label>
                        <Select
                          value={formData.schedule.duration}
                          onValueChange={(value) =>
                            updateFormData({
                              schedule: { ...formData.schedule, duration: value },
                            })
                          }
                        >
                          <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500">
                            <SelectValue placeholder="How long per visit?" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1-hour">1 Hour</SelectItem>
                            <SelectItem value="2-hours">2 Hours</SelectItem>
                            <SelectItem value="4-hours">4 Hours</SelectItem>
                            <SelectItem value="8-hours">8 Hours</SelectItem>
                            <SelectItem value="12-hours">12 Hours</SelectItem>
                            <SelectItem value="24-hours">24 Hours (Live-in)</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.duration && <p className="text-red-600 text-sm">{errors.duration}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <Label htmlFor="preferredTime" className="text-base font-semibold text-gray-700">
                          Preferred Time *
                        </Label>
                        <Select
                          value={formData.schedule.preferredTime}
                          onValueChange={(value) =>
                            updateFormData({
                              schedule: { ...formData.schedule, preferredTime: value },
                            })
                          }
                        >
                          <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500">
                            <SelectValue placeholder="Best time for care" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="early-morning">Early Morning (6 AM - 9 AM)</SelectItem>
                            <SelectItem value="morning">Morning (9 AM - 12 PM)</SelectItem>
                            <SelectItem value="afternoon">Afternoon (12 PM - 5 PM)</SelectItem>
                            <SelectItem value="evening">Evening (5 PM - 8 PM)</SelectItem>
                            <SelectItem value="night">Night (8 PM - 6 AM)</SelectItem>
                            <SelectItem value="flexible">I'm Flexible</SelectItem>
                          </SelectContent>
                        </Select>
                        {errors.preferredTime && <p className="text-red-600 text-sm">{errors.preferredTime}</p>}
                      </div>
                      <div className="space-y-3">
                        <Label htmlFor="startDate" className="text-base font-semibold text-gray-700">
                          Preferred Start Date *
                        </Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={formData.schedule.startDate}
                          onChange={(e) =>
                            updateFormData({
                              schedule: { ...formData.schedule, startDate: e.target.value },
                            })
                          }
                          className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                        />
                        {errors.startDate && <p className="text-red-600 text-sm">{errors.startDate}</p>}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="nurseGender" className="text-base font-semibold text-gray-700">
                        Nurse Gender Preference
                      </Label>
                      <Select
                        value={formData.schedule.nurseGender}
                        onValueChange={(value) =>
                          updateFormData({
                            schedule: { ...formData.schedule, nurseGender: value },
                          })
                        }
                      >
                        <SelectTrigger className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500">
                          <SelectValue placeholder="Any preference for nurse gender?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="no-preference">No Preference</SelectItem>
                          <SelectItem value="female">Female Nurse Preferred</SelectItem>
                          <SelectItem value="male">Male Nurse Preferred</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-3">
                      <Label htmlFor="additionalInfo" className="text-base font-semibold text-gray-700">
                        Additional Information & Special Requests
                      </Label>
                      <Textarea
                        id="additionalInfo"
                        value={formData.additionalInfo}
                        onChange={(e) => updateFormData({ additionalInfo: e.target.value })}
                        placeholder="Please share any additional details about care needs, medical history, allergies, mobility limitations, communication preferences, or special requests..."
                        rows={6}
                        className="rounded-xl border-2 border-gray-200 focus:border-green-500"
                      />
                    </div>
                    <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-6">
                      <h4 className="font-bold text-amber-800 mb-3 text-lg">Important Notes:</h4>
                      <ul className="text-amber-700 space-y-2">
                        <li className="flex items-center space-x-3">
                          <Shield className="h-5 w-5 text-amber-600" />
                          <span>All nurses are licensed, insured, and background-checked</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <Users className="h-5 w-5 text-amber-600" />
                          <span>We'll match you with nurses experienced in your specific conditions</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <Award className="h-5 w-5 text-amber-600" />
                          <span>Care plans are reviewed and approved by our medical director</span>
                        </li>
                        <li className="flex items-center space-x-3">
                          <Clock className="h-5 w-5 text-amber-600" />
                          <span>Emergency support is available 24/7</span>
                        </li>
                      </ul>
                    </div>
                    <div className="flex justify-between pt-8">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="px-12 py-3 rounded-xl text-lg font-semibold border-2 bg-transparent"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={nextStep}
                        className="bg-green-600 hover:bg-green-700 px-12 py-3 rounded-xl text-lg font-semibold"
                      >
                        Continue to Payment
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 6: Payment Information */}
              {currentStep === 6 && (
                <Card className="border-0 shadow-2xl bg-white rounded-3xl overflow-hidden">
                  <CardHeader className="text-center bg-gradient-to-r from-green-50 to-cyan-50 py-8">
                    <div className="flex items-center justify-center mb-4">
                      <div className="bg-green-600 p-3 rounded-2xl mr-4">
                        <CreditCard className="h-8 w-8 text-white" />
                      </div>
                      <div>
                        <CardTitle className="text-3xl text-gray-800">Payment Information</CardTitle>
                        <CardDescription className="text-gray-600 text-lg mt-2">
                          Choose your preferred payment method and provide billing details.
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-8 p-10">
                    {/* Care Summary */}
                    {getSelectedCareLevel() && (
                      <div className="bg-green-50 rounded-2xl p-6 mb-8">
                        <h4 className="font-bold text-gray-800 mb-4 text-lg flex items-center space-x-2">
                          <Receipt className="h-5 w-5 text-green-600" />
                          <span>Care Package Summary</span>
                        </h4>
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <p className="text-gray-700 mb-2">
                              <strong>Selected Package:</strong> {getSelectedCareLevel()?.label}
                            </p>
                            <p className="text-gray-700 mb-2">
                              <strong>Duration:</strong> {getSelectedCareLevel()?.duration}
                            </p>
                            <p className="text-gray-700">
                              <strong>Frequency:</strong> {formData.schedule.frequency}
                            </p>
                          </div>
                          <div>
                            <p className="text-gray-700 mb-2">
                              <strong>Hourly Rate:</strong> {getSelectedCareLevel()?.price}
                            </p>
                            <p className="text-gray-700 mb-2">
                              <strong>Monthly Estimate:</strong> {getSelectedCareLevel()?.monthlyEstimate}
                            </p>
                            <p className="text-sm text-gray-600">*Final pricing based on actual services used</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Payment Method Selection */}
                    <div className="space-y-6">
                      <h4 className="text-xl font-bold text-gray-800">Select Payment Method</h4>
                      <RadioGroup
                        value={formData.paymentInfo.method}
                        onValueChange={(value) =>
                          updateFormData({
                            paymentInfo: { ...formData.paymentInfo, method: value as PaymentInfo["method"] },
                          })
                        }
                        className="space-y-4"
                      >
                        {paymentMethods.map((method) => (
                          <div
                            key={method.id}
                            className="flex items-start space-x-4 p-6 rounded-2xl border-2 border-gray-200 hover:border-green-400 hover:bg-green-50/30 transition-all duration-200"
                          >
                            <RadioGroupItem value={method.id} id={method.id} className="mt-3 h-5 w-5" />
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <method.icon className="h-6 w-6 text-green-600" />
                                <Label htmlFor={method.id} className="text-lg font-bold text-gray-800 cursor-pointer">
                                  {method.label}
                                </Label>
                              </div>
                              <p className="text-gray-600 mb-2">{method.description}</p>
                              <p className="text-sm text-gray-500">{method.details}</p>
                            </div>
                          </div>
                        ))}
                      </RadioGroup>
                      {errors.paymentMethod && <p className="text-red-600 text-sm">{errors.paymentMethod}</p>}
                    </div>

                    <Separator />

                    {/* Payment Details Forms */}
                    {formData.paymentInfo.method === "insurance" && (
                      <div className="space-y-6">
                        <h4 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                          <Shield className="h-6 w-6 text-green-600" />
                          <span>Insurance Information</span>
                        </h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-3">
                            <Label htmlFor="insuranceProvider" className="text-base font-semibold text-gray-700">
                              Insurance Provider *
                            </Label>
                            <Input
                              id="insuranceProvider"
                              value={formData.paymentInfo.insuranceProvider || ""}
                              onChange={(e) =>
                                updateFormData({
                                  paymentInfo: { ...formData.paymentInfo, insuranceProvider: e.target.value },
                                })
                              }
                              placeholder="e.g., Blue Cross Blue Shield, Medicare"
                              className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                            />
                            {errors.insuranceProvider && (
                              <p className="text-red-600 text-sm">{errors.insuranceProvider}</p>
                            )}
                          </div>
                          <div className="space-y-3">
                            <Label htmlFor="policyNumber" className="text-base font-semibold text-gray-700">
                              Policy Number *
                            </Label>
                            <Input
                              id="policyNumber"
                              value={formData.paymentInfo.policyNumber || ""}
                              onChange={(e) =>
                                updateFormData({
                                  paymentInfo: { ...formData.paymentInfo, policyNumber: e.target.value },
                                })
                              }
                              placeholder="Policy/Member ID Number"
                              className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                            />
                          </div>
                        </div>
                        <div className="bg-blue-50 rounded-2xl p-6">
                          <div className="flex items-start space-x-3">
                            <AlertCircle className="h-5 w-5 text-blue-600 mt-1" />
                            <div>
                              <h5 className="font-semibold text-blue-800 mb-2">Insurance Coverage Information</h5>
                              <p className="text-blue-700 text-sm">
                                We'll verify your insurance coverage and benefits before starting care. Most insurance
                                plans cover home nursing services when medically necessary. Our billing team will work
                                directly with your insurance provider to maximize your benefits.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {formData.paymentInfo.method === "credit-card" && (
                      <div className="space-y-6">
                        <h4 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                          <CreditCard className="h-6 w-6 text-green-600" />
                          <span>Credit Card Information</span>
                        </h4>
                        <div className="grid grid-cols-1 gap-6">
                          <div className="space-y-3">
                            <Label htmlFor="cardNumber" className="text-base font-semibold text-gray-700">
                              Card Number *
                            </Label>
                            <Input
                              id="cardNumber"
                              value={formData.paymentInfo.cardNumber || ""}
                              onChange={(e) =>
                                updateFormData({
                                  paymentInfo: { ...formData.paymentInfo, cardNumber: e.target.value },
                                })
                              }
                              placeholder="1234 5678 9012 3456"
                              className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                            />
                            {errors.cardNumber && <p className="text-red-600 text-sm">{errors.cardNumber}</p>}
                          </div>
                          <div className="grid grid-cols-2 gap-6">
                            <div className="space-y-3">
                              <Label htmlFor="expiryDate" className="text-base font-semibold text-gray-700">
                                Expiry Date *
                              </Label>
                              <Input
                                id="expiryDate"
                                value={formData.paymentInfo.expiryDate || ""}
                                onChange={(e) =>
                                  updateFormData({
                                    paymentInfo: { ...formData.paymentInfo, expiryDate: e.target.value },
                                  })
                                }
                                placeholder="MM/YY"
                                className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                              />
                            </div>
                            <div className="space-y-3">
                              <Label htmlFor="cvv" className="text-base font-semibold text-gray-700">
                                CVV *
                              </Label>
                              <Input
                                id="cvv"
                                value={formData.paymentInfo.cvv || ""}
                                onChange={(e) =>
                                  updateFormData({
                                    paymentInfo: { ...formData.paymentInfo, cvv: e.target.value },
                                  })
                                }
                                placeholder="123"
                                className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                              />
                            </div>
                          </div>
                        </div>
                        <div className="bg-green-50 rounded-2xl p-6">
                          <div className="flex items-start space-x-3">
                            <Lock className="h-5 w-5 text-green-600 mt-1" />
                            <div>
                              <h5 className="font-semibold text-green-800 mb-2">Secure Payment Processing</h5>
                              <p className="text-green-700 text-sm">
                                Your payment information is encrypted and secure. We use industry-standard SSL
                                encryption and never store your full card details on our servers.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {formData.paymentInfo.method === "bank-transfer" && (
                      <div className="space-y-6">
                        <h4 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                          <Banknote className="h-6 w-6 text-green-600" />
                          <span>Bank Transfer Information</span>
                        </h4>
                        <div className="bg-cyan-50 rounded-2xl p-6">
                          <div className="flex items-start space-x-3">
                            <DollarSign className="h-5 w-5 text-cyan-600 mt-1" />
                            <div>
                              <h5 className="font-semibold text-cyan-800 mb-2">ACH Bank Transfer Setup</h5>
                              <p className="text-cyan-700 text-sm mb-4">
                                Our billing team will contact you within 24 hours to set up secure ACH bank transfers.
                                This method offers lower processing fees and automatic monthly billing.
                              </p>
                              <ul className="text-cyan-700 text-sm space-y-1">
                                <li>• Lower processing fees (save 2-3% compared to credit cards)</li>
                                <li>• Automatic monthly billing on your preferred date</li>
                                <li>• Secure bank-grade encryption</li>
                                <li>• Easy to cancel or modify anytime</li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {formData.paymentInfo.method === "payment-plan" && (
                      <div className="space-y-6">
                        <h4 className="text-xl font-bold text-gray-800 flex items-center space-x-2">
                          <Wallet className="h-6 w-6 text-green-600" />
                          <span>Flexible Payment Plan</span>
                        </h4>
                        <div className="bg-purple-50 rounded-2xl p-6">
                          <div className="flex items-start space-x-3">
                            <Calendar className="h-5 w-5 text-purple-600 mt-1" />
                            <div>
                              <h5 className="font-semibold text-purple-800 mb-2">
                                0% Interest Payment Plans Available
                              </h5>
                              <p className="text-purple-700 text-sm mb-4">
                                We offer flexible payment plans to make quality healthcare accessible. Our financial
                                counselor will work with you to create a payment schedule that fits your budget.
                              </p>
                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <h6 className="font-semibold text-purple-800 text-sm mb-2">Available Plans:</h6>
                                  <ul className="text-purple-700 text-sm space-y-1">
                                    <li>• 3-month payment plan (0% interest)</li>
                                    <li>• 6-month payment plan (0% interest)</li>
                                    <li>• 12-month payment plan (low interest)</li>
                                    <li>• Custom payment schedules available</li>
                                  </ul>
                                </div>
                                <div>
                                  <h6 className="font-semibold text-purple-800 text-sm mb-2">Benefits:</h6>
                                  <ul className="text-purple-700 text-sm space-y-1">
                                    <li>• No credit check required</li>
                                    <li>• Flexible payment dates</li>
                                    <li>• Easy online payment portal</li>
                                    <li>• Modify plan as needed</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Billing Address */}
                    <div className="space-y-3">
                      <Label htmlFor="billingAddress" className="text-base font-semibold text-gray-700">
                        Billing Address
                      </Label>
                      <Input
                        id="billingAddress"
                        value={formData.paymentInfo.billingAddress || ""}
                        onChange={(e) =>
                          updateFormData({
                            paymentInfo: { ...formData.paymentInfo, billingAddress: e.target.value },
                          })
                        }
                        placeholder="Same as home address or enter billing address"
                        className="h-12 rounded-xl border-2 border-gray-200 focus:border-green-500"
                      />
                    </div>

                    {/* Terms and Conditions */}
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Checkbox
                          id="agreedToTerms"
                          checked={formData.paymentInfo.agreedToTerms}
                          onCheckedChange={(checked) =>
                            updateFormData({
                              paymentInfo: { ...formData.paymentInfo, agreedToTerms: checked as boolean },
                            })
                          }
                          className="mt-1 h-5 w-5"
                        />
                        <div className="flex-1">
                          <Label htmlFor="agreedToTerms" className="text-base text-gray-700 cursor-pointer">
                            I agree to the{" "}
                            <span className="text-green-600 underline font-semibold">Terms of Service</span>,{" "}
                            <span className="text-green-600 underline font-semibold">Privacy Policy</span>, and{" "}
                            <span className="text-green-600 underline font-semibold">Care Agreement</span>
                          </Label>
                          <p className="text-sm text-gray-600 mt-2">
                            By checking this box, you authorize us to begin care services and process payments according
                            to the selected payment method.
                          </p>
                        </div>
                      </div>
                      {errors.terms && <p className="text-red-600 text-sm">{errors.terms}</p>}
                    </div>

                    <div className="flex justify-between pt-8">
                      <Button
                        variant="outline"
                        onClick={prevStep}
                        className="px-12 py-3 rounded-xl text-lg font-semibold border-2 bg-transparent"
                      >
                        Back
                      </Button>
                      <Button
                        onClick={handleSubmit}
                        disabled={!formData.paymentInfo.method || !formData.paymentInfo.agreedToTerms || isSubmitting}
                        className="bg-green-600 hover:bg-green-700 px-12 py-3 rounded-xl text-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                            <span>Processing...</span>
                          </>
                        ) : (
                          <span>Complete Care Request</span>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 7: Confirmation */}
              {currentStep === 7 && (
                <Card className="border-0 shadow-2xl bg-white rounded-3xl overflow-hidden text-center">
                  <CardContent className="pt-16 pb-16 px-12">
                    <div className="flex justify-center mb-8">
                      <div className="bg-green-100 p-6 rounded-full">
                        <CheckCircle className="h-24 w-24 text-green-600" />
                      </div>
                    </div>
                    <h2 className="text-4xl font-bold text-gray-800 mb-6">Care Request Submitted Successfully!</h2>
                    <p className="text-gray-600 mb-12 max-w-3xl mx-auto text-xl">
                      Thank you for choosing CareNurse Pro. We've received your detailed care request and our care
                      coordination team will review your needs and match you with the perfect nursing professional.
                    </p>
                    <div className="grid md:grid-cols-2 gap-8 mb-12">
                      <div className="bg-green-50 rounded-2xl p-8">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center justify-center space-x-3 text-xl">
                          <Clock className="h-6 w-6 text-green-600" />
                          <span>What Happens Next?</span>
                        </h3>
                        <ul className="text-gray-700 space-y-3 text-left">
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            <span>Care coordinator will call you within 2 hours</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            <span>Medical review of your care requirements</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            <span>Nurse matching based on your conditions</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            <span>Schedule meet-and-greet with your nurse</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            <span>Create personalized care plan</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                            <span>Begin your premium home nursing care</span>
                          </li>
                        </ul>
                      </div>
                      <div className="bg-cyan-50 rounded-2xl p-8">
                        <h3 className="font-bold text-gray-800 mb-4 flex items-center justify-center space-x-3 text-xl">
                          <Shield className="h-6 w-6 text-cyan-600" />
                          <span>Your Care Team</span>
                        </h3>
                        <ul className="text-gray-700 space-y-3 text-left">
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                            <span>Licensed RN or LPN assigned to you</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                            <span>Backup nurses for continuity of care</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                            <span>Care coordinator for ongoing support</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                            <span>Medical director oversight</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                            <span>24/7 emergency response team</span>
                          </li>
                          <li className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-cyan-600 rounded-full"></div>
                            <span>Family liaison for communication</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
                      <Button className="flex items-center space-x-3 bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl text-lg">
                        <Phone className="h-5 w-5" />
                        <span>Call Us: (555) 123-CARE</span>
                      </Button>
                      <Button
                        variant="outline"
                        className="flex items-center space-x-3 border-2 px-8 py-4 rounded-xl text-lg bg-transparent"
                      >
                        <Mail className="h-5 w-5" />
                        <span>Email: care@carenursepro.com</span>
                      </Button>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-6 mb-8">
                      <p className="text-gray-600 text-lg">
                        Reference Number:{" "}
                        <strong className="text-gray-800">CNP-{Date.now().toString().slice(-6)}</strong>
                        <br />
                        <span className="text-sm">Please keep this number for your records.</span>
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <Button
                        onClick={goToHome}
                        variant="outline"
                        className="flex items-center space-x-3 border-2 px-8 py-4 rounded-xl text-lg bg-transparent"
                      >
                        <Home className="h-5 w-5" />
                        <span>Return to Home</span>
                      </Button>
                      <Button
                        onClick={startNewBooking}
                        className="flex items-center space-x-3 bg-green-600 hover:bg-green-700 px-8 py-4 rounded-xl text-lg"
                      >
                        <RefreshCw className="h-5 w-5" />
                        <span>Book Another Service</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </main>
        </div>
      </div>
    </Layout>
  )
}
