import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

import {
  Menu,
  BriefcaseMedical,
  X,
  UserCircle,
  LogIn,
  ShieldCheck,
  AlertCircle,
  TestTube,
  Ruler,
  Baby,
  Upload,
  ScanLine,
  MessageCircle,
  Stethoscope,
  Calendar,
  Droplets,
  Scissors,
  Building,
  BookOpen,
  Bell,
  ScrollText,
  Worm,
  ClipboardList,
  Building2,
  ChevronDown,
  ChevronUp,
  Wrench,
} from "lucide-react";
import { Button } from "../../ui/button";

function MedinetIcon() {
  return (
    <svg
      className="h-20 w-20 transition-all duration-500 hover:scale-110 hover:drop-shadow-2xl cursor-pointer"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Primary gradient */}
        <linearGradient
          id="modernHeartGradient"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#2563eb" /> {/* Welify blue */}
          <stop offset="50%" stopColor="#0ea5e9" /> {/* MediNet teal */}
          <stop offset="100%" stopColor="#10b981" /> {/* Health green */}
        </linearGradient>

        {/* Glow filter */}
        <filter id="modernGlow">
          <feDropShadow
            dx="0"
            dy="2"
            stdDeviation="4"
            floodColor="#0ea5e9"
            floodOpacity="0.6"
          />
          <feDropShadow
            dx="0"
            dy="0"
            stdDeviation="8"
            floodColor="#10b981"
            floodOpacity="0.3"
          />
        </filter>

        {/* Medical cross pattern */}
        <pattern
          id="medicalPattern"
          x="0"
          y="0"
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <rect width="20" height="20" fill="transparent" />
          <path
            d="M10 5 L10 15 M5 10 L15 10"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            opacity="0.1"
          />
        </pattern>
      </defs>

      {/* Background pattern */}
      <rect
        width="100"
        height="100"
        fill="url(#medicalPattern)"
        opacity="0.25"
      />

      {/* Heart shape */}
      <path
        d="M50 88C22 65 8 47 22 28C32 13 48 18 50 32C52 18 68 13 78 28C92 47 78 65 50 88Z"
        fill="url(#modernHeartGradient)"
        filter="url(#modernGlow)"
        className="heart-pulse"
        stroke="#1e40af"
        strokeWidth="0.6"
      />

      {/* ECG pulse line */}
      <path
        d="M18 50 H32 Q35 50 35 47 L38 42 Q40 40 42 42 L48 58 Q50 60 52 58 L58 38 Q60 36 62 38 L65 43 Q68 46 71 46 H82"
        stroke="white"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        className="modern-pulse-line"
      />

      {/* Circuit nodes */}
      <circle
        cx="32"
        cy="50"
        r="2.5"
        fill="url(#accentGradient)"
        className="node-pulse"
      />
      <circle
        cx="65"
        cy="43"
        r="2.5"
        fill="url(#accentGradient)"
        className="node-pulse"
      />
      <circle
        cx="82"
        cy="46"
        r="3"
        fill="url(#accentGradient)"
        className="node-pulse"
      />

      {/* Pulse dots */}
      <circle cx="40" cy="35" r="1.5" fill="#10b981" className="pulse-dot-1" />
      <circle cx="45" cy="32" r="1.2" fill="#10b981" className="pulse-dot-2" />
      <circle cx="50" cy="30" r="1" fill="#10b981" className="pulse-dot-3" />

      {/* Floating particles - reduced red particle */}
      <circle
        cx="25"
        cy="48"
        r="1.2"
        fill="#f59e0b"
        className="floating-particle-1"
      />
      <circle
        cx="75"
        cy="52"
        r="1"
        fill="#0ea5e9"
        className="floating-particle-2"
      />
      <circle
        cx="50"
        cy="25"
        r="0.4"
        fill="#ef4444"
        className="floating-particle-3"
        opacity="0.6"
      />

      {/* Data flow */}
      <path
        d="M30 70 Q40 75 50 70 Q60 65 70 70"
        stroke="#f59e0b"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
        className="data-flow"
      />

      <style>{`
        /* Heart breathing */
        .heart-pulse {
          animation: heartBreath 3s infinite ease-in-out;
          transform-origin: center;
        }
        @keyframes heartBreath {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.04); opacity: 0.92; }
        }

        /* ECG flowing line */
        .modern-pulse-line {
          stroke-dasharray: 200;
          stroke-dashoffset: 200;
          animation: ecgFlow 2.8s infinite linear;
          filter: drop-shadow(0 0 2px rgba(14,165,233,0.7));
        }
        @keyframes ecgFlow {
          to { stroke-dashoffset: -200; }
        }

        /* Node glow */
        .node-pulse {
          animation: nodeGlow 2.5s infinite ease-in-out;
          filter: drop-shadow(0 0 3px rgba(245,158,11,0.8));
        }
        @keyframes nodeGlow {
          0%, 100% { r: 2.5; opacity: 0.7; }
          50% { r: 3.2; opacity: 1; }
        }

        /* Pulse dots */
        .pulse-dot-1 { animation: pulseDot 1.5s infinite ease-in-out 0s; }
        .pulse-dot-2 { animation: pulseDot 1.5s infinite ease-in-out 0.3s; }
        .pulse-dot-3 { animation: pulseDot 1.5s infinite ease-in-out 0.6s; }
        @keyframes pulseDot {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }

        /* Floating particles drift - reduced red particle animation */
        .floating-particle-1 { animation: drift1 6s infinite ease-in-out; }
        .floating-particle-2 { animation: drift2 5s infinite ease-in-out; }
        .floating-particle-3 { animation: drift3 5.5s infinite ease-in-out; }

        @keyframes drift1 {
          0%, 100% { transform: translate(0,0); opacity: 0.5; }
          50% { transform: translate(-2px,-3px); opacity: 0.9; }
        }
        @keyframes drift2 {
          0%, 100% { transform: translate(0,0); opacity: 0.4; }
          50% { transform: translate(3px,2px); opacity: 0.85; }
        }
        @keyframes drift3 {
          0%, 100% { transform: translate(0,0); opacity: 0.2; }
          50% { transform: translate(-2px,2px); opacity: 0.4; }
        }

        /* Data flow */
        .data-flow {
          stroke-dasharray: 60;
          stroke-dashoffset: 60;
          animation: flowLine 3.5s infinite linear;
        }
        @keyframes flowLine {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </svg>
  );
}

interface DropdownItem {
  to: string;
  icon: React.ElementType;
  text: string;
}

interface MobileDropdownProps {
  title: string;
  items: DropdownItem[];
  onClose: () => void;
}

const MobileDropdown: React.FC<MobileDropdownProps> = ({
  title,
  items,
  onClose,
}) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex justify-between items-center px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:bg-wellify-50 hover:text-wellify-600 transition-colors duration-200"
      >
        <span>{title}</span>
        {open ? (
          <ChevronUp className="w-4 h-4" />
        ) : (
          <ChevronDown className="w-4 h-4" />
        )}
      </button>
      {open && (
        <div className="pl-4 space-y-1 mt-1">
          {items.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="flex items-center px-3 py-2 rounded-md text-sm font-medium text-gray-600 hover:bg-wellify-50 hover:text-wellify-600 transition-colors duration-200"
              onClick={onClose}
            >
              <item.icon className="w-4 h-4 mr-2 text-wellify-600" />
              {item.text}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [localToken, setLocalToken] = useState("");
  const location = useLocation();
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
    } else {
      document.body.style.overflow = "auto";
      document.body.style.position = "static";
    }

    return () => {
      document.body.style.overflow = "auto";
      document.body.style.position = "static";
    };
  }, [isMenuOpen]);

  const isActivePath = (path: string) => location.pathname === path;

  const navLinkClasses = (path: string) => {
    const baseClasses =
      "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300";
    return isActivePath(path)
      ? `${baseClasses} text-wellify-600 hover:text-wellify-700 border-b-2 border-wellify-600`
      : `${baseClasses} text-gray-700 hover:text-wellify-600`;
  };

  const mobileNavLinkClasses = (path: string) => {
    const baseClasses =
      "block px-3 py-2 rounded-md text-base font-medium transition-colors duration-300";
    return isActivePath(path)
      ? `${baseClasses} text-wellify-600 bg-wellify-50`
      : `${baseClasses} text-gray-700 hover:bg-wellify-50 hover:text-wellify-600`;
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/80 shadow-sm border-b border-gray-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link
                to="/home"
                className="flex items-center"
                aria-label="MediNet+ Home"
              >
                <MedinetIcon />
                <span className="ml-2 flex items-center">
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-green-400 to-blue-500 bg-clip-text text-transparent animate-gradient">
                    MediNet
                  </span>
                  <span className="text-5xl font-extrabold leading-none -ml-1 bg-gradient-to-r from-green-400 via-teal-400 to-blue-400 text-transparent bg-clip-text drop-shadow-lg animate-pulse">
                    +
                  </span>
                </span>
              </Link>
            </div>

            <nav className="hidden md:flex items-center space-x-1">
              <Link to="/home" className={navLinkClasses("/")}>
                Home
              </Link>
              <Link to="/services" className={navLinkClasses("/services")}>
                Services
              </Link>
              <Link
                to="/patient-profile"
                className={navLinkClasses("/profile") + " flex items-center"}
              >
                <UserCircle className="h-4 w-4 mr-1 text-wellify-600" />
                Profile
              </Link>

              <motion.button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="relative p-2 rounded-full focus:outline-none"
                whileTap={{ scale: 0.95 }}
                aria-label="Toggle menu"
              >
                <div className="relative w-8 h-8 flex items-center justify-center">
                  <motion.div
                    animate={isMenuOpen ? "open" : "closed"}
                    variants={{
                      closed: { rotate: 0 },
                      open: { rotate: 180 },
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    {isMenuOpen ? (
                      <X className="w-6 h-6 text-gray-700" />
                    ) : (
                      <Menu className="w-6 h-6 text-gray-700" />
                    )}
                  </motion.div>
                  {!isMenuOpen && (
                    <motion.span
                      className="absolute top-0 right-0 w-2 h-2 bg-gradient-to-r from-[#1A7FDA] to-[#22C55E] rounded-full shadow-sm"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  )}
                </div>
                <motion.span
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#1A7FDA] to-[#22C55E] opacity-0"
                  animate={isMenuOpen ? { opacity: 0 } : {}}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>
            </nav>

            <motion.button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden relative p-2 rounded-full focus:outline-none"
              whileTap={{ scale: 0.9 }}
              aria-label="Toggle menu"
            >
              <div className="relative w-8 h-8 flex items-center justify-center">
                <motion.div
                  animate={isMenuOpen ? "open" : "closed"}
                  variants={{
                    closed: { rotate: 0 },
                    open: { rotate: 180 },
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {isMenuOpen ? (
                    <X className="w-6 h-6 text-gray-700" />
                  ) : (
                    <Menu className="w-6 h-6 text-gray-700" />
                  )}
                </motion.div>

                {!isMenuOpen && (
                  <motion.span
                    className="absolute top-0 right-0 w-2 h-2 bg-gradient-to-r from-[#1A7FDA] to-[#22C55E] rounded-full shadow-sm"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </div>
            </motion.button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60]"
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setIsMenuOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 400 }}
              className="absolute right-0 top-0 h-full w-72 bg-white shadow-xl p-4 space-y-4 overflow-y-auto"
            >
              <div className="flex justify-between items-center border-b pb-2">
                <h2 className="text-xl font-semibold text-gray-800">Menu</h2>
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
                >
                  <X className="h-6 w-6 text-gray-600" />
                </button>
              </div>

              <div className="space-y-1">
                <Link
                  to="/pharmacy-new"
                  className={mobileNavLinkClasses("/pharmacy")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Pharmacy
                </Link>
                <Link
                  to="/insurance-portal"
                  className={mobileNavLinkClasses("/insurance")}
                  onClick={() => setIsMenuOpen(false)}
                >
                  Insurance
                </Link>
              </div>

              <div className="space-y-4 pt-2">
                <MobileDropdown
                  title="Health Tools"
                  items={[
                    {
                      to: "/emergency",
                      icon: AlertCircle,
                      text: "Emergency Services",
                    },
                    {
                      to: "/lab-test-booking",
                      icon: TestTube,
                      text: "Lab Test Booking",
                    },
                    {
                      to: "/bmi-calculator",
                      icon: Ruler,
                      text: "BMI Calculator",
                    },
                     {
                      to: "/menstrual-cycle-calculator",
                      icon: Baby,
                      text: "Menstrual Cycle Calculator",
                    },
                    {
                      to: "/Equipment-Rental-Page",
                      icon: BriefcaseMedical,
                      text: "EquipmentRental",
                    },
                  ]}
                  onClose={() => setIsMenuOpen(false)}
                />

                <MobileDropdown
                  title="Healthcare"
                  items={[
                    {
                      to: "/mental-health",
                      icon: MessageCircle,
                      text: "Mental Health",
                    },
                    {
                      to: "/doctor-finder",
                      icon: Stethoscope,
                      text: "Find a Doctor",
                    },
                    {
                      to: "/appointment-booking",
                      icon: Calendar,
                      text: "Appointment Book ",
                    },

                    {
                      to: "/clinic-info",
                      icon: Building2,
                      text: "Clinics",
                    },
                    {
                      to: "/hospital-info",
                      icon: Building,
                      text: "Hospitals",
                    },

                    {
                      to: "/blood-bank-success",
                      icon: Droplets,
                      text: "Blood Bank",
                    },
                    {
                      to: "/surgery",
                      icon: Scissors,
                      text: "Surgical Services",
                    },
                    {
                      to: "/nursing-facility",
                      icon: Building,
                      text: "Nursing Facilities",
                    },
                  ]}
                  onClose={() => setIsMenuOpen(false)}
                />

                <MobileDropdown
                  title="Resources"
                  items={[
                    {
                      to: "/health-blogs",
                      icon: BookOpen,
                      text: "Health Blogs",
                    },
                    { to: "/health-tips", icon: Bell, text: "Health Tips" },
                    {
                      to: "/health-library",
                      icon: ScrollText,
                      text: "Health Library",
                    },
                    { to: "/disease-info", icon: Worm, text: "Disease Info" },
                    {
                      to: "/diet-planner",
                      icon: ClipboardList,
                      text: "Diet Planner",
                    },
                  ]}
                  onClose={() => setIsMenuOpen(false)}
                />
              </div>
              {localStorage.getItem("token") ? (
                <div className="pt-4 border-t">
                  <Button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-wellify-600 to-accent-600 text-white hover:from-wellify-700 hover:to-accent-700 rounded-full shadow-md hover:shadow-lg transition-all duration-300" onClick={()=>{localStorage.removeItem("token");navigate("/login" )}}>
                    <LogIn className="h-4 w-4" />
                    logout
                  </Button>
                </div>
              ) : (
                <div className="pt-4 border-t">
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-wellify-600 to-accent-600 text-white hover:from-wellify-700 hover:to-accent-700 rounded-full shadow-md hover:shadow-lg transition-all duration-300">
                      <LogIn className="h-4 w-4" />
                      Login
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
