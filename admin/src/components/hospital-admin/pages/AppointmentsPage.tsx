


import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useServiceAuth } from "../../../pages/ServiceAuthProvider";
import AppointmentFilters from "../../hospital-admin/AppointmentFilters";
import AddAppointmentDialog from "../../hospital-admin/AddAppointmentDialog";
import type { Appointment, ServiceType } from "../types/appointment";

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

  // Mock data until API is hooked
  const initialData: Appointment[] = useMemo(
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
        service_type: "Wound Care",
        appointment_date: "2024-07-05",
        appointment_time: "14:00",
        status: "Confirmed",
        priority: "Urgent",
        nursing_service_id: "ns-001",
        assigned_staff: "Nurse Smith",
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
        service_type: "Post-Surgery Nursing",
        appointment_date: "2024-07-05",
        appointment_time: "09:00",
        status: "Confirmed",
        priority: "High",
        nursing_service_id: "ns-002",
        assigned_staff: "Nurse Johnson",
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
        service_type: "Medication Administration",
        appointment_date: "2024-07-06",
        appointment_time: "08:00",
        status: "Pending",
        priority: "Medium",
        nursing_service_id: "ns-003",
        assigned_staff: "Unassigned",
      },
    ],
    []
  );
  const [rows, setRows] = useState<Appointment[]>(initialData);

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
      "date",
      "time",
      "status",
      "priority",
      "assigned",
      "queue",
    ];
    const lines = rows.map((r) =>
      [
        r.id,
        r.patient.name,
        r.patient.phone,
        r.patient.email,
        r.service_type,
        r.condition,
        r.appointment_date,
        r.appointment_time,
        r.status,
        r.priority,
        r.assigned_staff ?? "",
        r.queue_number ?? "",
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

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      if (searchTerm) {
        const s = searchTerm.toLowerCase();
        const hit =
          r.patient.name.toLowerCase().includes(s) ||
          r.patient.id.toLowerCase().includes(s);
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
      <div className="max-w-[1200px] mx-auto">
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
              <p className="text-blue-100 text-sm">Patient Appointments</p>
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
                  <th className="px-4 py-3">Queue</th>
                  <th className="px-4 py-3">Patient & Contact</th>
                  <th className="px-4 py-3">Service & Condition</th>
                  <th className="px-4 py-3">Date & Time</th>
                  <th className="px-4 py-3">Priority</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Assigned Nurse</th>
                  <th className="px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50 transition">
                    <td className="px-4 py-3 text-slate-500">—</td>
                    <td className="px-4 py-3">
                      <div className="font-medium text-slate-800">
                        {row.patient.name}
                      </div>
                      <div className="text-xs text-slate-500 flex gap-2">
                        📞 {row.patient.phone}
                        <span>✉ {row.patient.email}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="text-slate-800">{row.service_type}</div>
                      <div className="text-xs text-slate-500">
                        {row.condition}
                      </div>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {new Date(row.appointment_date).toLocaleDateString()}{" "}
                      {row.appointment_time}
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
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {row.assigned_staff ?? "Unassigned"}
                    </td>
                    <td className="px-4 py-3">
                      <button className="px-2 py-1 text-slate-600 hover:bg-slate-100 rounded-md">
                        ⋮
                      </button>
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
        onAdd={(apt) => setRows((prev) => [apt, ...prev])}
      />
    </div>
  );
};

export default AppointmentsPage;
