import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Bar, Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend } from "chart.js";
import html2pdf from "html2pdf.js";
import { FaDownload, FaShare, FaUserMd, FaArrowLeft } from "react-icons/fa";

// Register Chart.js components
ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Title, Tooltip, Legend);

interface Appointment {
  id: string;
  date: string;
  type: "online" | "offline";
  status: "booked" | "upcoming" | "cancelled";
  doctorId: string;
  patientId: string;
  amount: number;
}

interface Prescription {
  id: string;
  patientName: string;
  doctorName: string;
  date: string;
  medication: string;
}

interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  qualifications: string;
  contact: string;
  onlineConsultations: number;
  offlineConsultations: number;
}

interface Spending {
  type: "online" | "offline";
  amount: number;
}

// Constant patient name
const PATIENT_NAME = "Plaban Mohanty";

// Mock data (replace with API calls)
const mockAppointments: Appointment[] = [
  { id: "1", date: "2025-01-15", type: "online", status: "booked", doctorId: "1", patientId: "p1", amount: 100 },
  { id: "2", date: "2025-08-20", type: "offline", status: "upcoming", doctorId: "2", patientId: "p2", amount: 120 },
  { id: "3", date: "2025-09-01", type: "online", status: "cancelled", doctorId: "1", patientId: "p3", amount: 100 },
];

const mockPrescriptions: Prescription[] = [
  { id: "1", patientName: PATIENT_NAME, doctorName: "Dr. Jane Smith", date: "2025-01-15", medication: "Ibuprofen 200mg" },
  { id: "2", patientName: PATIENT_NAME, doctorName: "Dr. John Doe", date: "2025-08-20", medication: "Amoxicillin 500mg" },
];

const mockDoctors: Doctor[] = [
  {
    id: "1",
    name: "John Doe",
    specialization: "Cardiologist",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    qualifications: "MD, Cardiology",
    contact: "john.doe@hospital.com",
    onlineConsultations: 50,
    offlineConsultations: 30,
  },
  {
    id: "2",
    name: "Jane Smith",
    specialization: "Dermatologist",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80",
    qualifications: "MD, Dermatology",
    contact: "jane.smith@hospital.com",
    onlineConsultations: 40,
    offlineConsultations: 20,
  },
];

const Dashboard: React.FC = () => {
  const [appointments, setAppointments] = useState<Appointment[]>(mockAppointments);
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions);
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors);
  const navigate = useNavigate();

  // Fetch data (mocked for now)
  useEffect(() => {
    // Replace with API calls, e.g., fetch("/api/appointments")
    // setAppointments(response.data);
  }, []);

  // Calculate statistics
  const getStats = (period: "yearly" | "monthly" | "weekly") => {
    const now = new Date("2025-09-04");
    const startDate = new Date();
    if (period === "yearly") startDate.setFullYear(now.getFullYear() - 1);
    else if (period === "monthly") startDate.setMonth(now.getMonth() - 1);
    else startDate.setDate(now.getDate() - 7);

    const filteredAppointments = appointments.filter(
      (appt) => new Date(appt.date) >= startDate && new Date(appt.date) <= now
    );

    const stats = {
      total: { online: 0, offline: 0 },
      upcoming: { online: 0, offline: 0 },
      cancelled: { online: 0, offline: 0 },
    };

    filteredAppointments.forEach((appt) => {
      if (appt.status === "booked") stats.total[appt.type]++;
      if (appt.status === "upcoming") stats.upcoming[appt.type]++;
      if (appt.status === "cancelled") stats.cancelled[appt.type]++;
    });

    return stats;
  };

  const yearlyStats = getStats("yearly");
  const monthlyStats = getStats("monthly");
  const weeklyStats = getStats("weekly");

  // Calculate spending
  const spending: Spending[] = appointments.reduce((acc, appt) => {
    const existing = acc.find((s) => s.type === appt.type);
    if (existing) existing.amount += appt.amount;
    else acc.push({ type: appt.type, amount: appt.amount });
    return acc;
  }, [] as Spending[]);

  // Chart data for appointments
  const appointmentChartData = {
    labels: ["Yearly", "Monthly", "Weekly"],
    datasets: [
      {
        label: "Online Bookings",
        data: [yearlyStats.total.online, monthlyStats.total.online, weeklyStats.total.online],
        backgroundColor: "rgba(59, 130, 246, 0.5)",
      },
      {
        label: "Offline Bookings",
        data: [yearlyStats.total.offline, monthlyStats.total.offline, weeklyStats.total.offline],
        backgroundColor: "rgba(16, 185, 129, 0.5)",
      },
    ],
  };

  // Chart data for spending
  const spendingChartData = {
    labels: ["Online", "Offline"],
    datasets: [
      {
        data: [spending.find((s) => s.type === "online")?.amount || 0, spending.find((s) => s.type === "offline")?.amount || 0],
        backgroundColor: ["rgba(59, 130, 246, 0.5)", "rgba(16, 185, 129, 0.5)"],
      },
    ],
  };

  // Handle prescription sharing
  const handleSharePrescription = (prescription: Prescription) => {
    alert(`Sharing prescription for ${prescription.patientName} via email...`);
  };

  // Handle prescription download
  const handleDownloadPrescription = (prescription: Prescription) => {
    const element = document.createElement("div");
    element.innerHTML = `
      <h2>Prescription</h2>
      <p><strong>Patient:</strong> ${prescription.patientName}</p>
      <p><strong>Doctor:</strong> ${prescription.doctorName}</p>
      <p><strong>Date:</strong> ${prescription.date}</p>
      <p><strong>Medication:</strong> ${prescription.medication}</p>
    `;
    html2pdf().from(element).save(`prescription_${prescription.id}.pdf`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f0f9ff] to-[#e0f2fe] py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold text-gray-800">PATIENT DASHBOARD</h1>
          <button
            onClick={() => navigate("/patient-profile")}
            className="flex items-center text-blue-600 hover:text-blue-800 transition-colors"
          >
            <FaArrowLeft className="mr-2" /> Back to Profile
          </button>
        </div>

        {/* Appointment Statistics */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Appointment Statistics</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {(["yearly", "monthly", "weekly"] as const).map((period) => {
              const stats = getStats(period);
              return (
                <div key={period} className="bg-white rounded-xl shadow-lg p-6">
                  <h3 className="text-lg font-bold text-gray-700 capitalize mb-4">{period} Stats</h3>
                  <p><strong>Total Bookings:</strong> Online: {stats.total.online}, Offline: {stats.total.offline}</p>
                  <p><strong>Upcoming:</strong> Online: {stats.upcoming.online}, Offline: {stats.upcoming.offline}</p>
                  <p><strong>Cancelled:</strong> Online: {stats.cancelled.online}, Offline: {stats.cancelled.offline}</p>
                </div>
              );
            })}
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
            <h3 className="text-lg font-bold text-gray-700 mb-4">Appointment Trends</h3>
            <Bar
              data={appointmentChartData}
              options={{
                responsive: true,
                plugins: { legend: { position: "top" }, title: { display: true, text: "Appointment Bookings" } },
              }}
            />
          </div>
        </div>

        {/* Spending Tracking */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Spending Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-700 mb-4">Spending Details</h3>
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b">
                    <th className="py-2">Type</th>
                    <th className="py-2">Amount ($)</th>
                  </tr>
                </thead>
                <tbody>
                  {spending.map((item) => (
                    <tr key={item.type} className="border-b">
                      <td className="py-2 capitalize">{item.type}</td>
                      <td className="py-2">${item.amount.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-700 mb-4">Spending Distribution</h3>
              <Pie
                data={spendingChartData}
                options={{
                  responsive: true,
                  plugins: { legend: { position: "top" }, title: { display: true, text: "Online vs Offline Spending" } },
                }}
              />
            </div>
          </div>
        </div>

        {/* Prescription Management */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Prescription Management</h2>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-2">Patient</th>
                  <th className="py-2">Doctor</th>
                  <th className="py-2">Date</th>
                  <th className="py-2">Medication</th>
                  <th className="py-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {prescriptions.map((prescription) => (
                  <tr key={prescription.id} className="border-b">
                    <td className="py-2">{prescription.patientName}</td>
                    <td className="py-2">{prescription.doctorName}</td>
                    <td className="py-2">{prescription.date}</td>
                    <td className="py-2">{prescription.medication}</td>
                    <td className="py-2 flex space-x-2">
                      <button
                        className="text-blue-600 hover:text-blue-800"
                        onClick={() => handleSharePrescription(prescription)}
                        title="Share"
                      >
                        <FaShare />
                      </button>
                      <button
                        className="text-green-600 hover:text-green-800"
                        onClick={() => handleDownloadPrescription(prescription)}
                        title="Download"
                      >
                        <FaDownload />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Doctor Consultation Details */}
        <div className="mb-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Doctor Consultation Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {doctors.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-xl shadow-lg p-6 flex items-start">
                <img src={doctor.image} alt={doctor.name} className="w-16 h-16 rounded-full object-cover mr-4" />
                <div>
                  <h3 className="font-bold text-lg flex items-center">
                    <FaUserMd className="mr-2 text-indigo-600" /> Dr. {doctor.name}
                  </h3>
                  <p className="text-gray-600"><strong>Specialization:</strong> {doctor.specialization}</p>
                  <p className="text-gray-600"><strong>Qualifications:</strong> {doctor.qualifications}</p>
                  <p className="text-gray-600"><strong>Contact:</strong> {doctor.contact}</p>
                  <p className="text-gray-600"><strong>Online Consultations:</strong> {doctor.onlineConsultations}</p>
                  <p className="text-gray-600"><strong>Offline Consultations:</strong> {doctor.offlineConsultations}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;