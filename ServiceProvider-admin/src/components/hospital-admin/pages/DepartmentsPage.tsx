

import React, { useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useServiceAuth } from "../../../pages/ServiceAuthProvider";
import {
  Building2,
  Activity,
  Stethoscope,
  HeartPulse,
  Baby,
  Microscope,
  Radiation,
  Syringe,
} from "lucide-react";

type Dept = {
  id: string;
  name: string;
  description: string;
  staff: number;
  patients: number;
  head: string;
  status: "Active" | "Inactive";
  color: string;
  Icon: React.ComponentType<{ className?: string }>;
};

const DepartmentsPage: React.FC = () => {
  const { adminId } = useParams<{ adminId: string }>();
  const { provider } = useServiceAuth();
  const navigate = useNavigate();

  // Mock data
  const initialDepartments: Dept[] = useMemo(
    () => [
      {
        id: "d1",
        name: "Cardiology",
        description: "Heart and cardiovascular care",
        staff: 15,
        patients: 45,
        head: "Dr. Sarah Johnson",
        status: "Active",
        color: "bg-rose-500/20 text-rose-400",
        Icon: HeartPulse,
      },
      {
        id: "d2",
        name: "Neurology",
        description: "Brain and nervous disorders",
        staff: 12,
        patients: 38,
        head: "Dr. Michael Chen",
        status: "Active",
        color: "bg-indigo-500/20 text-indigo-400",
        Icon: Activity,
      },
      {
        id: "d3",
        name: "Orthopedics",
        description: "Bones, joints, and muscles",
        staff: 18,
        patients: 67,
        head: "Dr. Emily Rodriguez",
        status: "Active",
        color: "bg-sky-500/20 text-sky-400",
        Icon: Stethoscope,
      },
      {
        id: "d4",
        name: "Pediatrics",
        description: "Children healthcare",
        staff: 14,
        patients: 89,
        head: "Dr. Lisa Thompson",
        status: "Active",
        color: "bg-amber-500/20 text-amber-400",
        Icon: Baby,
      },
      {
        id: "d5",
        name: "Emergency Medicine",
        description: "Urgent and critical care",
        staff: 25,
        patients: 120,
        head: "Dr. Robert Lee",
        status: "Active",
        color: "bg-purple-500/20 text-purple-400",
        Icon: Syringe,
      },
      {
        id: "d6",
        name: "General Surgery",
        description: "Surgical procedures",
        staff: 20,
        patients: 72,
        head: "Dr. Priya Nair",
        status: "Active",
        color: "bg-teal-500/20 text-teal-400",
        Icon: Building2,
      },
      {
        id: "d7",
        name: "Oncology",
        description: "Cancer care",
        staff: 16,
        patients: 54,
        head: "Dr. Ahmed Khan",
        status: "Active",
        color: "bg-emerald-500/20 text-emerald-400",
        Icon: Microscope,
      },
      {
        id: "d8",
        name: "Radiology",
        description: "Imaging and diagnostics",
        staff: 10,
        patients: 31,
        head: "Dr. Nina Patel",
        status: "Active",
        color: "bg-orange-500/20 text-orange-400",
        Icon: Radiation,
      },
    ],
    []
  );

  const [departments] = useState<Dept[]>(initialDepartments);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-[1200px] mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-2 sm:mb-0">
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 px-3 h-10 rounded-xl bg-slate-800/60 hover:bg-slate-700/60 transition"
            >
              ← Back
            </button>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Appointment System
              </h1>
              <p className="text-slate-100 text-sm">Departments</p>
            </div>
          </div>
          <p className="text-slate-200 text-sm">
            Welcome,{" "}
            <span className="font-medium text-emerald-300">
              {provider?.email}
            </span>
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-end mb-6">
          <button className="inline-flex items-center gap-2 px-5 h-12 rounded-xl bg-emerald-500/30 text-emerald-400 border border-emerald-400/30 hover:bg-emerald-500/50 transition font-medium shadow-md">
            + Add Department
          </button>
        </div>

        {/* Departments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((d) => (
            <div
              key={d.id}
              className="p-5 rounded-2xl bg-white/80 backdrop-blur-md border border-slate-200 shadow hover:scale-105 hover:shadow-xl transition duration-300"
            >
              {/* Top: Icon + Status */}
              <div className="flex items-start justify-between">
                <div
                  className={`h-12 w-12 rounded-xl flex items-center justify-center ${d.color} shadow-md`}
                >
                  <d.Icon className="h-6 w-6" />
                </div>
                <span className="text-xs font-semibold text-white bg-gradient-to-r from-emerald-400 to-cyan-400 px-3 py-1 rounded-full shadow-sm">
                  {d.status}
                </span>
              </div>

              {/* Department Info */}
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                {d.name}
              </h3>
              <p className="text-slate-700 text-sm mt-1">{d.description}</p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mt-5 text-sm">
                <div className="bg-slate-100 p-2 rounded-lg text-center shadow-sm">
                  <p className="text-slate-500">Staff</p>
                  <p className="font-semibold text-slate-900">{d.staff}</p>
                </div>
                <div className="bg-slate-100 p-2 rounded-lg text-center shadow-sm">
                  <p className="text-slate-500">Patients</p>
                  <p className="font-semibold text-slate-900">{d.patients}</p>
                </div>
                <div className="col-span-2 bg-slate-100 p-2 rounded-lg text-center shadow-sm mt-2">
                  <p className="text-slate-500">Head</p>
                  <p className="font-semibold text-slate-900">{d.head}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between mt-6">
                <button className="px-3 h-10 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition font-medium">
                  View Details
                </button>
                <div className="flex gap-2">
                  <button className="px-3 h-10 rounded-lg bg-indigo-500/30 text-indigo-700 hover:bg-indigo-500/50 transition font-medium">
                    Edit
                  </button>
                  <button className="px-3 h-10 rounded-lg bg-rose-500/30 text-rose-700 hover:bg-rose-500/50 transition font-medium">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DepartmentsPage;
