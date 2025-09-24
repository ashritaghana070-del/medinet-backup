
import { Phone, Mail, MapPin, Clock, MessageSquare } from "lucide-react"
import { hospitalInfo } from "./DD-Hospital-Info"

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: [hospitalInfo.phone, "Appointments & Inquiries"],
      color: "bg-green-500",
    },
    {
      icon: Mail,
      title: "Email",
      details: [hospitalInfo.email, "General Information"],
      color: "bg-blue-500",
    },
    {
      icon: MapPin,
      title: "Address",
      details: [hospitalInfo.address],
      color: "bg-red-500",
    },
    {
      icon: Clock,
      title: "Emergency",
      details: [hospitalInfo.emergencyNumber, "24/7 Emergency Services"],
      color: "bg-purple-500",
    },
  ]

  const departments = [
    { name: "Emergency", phone: "+91 11 2692 5800" },
    { name: "Appointments", phone: "+91 11 2692 5801" },
    { name: "Cardiology", phone: "+91 11 2692 5802" },
    { name: "Neurology", phone: "+91 11 2692 5803" },
    { name: "Orthopedics", phone: "+91 11 2692 5804" },
    { name: "Pediatrics", phone: "+91 11 2692 5805" },
  ]

  return (
    <div className="p-6 space-y-8">
      {/* Contact Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {contactInfo.map((info, index) => {
          const Icon = info.icon
          return (
            <div key={index} className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className={`${info.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900">{info.title}</h3>
              </div>
              <div className="space-y-1">
                {info.details.map((detail, idx) => (
                  <p key={idx} className="text-gray-600">
                    {detail}
                  </p>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Department Contact Numbers */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Department Contact Numbers</h3>
          <div className="space-y-3">
            {departments.map((dept, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="font-medium text-gray-900">{dept.name}</span>
                <a href={`tel:${dept.phone}`} className="text-indigo-600 hover:text-indigo-800 font-medium">
                  {dept.phone}
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center space-x-2 mb-4">
            <MessageSquare className="w-5 h-5 text-indigo-600" />
            <h3 className="text-lg font-semibold text-gray-900">Send us a Message</h3>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="tel"
                  className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                  placeholder="Your phone number"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Your email address"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Message subject"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
              <textarea
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                placeholder="Your message"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-2 px-4 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Contact
