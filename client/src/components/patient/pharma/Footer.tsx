import React from 'react';
import { Heart, Mail, Phone, MapPin, Youtube, Twitter, Facebook, Instagram, Linkedin, Send, Download } from "lucide-react";
import { Button } from "../../../ui/button";
import { Input } from '../../../ui/input';
import NewsletterForm from "../../../ui/NewsletterForm";
import { Link } from 'react-router-dom';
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



const Footer = () => {
  return (
    <footer className="bg-muted text-muted-foreground py-12 md:py-16">
      <div className="container mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center" aria-label="MediNet+ Home">
                               <MedinetIcon/>
                               <span className="ml-2 flex items-center">
                              <span className="text-2xl font-bold bg-gradient-to-r from-[#1A7FDA] to-[#22C55E] bg-clip-text text-transparent">
                             MediNet
                           </span>
                           <span className="text-5xl font-extrabold leading-none -ml-1 bg-gradient-to-r from-green-500 via-teal-400 to-blue-500 text-transparent bg-clip-text drop-shadow-md">
                             +
                           </span>
                         </span>
                       </Link>
            <p className="text-sm">
              AI-driven solutions for patients, providers, and hospitals, transforming healthcare with technology.
            </p>
            <div className="flex space-x-3">
              {[Facebook, Twitter, Instagram, Linkedin, Youtube].map((Icon, index) => (
                <Link key={index} to="#" className="text-muted-foreground hover:text-primary transition-colors">
                  <Icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Services Section */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "AI Chatbot Support", href: "/services#chatbot" },
                { label: "Symptom Checker", href: "/services#symptom-checker" },
                { label: "Mental Health Services", href: "/services/mental-health" },
                { label: "Emergency Services", href: "/emergency" },
                { label: "Report Management", href: "/profile/patient#reports" },
                { label: "Insurance Claims", href: "/resources/insurance#claims" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              {[
                { label: "About Us", href: "/about" },
                { label: "Find Doctors", href: "/services/doctor-finder" },
                { label: "Hospitals & Clinics", href: "/healthcare/hospitals" },
                { label: "Blog", href: "/resources/blogs" },
                { label: "FAQs", href: "/support/faq" },
                { label: "Privacy Policy", href: "/legal/privacy" },
                { label: "Terms & Conditions", href: "/legal/terms" },
              ].map((item) => (
                <li key={item.label}>
                  <Link to={item.href} className="hover:text-primary transition-colors">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us & Newsletter */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground mb-4">Contact Us</h3>
            <address className="not-italic space-y-2 text-sm">
              <p className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 mt-0.5 shrink-0" />
                123 Health St, Wellness City, CA 90210
              </p>
              <p className="flex items-center">
                <Mail className="h-4 w-4 mr-2 shrink-0" />
                <a href="mailto:info@wellify.com" className="hover:text-primary transition-colors">info@wellify.com</a>
              </p>
              <p className="flex items-center">
                <Phone className="h-4 w-4 mr-2 shrink-0" />
                <a href="tel:+11234567890" className="hover:text-primary transition-colors">+1 (123) 456-7890</a>
              </p>
            </address>
            <div className="mt-6 pt-4 border-t border-border">
                 <h4 className="text-md font-semibold text-foreground mb-2">Stay in the loop!</h4>
                 <NewsletterForm />
            </div>
          </div>
        </div>
        
        {/* Enhanced Features Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-t border-border">
            <div>
                <h4 className="text-md font-semibold text-foreground mb-3">Download Our App</h4>
                <div className="flex space-x-3">
                    <Button variant="outline" className="bg-background hover:bg-accent" suppressHydrationWarning={true}>
                        <Download className="h-4 w-4 mr-2"/> Google Play
                    </Button>
                    <Button variant="outline" className="bg-background hover:bg-accent" suppressHydrationWarning={true}>
                        <Download className="h-4 w-4 mr-2"/> App Store
                    </Button>
                </div>
            </div>
            <div>
                <h4 className="text-md font-semibold text-foreground mb-3">Accessibility</h4>
                 <div className="flex space-x-3 text-sm">
                    <Link to="/accessibility#font" className="hover:text-primary">Font Size</Link>
                    <span>|</span>
                    <Link to="/accessibility#contrast" className="hover:text-primary">High Contrast</Link>
                 </div>
            </div>
            <div>
                <h4 className="text-md font-semibold text-foreground mb-3">Certifications</h4>
                <div className="flex space-x-3 items-center">
                    <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">HIPAA Compliant</span>
                    <span className="text-xs px-2 py-1 bg-secondary text-secondary-foreground rounded">ISO 27001</span>
                </div>
            </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-sm pt-8 border-t border-border">
          <p>&copy; {new Date().getFullYear()} Wellify. All rights reserved.</p>
          <p>Powered by AI for better healthcare.</p>
          <p className="mt-2">
            <Link to="/sitemap" className="hover:text-primary">Sitemap</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;