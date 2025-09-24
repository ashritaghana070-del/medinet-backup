

import { Heart, Brain, Bone, Baby, Stethoscope, Eye, Pill, Activity } from "lucide-react"

const Services = () => {
  const services = [
    {
      id: 1,
      name: "Cardiology",
      description: "Comprehensive heart care including diagnostics, treatment, and surgery",
      icon: Heart,
      features: ["ECG & Echo", "Cardiac Surgery", "Angioplasty", "Heart Monitoring"],
      color: "bg-red-500",
    },
    {
      id: 2,
      name: "Neurology",
      description: "Advanced neurological care for brain and nervous system disorders",
      icon: Brain,
      features: ["Brain Imaging", "Stroke Care", "Epilepsy Treatment", "Neurosurgery"],
      color: "bg-purple-500",
    },
    {
      id: 3,
      name: "Orthopedics",
      description: "Complete bone and joint care including surgery and rehabilitation",
      icon: Bone,
      features: ["Joint Replacement", "Sports Medicine", "Fracture Care", "Physiotherapy"],
      color: "bg-blue-500",
    },
    {
      id: 4,
      name: "Pediatrics",
      description: "Specialized healthcare for infants, children, and adolescents",
      icon: Baby,
      features: ["Child Vaccination", "Growth Monitoring", "Pediatric Surgery", "Newborn Care"],
      color: "bg-green-500",
    },
    {
      id: 5,
      name: "General Medicine",
      description: "Primary healthcare and treatment for common medical conditions",
      icon: Stethoscope,
      features: ["Health Checkups", "Chronic Disease Management", "Preventive Care", "Emergency Care"],
      color: "bg-indigo-500",
    },
    {
      id: 6,
      name: "Ophthalmology",
      description: "Complete eye care including surgery and vision correction",
      icon: Eye,
      features: ["Eye Exams", "Cataract Surgery", "Retinal Care", "Vision Correction"],
      color: "bg-teal-500",
    },
    {
      id: 7,
      name: "Pharmacy",
      description: "24/7 pharmacy services with prescription and over-the-counter medications",
      icon: Pill,
      features: ["Prescription Filling", "Drug Counseling", "Home Delivery", "Insurance Support"],
      color: "bg-orange-500",
    },
    {
      id: 8,
      name: "Emergency Care",
      description: "Round-the-clock emergency medical services and trauma care",
      icon: Activity,
      features: ["24/7 Emergency", "Trauma Care", "Ambulance Service", "Critical Care"],
      color: "bg-red-600",
    },
  ]

  return (
    <div className="p-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Our Medical Services</h2>
        <p className="text-gray-600">
          Comprehensive healthcare services with state-of-the-art facilities and expert medical professionals
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <div
              key={service.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className={`${service.color} p-3 rounded-xl`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
              </div>

              <p className="text-gray-600 text-sm mb-4">{service.description}</p>

              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-900">Key Services:</h4>
                <ul className="space-y-1">
                  {service.features.map((feature, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center space-x-2">
                      <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Services
