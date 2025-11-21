import { Toaster as Sonner } from "./ui/sonner";
import { TooltipProvider } from "./ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import { ProtectedRoute } from "../ProtectedRoute";
import { SocketProvider } from "../SocketContext";

import { createContext, useContext, useState } from "react";

// Doctor Pages
import DoctorPortalLoading from "./components/doctor/Doctor-animationpage";
import DoctorLogin from "./components/doctor/DoctorLogin";
import DoctorForgotPassword from "./components/doctor/DoctorForgotPassword";
import DoctorLanding from "./components/doctor/Doctor-home";
import DoctorProfile from "./components/doctor/Doctor-profile";
import DoctorService from "./components/doctor/Doctor-service";
import DoctorAbout from "./components/doctor/Doctor-about";
import AppointmentsRecive from "./components/doctor/AppointmentsRecivepage";
import Doctorregister from "./components/doctor/Doctor-register";
import DoctorAIChatbot from "./components/doctor/Doctor-chatbot";
import DoctorPortal from "./components/doctor/DoctorPortal.tsx";



// Global Routes

import NotFound from "./components/doctor/NotFound.tsx";



// Auth Context
interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const queryClient = new QueryClient();

// Error Boundary UI
const ErrorFallback = ({ error }: { error: Error }) => (
  <div className="p-4 text-red-500 text-center">
    <h1>Error: {error.message}</h1>
    <p>Something went wrong. Please try again or contact support.</p>
  </div>
);

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = async (email: string, password: string) => {
    if (email === "test@example.com" && password === "password123") {
      setIsAuthenticated(true);
      return;
    }
    throw new Error("Invalid email or password");
  };

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <ErrorBoundary FallbackComponent={ErrorFallback}>
      <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
          
              <SocketProvider>
                <BrowserRouter>
                  <Sonner />
                  <Routes>
                    <Route path="/" element={<DoctorPortalLoading />} />

                    {/* Dynamic Routes */}
                    {allRoutes.map((route, index) =>
                      route.protected ? (
                        <Route key={index} element={<ProtectedRoute />}>
                          <Route path={route.path} element={route.element} />
                        </Route>
                      ) : (
                        <Route
                          key={index}
                          path={route.path}
                          element={route.element}
                        />
                      )
                    )}
                  </Routes>
                </BrowserRouter>
              </SocketProvider>
       
          </TooltipProvider>
        </QueryClientProvider>
      </AuthContext.Provider>
    </ErrorBoundary>
  );
};

// Route Type
type AppRoute = {
  path: string;
  element: JSX.Element;
  protected?: boolean;
};

// Doctor Routes
const doctorRoutes: AppRoute[] = [
  { path: "/doctor/login", element: <DoctorLogin /> },
  { path: "/doctor-forgot-password", element: <DoctorForgotPassword /> },
  { path: "/doctor-landing", element: <DoctorLanding /> },
  { path: "/doctor-profile", element: <DoctorProfile /> },
  { path: "/doctor-services", element: <DoctorService /> },
  { path: "/doctor-about", element: <DoctorAbout /> },
  {
    path: "/Appointments-Recive",
    element: <AppointmentsRecive doctorId="68c5aaff3e79a764e3a909c9" />,
  },

  { path: "/doctor-register", element: <Doctorregister /> },
  { path: "/doctor-chatbot", element: <DoctorAIChatbot /> },
  { path: "/doctor-portal", element: <DoctorPortal />, protected: true },
];


// Combine All Routes
const allRoutes: AppRoute[] = [

  ...doctorRoutes,


  { path: "*", element: <NotFound /> },
];

export default App;
