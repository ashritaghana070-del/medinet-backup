import React from "react";
import {
  Home,
  CreditCard,
  FileText,
  DollarSign,
  HelpCircle,
  Shield,
} from "lucide-react";

type ActiveSection =
  | "dashboard"
  | "policies"
  | "claims"
  | "billing"
  | "support";

interface SidebarProps {
  activeSection: ActiveSection;
  onSectionChange: (section: ActiveSection) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSectionChange,
}) => {
  const navItems = [
    { icon: Home, label: "Dashboard", key: "dashboard" as ActiveSection },
    { icon: Shield, label: "My Policies", key: "policies" as ActiveSection },
    { icon: FileText, label: "Claims", key: "claims" as ActiveSection },
    { icon: DollarSign, label: "Billing", key: "billing" as ActiveSection },
    { icon: HelpCircle, label: "Support", key: "support" as ActiveSection },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-indigo-600 to-purple-700 text-white min-h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-indigo-500/30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-xl font-bold">
              MediNet<span className="text-3xl">+</span>
            </h1>
            <p className="text-indigo-200 text-sm">Insurance Portal</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.key}>
              <button
                onClick={() => onSectionChange(item.key)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeSection === item.key
                    ? "bg-white/20 text-white shadow-lg"
                    : "text-indigo-200 hover:bg-white/10 hover:text-white"
                }`}
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Quick Stats */}
      <div className="p-4 border-t border-indigo-500/30">
        <div className="bg-indigo-800/50 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Your Coverage</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-indigo-200">Active Policies</span>
              <span className="font-semibold">3</span>
            </div>
            <div className="flex justify-between">
              <span className="text-indigo-200">Total Coverage</span>
              <span className="font-semibold">₹25L</span>
            </div>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="p-4 border-t border-indigo-500/30">
        <div className="bg-indigo-800/50 rounded-xl p-4">
          <h3 className="font-semibold mb-2">Need Help?</h3>
          <p className="text-sm text-indigo-200 mb-3">24/7 customer support</p>
          <button
            onClick={() => onSectionChange("support")}
            className="w-full bg-white text-indigo-600 px-4 py-2 rounded-lg font-medium hover:bg-indigo-50 transition-colors"
          >
            Contact Us
          </button>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
