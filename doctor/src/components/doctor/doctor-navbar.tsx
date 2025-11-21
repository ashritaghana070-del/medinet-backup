import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Stethoscope, Heart } from 'lucide-react';

function MedinetIcon() {
  return (
    <svg
      className="h-20 w-20 transition-all duration-500 hover:scale-110 hover:drop-shadow-2xl cursor-pointer"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Primary gradient */}
        <linearGradient id="modernHeartGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563eb" /> {/* Welify blue */}
          <stop offset="50%" stopColor="#0ea5e9" /> {/* MediNet teal */}
          <stop offset="100%" stopColor="#10b981" /> {/* Health green */}
        </linearGradient>

        {/* Glow filter */}
        <filter id="modernGlow">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#0ea5e9" floodOpacity="0.6" />
          <feDropShadow dx="0" dy="0" stdDeviation="8" floodColor="#10b981" floodOpacity="0.3" />
        </filter>

        {/* Medical cross pattern */}
        <pattern id="medicalPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <rect width="20" height="20" fill="transparent" />
          <path d="M10 5 L10 15 M5 10 L15 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.1" />
        </pattern>
      </defs>

      {/* Background pattern */}
      <rect width="100" height="100" fill="url(#medicalPattern)" opacity="0.25" />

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
      <circle cx="32" cy="50" r="2.5" fill="url(#accentGradient)" className="node-pulse" />
      <circle cx="65" cy="43" r="2.5" fill="url(#accentGradient)" className="node-pulse" />
      <circle cx="82" cy="46" r="3" fill="url(#accentGradient)" className="node-pulse" />

      {/* Pulse dots */}
      <circle cx="40" cy="35" r="1.5" fill="#10b981" className="pulse-dot-1" />
      <circle cx="45" cy="32" r="1.2" fill="#10b981" className="pulse-dot-2" />
      <circle cx="50" cy="30" r="1" fill="#10b981" className="pulse-dot-3" />

      {/* Floating particles - reduced red particle */}
      <circle cx="25" cy="48" r="1.2" fill="#f59e0b" className="floating-particle-1" />
      <circle cx="75" cy="52" r="1" fill="#0ea5e9" className="floating-particle-2" />
      <circle cx="50" cy="25" r="0.4" fill="#ef4444" className="floating-particle-3" opacity="0.6" />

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




const DoctorNavbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActivePath = (path: string) => location.pathname === path;

  const navLinkClasses = (path: string) =>
    isActivePath(path)
      ? 'text-wellify-600 hover:text-wellify-700 transition-colors duration-300 border-b-2 border-wellify-600 px-3 py-2 rounded-md text-sm font-medium'
      : 'text-gray-700 hover:text-wellify-600 transition-colors duration-300 px-3 py-2 rounded-md text-sm font-medium';

  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/80 shadow-sm border-b border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
         <div className="flex items-center">
               <Link to="/" className="flex items-center" aria-label="MediNet+ Home">
                 <MedinetIcon/>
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
         

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center space-x-4">
            <Link to="/doctor-landing" className={navLinkClasses('/doctor-landing')}>Home</Link>
            <Link to="/Appointments-Recive" className={navLinkClasses('/Appointments-Recive')}>Appointments</Link>
            <Link to="/doctor-services" className={navLinkClasses('/doctor-services')}>Services</Link>
            <Link to="/doctor-about" className={navLinkClasses('/doctor-about')}>About</Link>
           
            <Link to="/doctor-profile" className={navLinkClasses('/doctor-profile')}>Profile</Link>
          </nav>

          {/* Doctor Badge */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex-shrink-0 flex items-center justify-center h-10 w-10 rounded-full bg-accent-100 text-accent-600">
              <Stethoscope className="h-5 w-5" />
            </div>
            <p className="text-sm font-medium text-gray-700">Doctor Portal</p>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-wellify-600 focus:outline-none"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-2 space-y-1">
            <Link to="/doctor-landing" className={navLinkClasses('/doctor/landing')}>Home</Link>
            <Link to="/doctor-services" className={navLinkClasses('/doctor-services')}>Services</Link>
            <Link to="/doctor-about" className={navLinkClasses('/doctor-about')}>About</Link>
            <Link to="/doctor-contact" className={navLinkClasses('/doctor-contact')}>Contact</Link>
            <Link to="/doctor-learning" className={navLinkClasses('/doctor-learning')}>Learning</Link>
            <Link to="/doctor-profile" className={navLinkClasses('/doctor-profile')}>Profile</Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default DoctorNavbar;
