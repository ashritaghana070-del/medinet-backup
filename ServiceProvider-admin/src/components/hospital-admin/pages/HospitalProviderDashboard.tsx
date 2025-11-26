
import React, { useState, useEffect } from "react";
import { useServiceAuth } from "../../../pages/ServiceAuthProvider.tsx"; 
import { useNavigate, NavLink } from "react-router-dom";
import { Home, CalendarDays, Building2, Settings, LogOut } from "lucide-react";

const HospitalProviderDashboard = () => {
  const { provider, logout } = useServiceAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1000);
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/service-provider/login");
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-indigo-900 flex items-center justify-center text-white">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-400 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white">
      {/* Sidebar */}
      <aside
        className={`${
          sidebarOpen ? "w-64" : "w-20"
        } bg-black/40 backdrop-blur-xl border-r border-slate-800 flex flex-col transition-all duration-300`}
      >
        {/* Sidebar Header */}
        <div className="h-16 flex items-center px-4 border-b border-slate-800 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center text-emerald-400 font-bold">
              {provider?.organizationName?.slice(0, 2).toUpperCase()}
            </div>
            {sidebarOpen && (
              <p className="text-sm font-medium truncate text-slate-200">
                {provider?.organizationName}
              </p>
            )}
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-slate-400 hover:text-white"
          >
            {sidebarOpen ? "⟨" : "⟩"}
          </button>
        </div>

        {/* Sidebar Nav */}
        <nav className="p-2 space-y-1 text-slate-300">
          <NavLink
            to="/service-provider-dashboard"
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <Home className="h-5 w-5" />
            {sidebarOpen && "Dashboard"}
          </NavLink>

          <NavLink
            to={`/service-provider/${provider?.id}/appointments`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <CalendarDays className="h-5 w-5" />
            {sidebarOpen && "Appointments"}
          </NavLink>

          <NavLink
            to={`/service-provider/${provider?.id}/departments`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <Building2 className="h-5 w-5" />
            {sidebarOpen && "Departments"}
          </NavLink>
          
          <NavLink
            to={`/service-provider/${provider?.id}/queue-system`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <Building2 className="h-5 w-5" />
            {sidebarOpen && "Queue System"}
          </NavLink>

          <NavLink
            to={`/service-provider/${provider?.id}/accounts`}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg transition hover:bg-slate-800 ${
                isActive ? "bg-slate-800 text-emerald-400" : ""
              }`
            }
          >
            <Settings className="h-5 w-5" />
            {sidebarOpen && "Accounts"}
          </NavLink>
        </nav>

        {/* Sidebar Footer */}
        <div className="mt-auto p-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-rose-600/20 text-rose-400 transition"
          >
            <LogOut className="h-5 w-5" />
            {sidebarOpen && "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Dashboard */}
      <div className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
            Dashboard
          </h1>
          <p className="text-slate-400">Welcome, {provider?.email}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-8">
          <div className="p-6 bg-slate-800/60 backdrop-blur-xl rounded-2xl shadow hover:scale-105 transition">
            <p className="text-sm text-slate-400">Total</p>
            <h2 className="text-2xl font-bold">8</h2>
          </div>
          <div className="p-6 bg-yellow-500/20 text-yellow-400 rounded-2xl shadow hover:scale-105 transition">
            <p className="text-sm">Pending</p>
            <h2 className="text-2xl font-bold">3</h2>
          </div>
          <div className="p-6 bg-emerald-500/20 text-emerald-400 rounded-2xl shadow hover:scale-105 transition">
            <p className="text-sm">Completed</p>
            <h2 className="text-2xl font-bold">1</h2>
          </div>
          <div className="p-6 bg-indigo-500/20 text-indigo-400 rounded-2xl shadow hover:scale-105 transition">
            <p className="text-sm">Confirmed</p>
            <h2 className="text-2xl font-bold">3</h2>
          </div>
          <div className="p-6 bg-rose-500/20 text-rose-400 rounded-2xl shadow hover:scale-105 transition">
            <p className="text-sm">Urgent</p>
            <h2 className="text-2xl font-bold">1</h2>
          </div>
        </div>

        {/* Charts & Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="p-6 bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow">
            {/* Replace with <RevenueChart /> */}
            <h2 className="text-lg font-semibold mb-4">Revenue Flow</h2>
            <div className="h-48 flex items-center justify-center text-slate-400">
              [Chart Placeholder]
            </div>
          </div>

          <div className="p-6 bg-slate-800/50 backdrop-blur-xl rounded-2xl shadow">
            <h2 className="text-lg font-semibold mb-4">Recent Transactions</h2>
            <ul className="space-y-3">
              <li className="flex justify-between text-slate-300">
                <span>Consultation</span>
                <span className="text-emerald-400">+$220</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>Lab Test</span>
                <span className="text-rose-400">-$120</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>Medicine</span>
                <span className="text-rose-400">-$90</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HospitalProviderDashboard;
