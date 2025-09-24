import { User, CalendarCheck, FileText, Clock, Stethoscope } from "lucide-react";

const Dashboard = () => {
  const stats = [
    {
      title: "Registered Patients",
      value: "2,847",
      change: "+12%",
      icon: User,
      color: "bg-blue-500",
    },
    {
      title: "Appointments Today",
      value: "156",
      change: "+8%",
      icon: CalendarCheck,
      color: "bg-green-500",
    },
    {
      title: "Medical Records",
      value: "14,320",
      change: "+4%",
      icon: FileText,
      color: "bg-purple-500",
    },
    {
      title: "Average Wait Time",
      value: "12 min",
      change: "-5%",
      icon: Clock,
      color: "bg-yellow-500",
    },
  ];

  const recentDoctors = [
    { id: 1, name: "Dr. Rajesh Kumar", specialization: "Cardiology", available: true, fee: "₹800" },
    { id: 2, name: "Dr. Priya Sharma", specialization: "Neurology", available: true, fee: "₹950" },
    { id: 3, name: "Dr. Amit Patel", specialization: "Orthopedics", available: false, fee: "₹700" },
    { id: 4, name: "Dr. Meera Reddy", specialization: "Pediatrics", available: true, fee: "₹600" },
    { id: 5, name: "Dr. Anil Gupta", specialization: "Dermatology", available: true, fee: "₹500" },
    { id: 6, name: "Dr. Kavita Menon", specialization: "Gynecology", available: true, fee: "₹1,000" },
    { id: 7, name: "Dr. Sameer Joshi", specialization: "ENT", available: false, fee: "₹550" },
    { id: 8, name: "Dr. Neha Verma", specialization: "Endocrinology", available: true, fee: "₹1,200" },
    { id: 9, name: "Dr. Arjun Singh", specialization: "General Medicine", available: true, fee: "₹400" },
    { id: 10, name: "Dr. Ritu Desai", specialization: "Ophthalmology", available: true, fee: "₹750" },
  ];
  
  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl shadow-md border border-gray-200 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className={`text-sm mt-1 ${
                    stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last month
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Doctors Section */}
      <div className="bg-white rounded-xl shadow-md border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Available Doctors</h3>
        </div>
        <div className="p-6 space-y-4">
          {recentDoctors.filter(doctor => doctor.available).map((doctor) => (
            <div key={doctor.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <Stethoscope className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{doctor.name}</p>
                  <p className="text-sm text-gray-600">{doctor.specialization}</p>
                  <p className="text-sm text-blue-600">Fee: {doctor.fee}</p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                Available
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;