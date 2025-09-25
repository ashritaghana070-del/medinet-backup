
import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useServiceAuth } from "../../../pages/ServiceAuthProvider";
import AppointmentFilters from "../../hospital-admin/AppointmentFilters";
import AddAppointmentDialog from "../../hospital-admin/AddAppointmentDialog";
import type { Appointment, ServiceType } from "../types/appointment";

// Updated Appointment type to include doctor information
interface UpdatedAppointment extends Omit<Appointment, 'assigned_staff'> {
  doctor: {
    id: string;
    name: string;
    specialization: string;
  };
  symptoms: string; // Patient's described symptoms/disease
}

const AppointmentsPage: React.FC = () => {
  const { adminId } = useParams<{ adminId: string }>();
  const { provider } = useServiceAuth();
  const navigate = useNavigate();
  const [addOpen, setAddOpen] = useState(false);

  // Filters
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "All" | Appointment["status"]
  >("All");
  const [priorityFilter, setPriorityFilter] = useState<
    "All" | Appointment["priority"]
  >("All");
  const [serviceTypeFilter, setServiceTypeFilter] = useState<
    "All" | ServiceType
  >("All");
  const [dateFromFilter, setDateFromFilter] = useState("");
  const [dateToFilter, setDateToFilter] = useState("");

  // Mock data with doctor information and symptoms
  const initialData: UpdatedAppointment[] = useMemo(
  () => [
    {
      id: "a1",
      patient: {
        id: "p1",
        name: "Emily Chen",
        phone: "(555) 345-6789",
        email: "emily.chen@email.com",
      },
      condition: "Wound care management",
      symptoms: "Chronic wound on left leg, pain and swelling, requires daily dressing change",
      service_type: "Wound Care",
      appointment_date: "2024-07-05",
      appointment_time: "14:00",
      status: "Confirmed",
      priority: "Urgent",
      nursing_service_id: "ns-001",
      doctor: {
        id: "d1",
        name: "Dr. Sarah Wilson",
        specialization: "Wound Care Specialist",
      },
    },
    {
      id: "a2",
      patient: {
        id: "p2",
        name: "Maria Rodriguez",
        phone: "(555) 123-4567",
        email: "maria.rodriguez@email.com",
      },
      condition: "Post-surgery check",
      symptoms: "Post-operative care after knee surgery, monitoring for infection, pain management",
      service_type: "Post-Surgery Nursing",
      appointment_date: "2024-07-05",
      appointment_time: "09:00",
      status: "Confirmed",
      priority: "High",
      nursing_service_id: "ns-002",
      doctor: {
        id: "d2",
        name: "Dr. Michael Johnson",
        specialization: "Orthopedic Surgeon",
      },
    },
    {
      id: "a3",
      patient: {
        id: "p3",
        name: "Robert Thompson",
        phone: "(555) 456-7890",
        email: "robert.thompson@email.com",
      },
      condition: "Medication administration",
      symptoms: "Diabetes management, requires insulin injection and blood sugar monitoring",
      service_type: "Medication Administration",
      appointment_date: "2024-07-06",
      appointment_time: "08:00",
      status: "Pending",
      priority: "Medium",
      nursing_service_id: "ns-003",
      doctor: {
        id: "d3",
        name: "Dr. Lisa Anderson",
        specialization: "Endocrinologist",
      },
    },
    {
      id: "a4",
      patient: {
        id: "p4",
        name: "John Davis",
        phone: "(555) 567-8901",
        email: "john.davis@email.com",
      },
      condition: "Cardiac rehabilitation",
      symptoms: "Post-heart attack exercise monitoring, medication review",
      service_type: "Cardiac Care",
      appointment_date: "2024-07-06",
      appointment_time: "10:30",
      status: "Confirmed",
      priority: "High",
      nursing_service_id: "ns-004",
      doctor: {
        id: "d4",
        name: "Dr. Anna Martinez",
        specialization: "Cardiologist",
      },
    },
    {
      id: "a5",
      patient: {
        id: "p5",
        name: "Sophia Lee",
        phone: "(555) 678-9012",
        email: "sophia.lee@email.com",
      },
      condition: "Pediatric fever",
      symptoms: "High fever, sore throat, monitoring hydration and medication",
      service_type: "Pediatric Nursing",
      appointment_date: "2024-07-06",
      appointment_time: "15:00",
      status: "Pending",
      priority: "Urgent",
      nursing_service_id: "ns-005",
      doctor: {
        id: "d5",
        name: "Dr. Kevin Brown",
        specialization: "Pediatrician",
      },
    },
    {
      id: "a6",
      patient: {
        id: "p6",
        name: "James Miller",
        phone: "(555) 789-0123",
        email: "james.miller@email.com",
      },
      condition: "Post-stroke therapy",
      symptoms: "Mobility exercises, speech therapy support",
      service_type: "Rehabilitation Nursing",
      appointment_date: "2024-07-07",
      appointment_time: "11:00",
      status: "Confirmed",
      priority: "Medium",
      nursing_service_id: "ns-006",
      doctor: {
        id: "d6",
        name: "Dr. Olivia Carter",
        specialization: "Neurologist",
      },
    },
    {
      id: "a7",
      patient: {
        id: "p7",
        name: "William Scott",
        phone: "(555) 890-1234",
        email: "william.scott@email.com",
      },
      condition: "Chronic obstructive pulmonary disease",
      symptoms: "Shortness of breath, requires oxygen monitoring",
      service_type: "Respiratory Care",
      appointment_date: "2024-07-07",
      appointment_time: "13:00",
      status: "Cancelled",
      priority: "High",
      nursing_service_id: "ns-007",
      doctor: {
        id: "d7",
        name: "Dr. Daniel Garcia",
        specialization: "Pulmonologist",
      },
    },
    {
      id: "a8",
      patient: {
        id: "p8",
        name: "Isabella Martinez",
        phone: "(555) 901-2345",
        email: "isabella.martinez@email.com",
      },
      condition: "Elderly fall injury",
      symptoms: "Hip pain after fall, mobility support, wound dressing",
      service_type: "Elderly Care",
      appointment_date: "2024-07-08",
      appointment_time: "16:30",
      status: "Confirmed",
      priority: "Urgent",
      nursing_service_id: "ns-008",
      doctor: {
        id: "d8",
        name: "Dr. Richard Evans",
        specialization: "Geriatric Specialist",
      },
    },
    {
      id: "a9",
      patient: {
        id: "p9",
        name: "David Harris",
        phone: "(555) 012-3456",
        email: "david.harris@email.com",
      },
      condition: "Asthma monitoring",
      symptoms: "Frequent wheezing and shortness of breath, inhaler management",
      service_type: "Respiratory Care",
      appointment_date: "2024-07-08",
      appointment_time: "09:15",
      status: "Pending",
      priority: "Medium",
      nursing_service_id: "ns-009",
      doctor: {
        id: "d9",
        name: "Dr. Angela White",
        specialization: "Pulmonologist",
      },
    },
    {
      id: "a10",
      patient: {
        id: "p10",
        name: "Olivia Brown",
        phone: "(555) 111-2222",
        email: "olivia.brown@email.com",
      },
      condition: "Pregnancy check-up",
      symptoms: "Routine prenatal monitoring, blood pressure check, ultrasound",
      service_type: "Maternity Care",
      appointment_date: "2024-07-09",
      appointment_time: "11:45",
      status: "Confirmed",
      priority: "High",
      nursing_service_id: "ns-010",
      doctor: {
        id: "d10",
        name: "Dr. Steven Hall",
        specialization: "Obstetrician",
      },
    },
    {
      id: "a11",
      patient: {
        id: "p11",
        name: "Ethan Wilson",
        phone: "(555) 222-3333",
        email: "ethan.wilson@email.com",
      },
      condition: "IV therapy",
      symptoms: "Dehydration and vitamin deficiency, needs IV fluids",
      service_type: "IV Therapy",
      appointment_date: "2024-07-09",
      appointment_time: "13:30",
      status: "Confirmed",
      priority: "Medium",
      nursing_service_id: "ns-011",
      doctor: {
        id: "d11",
        name: "Dr. Laura Adams",
        specialization: "General Physician",
      },
    },
    {
      id: "a12",
      patient: {
        id: "p12",
        name: "Charlotte Taylor",
        phone: "(555) 333-4444",
        email: "charlotte.taylor@email.com",
      },
      condition: "Chemotherapy support",
      symptoms: "Nausea, weakness, needs monitoring during treatment",
      service_type: "Oncology Nursing",
      appointment_date: "2024-07-10",
      appointment_time: "10:00",
      status: "Pending",
      priority: "High",
      nursing_service_id: "ns-012",
      doctor: {
        id: "d12",
        name: "Dr. Benjamin Clark",
        specialization: "Oncologist",
      },
    },
    {
      id: "a13",
      patient: {
        id: "p13",
        name: "Mason King",
        phone: "(555) 444-5555",
        email: "mason.king@email.com",
      },
      condition: "Dialysis care",
      symptoms: "End-stage renal disease, requires dialysis monitoring",
      service_type: "Renal Care",
      appointment_date: "2024-07-10",
      appointment_time: "14:30",
      status: "Confirmed",
      priority: "Urgent",
      nursing_service_id: "ns-013",
      doctor: {
        id: "d13",
        name: "Dr. Patricia Lewis",
        specialization: "Nephrologist",
      },
    },
    {
      id: "a14",
      patient: {
        id: "p14",
        name: "Amelia Moore",
        phone: "(555) 555-6666",
        email: "amelia.moore@email.com",
      },
      condition: "Migraine treatment",
      symptoms: "Severe headache, nausea, light sensitivity",
      service_type: "Neurology Nursing",
      appointment_date: "2024-07-11",
      appointment_time: "09:45",
      status: "Pending",
      priority: "Medium",
      nursing_service_id: "ns-014",
      doctor: {
        id: "d14",
        name: "Dr. Matthew Walker",
        specialization: "Neurologist",
      },
    },
    {
      id: "a15",
      patient: {
        id: "p15",
        name: "Alexander Young",
        phone: "(555) 666-7777",
        email: "alexander.young@email.com",
      },
      condition: "Hypertension monitoring",
      symptoms: "High blood pressure, dizziness, fatigue",
      service_type: "General Nursing",
      appointment_date: "2024-07-11",
      appointment_time: "12:00",
      status: "Confirmed",
      priority: "Medium",
      nursing_service_id: "ns-015",
      doctor: {
        id: "d15",
        name: "Dr. Natalie Perez",
        specialization: "General Physician",
      },
    },
    {
      id: "a16",
      patient: {
        id: "p16",
        name: "Harper Martinez",
        phone: "(555) 777-8888",
        email: "harper.martinez@email.com",
      },
      condition: "Arthritis pain management",
      symptoms: "Joint stiffness, mobility challenges, pain management",
      service_type: "Orthopedic Nursing",
      appointment_date: "2024-07-12",
      appointment_time: "10:15",
      status: "Cancelled",
      priority: "Low",
      nursing_service_id: "ns-016",
      doctor: {
        id: "d16",
        name: "Dr. Samuel Rivera",
        specialization: "Orthopedic Specialist",
      },
    },
    {
      id: "a17",
      patient: {
        id: "p17",
        name: "Evelyn Gonzalez",
        phone: "(555) 888-9999",
        email: "evelyn.gonzalez@email.com",
      },
      condition: "Depression follow-up",
      symptoms: "Mood swings, low energy, sleep issues",
      service_type: "Mental Health Nursing",
      appointment_date: "2024-07-12",
      appointment_time: "14:00",
      status: "Confirmed",
      priority: "High",
      nursing_service_id: "ns-017",
      doctor: {
        id: "d17",
        name: "Dr. Christopher Martinez",
        specialization: "Psychiatrist",
      },
    },
    {
      id: "a18",
      patient: {
        id: "p18",
        name: "Logan Perez",
        phone: "(555) 999-0000",
        email: "logan.perez@email.com",
      },
      condition: "Allergy testing",
      symptoms: "Seasonal allergies, itchy eyes, sneezing, nasal congestion",
      service_type: "Allergy Care",
      appointment_date: "2024-07-13",
      appointment_time: "09:30",
      status: "Pending",
      priority: "Medium",
      nursing_service_id: "ns-018",
      doctor: {
        id: "d18",
        name: "Dr. Anthony Scott",
        specialization: "Allergist",
      },
    },
    {
      id: "a19",
      patient: {
        id: "p19",
        name: "Mia Sanchez",
        phone: "(555) 000-1111",
        email: "mia.sanchez@email.com",
      },
      condition: "Thyroid disorder",
      symptoms: "Fatigue, weight gain, requires hormone monitoring",
      service_type: "Endocrine Care",
      appointment_date: "2024-07-13",
      appointment_time: "11:15",
      status: "Confirmed",
      priority: "Medium",
      nursing_service_id: "ns-019",
      doctor: {
        id: "d19",
        name: "Dr. Victoria Brooks",
        specialization: "Endocrinologist",
      },
    },
    {
      id: "a20",
      patient: {
        id: "p20",
        name: "Noah Clark",
        phone: "(555) 111-0000",
        email: "noah.clark@email.com",
      },
      condition: "Skin rash treatment",
      symptoms: "Red itchy rash on arms, requires topical medication",
      service_type: "Dermatology Nursing",
      appointment_date: "2024-07-14",
      appointment_time: "13:45",
      status: "Confirmed",
      priority: "Low",
      nursing_service_id: "ns-020",
      doctor: {
        id: "d20",
        name: "Dr. Brian Mitchell",
        specialization: "Dermatologist",
      },
    },
  ],
  []
);

  const [rows, setRows] = useState<UpdatedAppointment[]>(initialData);

  const activeFiltersCount = useMemo(() => {
    let c = 0;
    if (searchTerm) c++;
    if (statusFilter !== "All") c++;
    if (priorityFilter !== "All") c++;
    if (serviceTypeFilter !== "All") c++;
    if (dateFromFilter) c++;
    if (dateToFilter) c++;
    return c;
  }, [
    searchTerm,
    statusFilter,
    priorityFilter,
    serviceTypeFilter,
    dateFromFilter,
    dateToFilter,
  ]);

  const onExportCSV = () => {
    const headers = [
      "id",
      "patient",
      "phone",
      "email",
      "service",
      "condition",
      "symptoms",
      "date",
      "time",
      "status",
      "priority",
      "doctor",
      "specialization",
    ];
    const lines = rows.map((r) =>
      [
        r.id,
        r.patient.name,
        r.patient.phone,
        r.patient.email,
        r.service_type,
        r.condition,
        r.symptoms,
        r.appointment_date,
        r.appointment_time,
        r.status,
        r.priority,
        r.doctor.name,
        r.doctor.specialization,
      ].join(",")
    );
    const csv = headers.join(",") + "\n" + lines.join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "appointments.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  const onClearFilters = () => {
    setSearchTerm("");
    setStatusFilter("All");
    setPriorityFilter("All");
    setServiceTypeFilter("All");
    setDateFromFilter("");
    setDateToFilter("");
  };

  // Handle confirm appointment
  const handleConfirmAppointment = (appointmentId: string) => {
    setRows(prev => prev.map(row => 
      row.id === appointmentId 
        ? { ...row, status: "Confirmed" as Appointment["status"] }
        : row
    ));
  };

  // Handle cancel appointment
  const handleCancelAppointment = (appointmentId: string) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      setRows(prev => prev.map(row => 
        row.id === appointmentId 
          ? { ...row, status: "Cancelled" as Appointment["status"] }
          : row
      ));
    }
  };

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (searchTerm) {
        const s = searchTerm.toLowerCase();
        const hit =
          r.patient.name.toLowerCase().includes(s) ||
          r.patient.id.toLowerCase().includes(s) ||
          r.doctor.name.toLowerCase().includes(s);
        if (!hit) return false;
      }
      if (statusFilter !== "All" && r.status !== statusFilter) return false;
      if (priorityFilter !== "All" && r.priority !== priorityFilter) return false;
      if (serviceTypeFilter !== "All" && r.service_type !== serviceTypeFilter)
        return false;
      if (dateFromFilter && r.appointment_date < dateFromFilter) return false;
      if (dateToFilter && r.appointment_date > dateToFilter) return false;
      return true;
    });
  }, [
    rows,
    searchTerm,
    statusFilter,
    priorityFilter,
    serviceTypeFilter,
    dateFromFilter,
    dateToFilter,
  ]);

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-6 shadow-lg mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="px-3 h-10 rounded-lg bg-white/20 hover:bg-white/30 text-white"
            >
              ← Back
            </button>
            <div>
              <h1 className="text-2xl font-bold">Appointment System</h1>
              <p className="text-blue-100 text-sm">Patient Appointments with Doctors</p>
            </div>
          </div>
          <p className="text-blue-100">
            Welcome, <span className="font-medium">{provider?.email}</span>
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 justify-end mb-6">
          <button className="inline-flex items-center gap-2 px-3 h-10 rounded-lg bg-violet-600 text-white hover:bg-violet-700 shadow-sm">
            📷 QR Scan
          </button>
          <button
            onClick={onExportCSV}
            className="inline-flex items-center gap-2 px-3 h-10 rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm"
          >
            ⬇ Download
          </button>
          <button
            onClick={() => setAddOpen(true)}
            className="inline-flex items-center gap-2 px-3 h-10 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-sm"
          >
            ➕ Add Appointment
          </button>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl border shadow-sm p-4 mb-6">
          <AppointmentFilters
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            statusFilter={statusFilter}
            onStatusFilterChange={setStatusFilter}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={setPriorityFilter}
            serviceTypeFilter={serviceTypeFilter}
            onServiceTypeFilterChange={setServiceTypeFilter}
            dateFromFilter={dateFromFilter}
            onDateFromChange={setDateFromFilter}
            dateToFilter={dateToFilter}
            onDateToChange={setDateToFilter}
            onExportCSV={onExportCSV}
            onClearFilters={onClearFilters}
            activeFiltersCount={activeFiltersCount}
          />
        </div>

        {/* Count */}
        <p className="text-slate-600 mb-3">
          Showing{" "}
          <span className="font-medium text-blue-600">{filtered.length}</span>{" "}
          appointments
        </p>

        {/* Table */}
        <div className="bg-white rounded-xl border shadow-md overflow-hidden">
          <div className="w-full overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="px-4 py-3">Patient & Contact</th>
                  <th className="px-4 py-3">Symptoms & Condition</th>
                  <th className="px-4 py-3">Date & Time</th>
                  <th className="px-4 py-3">Doctor</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 transition">
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-800">
                        {row.patient.name}
                      </div>
                      <div className="text-xs text-slate-500 flex gap-2">
                        📞 {row.patient.phone}
                        <span>✉ {row.patient.email}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 max-w-xs">
                      <div className="font-medium text-slate-800 mb-1">{row.condition}</div>
                      <div className="text-xs text-slate-600 leading-relaxed">
                        {row.symptoms}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-800 font-medium">
                        {new Date(row.appointment_date).toLocaleDateString()}
                      </div>
                      <div className="text-sm text-slate-600">
                        {row.appointment_time}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-800">
                        {row.doctor.name}
                      </div>
                      <div className="text-xs text-slate-500">
                        {row.doctor.specialization}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full 
                        ${
                          row.priority === "Urgent"
                            ? "bg-red-100 text-red-700"
                            : row.priority === "High"
                            ? "bg-yellow-100 text-yellow-700"
                            : row.priority === "Medium"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {row.priority}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex items-center px-2 py-1 text-xs font-medium rounded-full 
                        ${
                          row.status === "Confirmed"
                            ? "bg-blue-100 text-blue-700"
                            : row.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : row.status === "Completed"
                            ? "bg-emerald-100 text-emerald-700"
                            : row.status === "Cancelled"
                            ? "bg-red-100 text-red-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        {row.status === "Pending" && (
                          <>
                            <button
                              onClick={() => handleConfirmAppointment(row.id)}
                              className="px-2 py-1 text-xs bg-green-100 text-green-700 hover:bg-green-200 rounded-md transition-colors"
                              title="Confirm Appointment"
                            >
                              ✓ Confirm
                            </button>
                            <button
                              onClick={() => handleCancelAppointment(row.id)}
                              className="px-2 py-1 text-xs bg-red-100 text-red-700 hover:bg-red-200 rounded-md transition-colors"
                              title="Cancel Appointment"
                            >
                              ✗ Cancel
                            </button>
                          </>
                        )}
                        {row.status === "Confirmed" && (
                          <button
                            onClick={() => handleCancelAppointment(row.id)}
                            className="px-2 py-1 text-xs bg-red-100 text-red-700 hover:bg-red-200 rounded-md transition-colors"
                            title="Cancel Appointment"
                          >
                            ✗ Cancel
                          </button>
                        )}
                        {row.status === "Cancelled" && (
                          <span className="px-2 py-1 text-xs text-slate-500">
                            Cancelled
                          </span>
                        )}
                        {row.status === "Completed" && (
                          <span className="px-2 py-1 text-xs text-emerald-600">
                            Completed
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Appointment Dialog */}
      <AddAppointmentDialog
        open={addOpen}
        onOpenChange={setAddOpen}
        onAdd={(apt) => setRows((prev) => [apt as UpdatedAppointment, ...prev])}
      />
    </div>
  );
};

export default AppointmentsPage;