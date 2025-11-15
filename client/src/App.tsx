import { Toaster as Sonner } from "./ui/sonner";
import { TooltipProvider } from "./ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ErrorBoundary } from "react-error-boundary";
import { ProtectedRoute } from "../ProtectedRoute";
import { SocketProvider } from "../SocketContext";
import { ProfileProvider } from "./components/patient/services/ProfileContext";
import { createContext, useContext, useState } from "react";

// Patient Routes
import MedinetLoadingPage from "./components/patient/login system/MedinetLoadingPage.tsx";
import Index from "./components/patient/Index";
import Services from "./components/patient/Services";
import NotFound from "./components/patient/pages/NotFound";
import Emergency from "./components/patient/pages/Emergency";
import Login from "./components/patient/login system/Login";
import Pharma from "./components/patient/pharma/pharamacypage";
import Contact from "./components/patient/pages/Contact";
import HealthBlogs from "./components/patient/pharmacy/HealthBlogs";
import HealthTips from "./components/patient/pharmacy/HealthTips";
import AppointmentBooking from "./components/patient/pages/AppointmentBooking";
import ReportUpload from "./components/patient/pages/ReportUpload";
import OnlineConsultation from "./components/patient/pages/OnlineConsultation";
import DoctorPortal from "./components/doctor/DoctorPortal";
import LabTestBooking from "./components/patient/pages/LabTestBooking";
import Mentalhealthhome from "./components/patient/mental-health/mentalhealth-section-sidebar";
import PatientLogin from "./components/patient/login system/PatientLogin";
import DoctorLogin from "./components/doctor/DoctorLogin";
import SurgeryPage from "./components/patient/pages/surgerypage";
// import AI from "./components/patient/chatbot/ChatbotComponent";

import MyDashboard from "./components/patient/pages/mydashboard";
import MedicalEquipmentRentalPage from "./components/patient/pages/medical-Equipment-rental-page";
import BMICalculator from "./components/patient/pages/BMICalculator";
import PregnancyDueDateCalculator from "./components/patient/pages/PregnancyDueDateCalculator";
import PatientProfile from "./components/patient/pages/PatientProfile";
import DoctorFinder from "./components/patient/pages/Doctorfinder";
import Fakescanner from "./components/patient/pharmacy/fakescanner";
import EditProfilePage from "./components/patient/pages/editpage";
import PatientRegistration from "./components/patient/login system/patientregisterpage";
import ForgotPassword from "./components/patient/login system/forgetpasward";
import AboutPage from "./components/patient/login system/about";
import Howusepage from "./components/patient/login system/howusepage";
import PrimaryCareBooking from "./components/patient/pages/primerycare";
import HealthLibrary from "./components/patient/pages/healthlibray";
import DietPlanner from "./components/patient/pages/diet-planner";
import InsurancePortal from "./components/patient/pages/insurancepage";
import NursingFacilityPage from "./components/patient/pages/nurshing";
import PricingPage from "./components/patient/store/payment";
import BillingPage from "./components/patient/store/bilingpage";
import NotificationPage from "./components/patient/pages/NotificationPage";
import SettingsPage from "./components/patient/store/setting-page";
import CancerCarePage from "./components/patient/pages/cancer-care";
import DiseaseInfo from "./components/patient/pages/disease-info";
import HospitalInfo from "./components/patient/pharmacy/hospital-info";
import HospitalDetail from './components/patient/pharmacy/HospitalDetail';
import ClinicInfo from "./components/patient/pharmacy/clinic-info";
import Findhealthcare from "./components/patient/pages/Find-Healthcare";
import ChildrenHealth from "./components/patient/pharmacy/ChildrenHealthPage";
import MenHealth from "./components/patient/pharmacy/MenHealthPage";
import WomenHealth from "./components/patient/pharmacy/WomenHealthPage";
import SeniorHealth from "./components/patient/pharmacy/SeniorHealthPage";
import FAQPage from "./LegalPages/FAQ";
import PrivacyPage from "./LegalPages/PrivacyPolicy";
import TermsPage from "./LegalPages/TermsAndConditions";
import PrescriptionUpload from "./components/patient/pharma/prescriptionUpload";
import PharmacyProfilePage from "./components/patient/pharma/PharmaProfilePage";
import CareUrgentlearnmore from "./components/patient/pages/care-urgent-learn-more";
import Chronicdeseaselearnmore from "./components/patient/pages/ChronicDisease-Management-leranmore";
import Specilaziedtreatmentleartnmore from "./components/patient/pages/SpecializedTreatment-learn-more";
import Preventivecarelearnmore from "./components/patient/pages/PreventiveCare-morelearn";
import Specialties from "./components/patient/pharmacy/specalist-department/DD-Specialties";
import HomevisitBooking from "./components/patient/pages/HomeVisitBooking";
import BloodBankIndex from "./components/patient/pharmacy/blood-bank/bloodbankindex";
import MedicineFinder from "./components/patient/pharma/medicine-finder";
import PharmaCustomercare from "./components/patient/pharma/pharma-pages/pharma-Customer-Service";
import ReturnPolicy from "./components/patient/pharma/pharma-pages/Return-policy";
import SameDayDelivery from "./components/patient/pharma/pharma-pages/Same-Day-Delivery";
import Trackdelivery from "./components/patient/pharma/pharma-pages/track-delivery";
import FirstAidStore from "./components/patient/pharma/pharma-pages/first-aid-page";
import AllergyColdStore from "./components/patient/pharma/pharma-pages/AllergyColdStore-page";
import PersonVisitBooking from "./components/patient/pages/person-visit-booking";
import Currentcondition from "./components/patient/pages/current-condition";
import PrescriptionScanner from "./components/patient/pharma/pharma-pages/Prescription-Scanner";
import AppointmentManagement from "./components/patient/pages/Appointment-managment-page";
import ReportManagementPage from "./components/patient/pages/Report-management";

// mental health routes
import MoodAnalysis from "./components/patient/mental-health/mood-analysis";
import MoodTracker from "./components/patient/mental-health/MoodTracker";
import MentalHealthResources from "./components/patient/mental-health/MentalHealthResources";
import AICounselingBot from "./components/patient/mental-health/AICounselingBot";
import MentalHealthReport from "./components/patient/mental-health/MentalHealthReports";
import MentalHealthProfessionals from "./components/patient/mental-health/MentalHealthProfessionals";
import MentalHealthdasboard from "./components/patient/mental-health/MentalHealthdasboard";
import MentalHealthconsultaion from "./components/patient/mental-health/MentalHealthConsultation";
import MentalHealthvoiceagent from "./components/patient/mental-health/mentalhealth-voice-agent";
import Community from "./components/patient/mental-health/mental-community";
import MentalHistory from "./components/patient/mental-health/MoodHistory";

// Specialist Department Routes
import Specialityindex from "./components/patient/pharmacy/specalist-department/Specialties-index";
import AllSpecialties from "./components/patient/pharmacy/specalist-department/AllSpecialties";
import SpecialtyDetail from "./components/patient/pharmacy/specalist-department/SpecialtyDetail";
import SpecialityDoctorProfile from "./components/patient/pharmacy/specalist-department/DoctorProfile";
import BookingPage from "./components/patient/pharmacy/specalist-department/BookingPage";
import PaymentPage from "./components/patient/pharmacy/specalist-department/PaymentPage";
import BookingSuccess from "./components/patient/pharmacy/specalist-department/BookingSuccess";

// Hospital and Clinic Pages
import AplloContent from "./components/patient/pharmacy/hospitals-details/apollo/apollo";
import ARMaternityClinic from "./components/patient/pharmacy/hospitals-details/care/A.R.Maternity-Clinic";

// Doctor Pages
import DoctorForgotPassword from "./components/doctor/DoctorForgotPassword";
import DoctorLanding from "./components/doctor/Doctor-home";
import DoctorProfile from "./components/doctor/Doctor-profile";
import DoctorService from "./components/doctor/Doctor-service";
import DoctorAbout from "./components/doctor/Doctor-about";
import AppointmentsRecive from "./components/doctor/AppointmentsRecivepage";

import Doctorregister from "./components/doctor/Doctor-register";
import DoctorAIChatbot from "./components/doctor/Doctor-chatbot";

// Extra Links
import DDmyappointment from "./components/patient/pharmacy/hospitals-details/apollo/DD-MyAppointments";
import DDDashboard from "./components/patient/pharmacy/hospitals-details/apollo/DD-Dashboard";
import AppointmentBookingPage from "./components/patient/pharmacy/hospitals-details/apollo/AppointmentBooking";
import EmergencyBooking from "./components/patient/pharmacy/hospitals-details/apollo/Emergency-Booking";

// Mock Authentication Context
interface AuthContextType {
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const queryClient = new QueryClient();

// Error Boundary Fallback Component
const ErrorFallback = ({ error }: { error: Error }) => (
  <div className="p-4 text-red-500 text-center">
    <h1>Error: {error.message}</h1>
    <p>Something went wrong. Please try again or contact support.</p>
  </div>
);

const App = () => {
  // Mock authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = async (email: string, password: string) => {
    // Mock login logic (replace with your backend API call if needed)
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
            <ProfileProvider>
              <SocketProvider>
                <BrowserRouter>
                  <Sonner />
                  <Routes>
                    <Route path="/" element={<MedinetLoadingPage />} />

                    {allRoutes.map((route, index) => {
                      if (route.protected) {
                        return (
                          <Route key={index} element={<ProtectedRoute />}>
                            <Route path={route.path} element={route.element} />
                          </Route>
                        );
                      }
                      return (
                        <Route
                          key={index}
                          path={route.path}
                          element={route.element}
                        />
                      );
                    })}
                  </Routes>
                </BrowserRouter>
              </SocketProvider>
            </ProfileProvider>
          </TooltipProvider>
        </QueryClientProvider>
      </AuthContext.Provider>
    </ErrorBoundary>
  );
};

// Route type definition
type AppRoute = {
  path: string;
  element: JSX.Element;
  protected?: boolean;
};

// Route configurations
const patientRoutes: AppRoute[] = [
  { path: "/", element: <MedinetLoadingPage /> },
  { path: "/home", element: <Index /> },
  { path: "/login", element: <Login /> },
  { path: "/patient/login", element: <PatientLogin /> },
  { path: "/patient-register", element: <PatientRegistration /> },
  { path: "/forgot-password", element: <ForgotPassword /> },
  { path: "/services", element: <Services /> },
  { path: "/mental-health", element: <Mentalhealthhome /> },
  { path: "/settings", element: <SettingsPage /> },
  { path: "/surgery", element: <SurgeryPage /> },

  {
    path: "/menstrual-cycle-calculator",
    element: <PregnancyDueDateCalculator />,
  },
  { path: "/Equipment-Rental-Page", element: <MedicalEquipmentRentalPage/> },
  { path: "/bmi-calculator", element: <BMICalculator /> },
  { path: "/fakescanner", element: <Fakescanner /> },
  { path: "/primary-care-booking", element: <PrimaryCareBooking /> },
  { path: "/nursing-facility", element: <NursingFacilityPage /> },
  { path: "/pricing", element: <PricingPage selectedPlan={null} /> },
  { path: "/billing", element: <BillingPage /> },
  { path: "/how-to-use", element: <Howusepage /> },
  { path: "/insurance-portal", element: <InsurancePortal /> },
  { path: "/diet-planner", element: <DietPlanner /> },
  { path: "/health-library", element: <HealthLibrary /> },
  { path: "/cancer", element: <CancerCarePage /> },
  { path: "/emergency", element: <Emergency /> },
  { path: "/contact", element: <Contact /> },
  { path: "/pharmacy-new", element: <Pharma /> },
  { path: "/Prescription-Scanner-RTX", element: <PrescriptionScanner /> },
  { path: "/health-blogs", element: <HealthBlogs /> },
  { path: "/health-tips", element: <HealthTips /> },
  { path: "/appointment-booking", element: <AppointmentBooking /> },
  { path: "/report-upload", element: <ReportUpload /> },
  { path: "/find-healthcare", element: <Findhealthcare /> },
  { path: "/lab-test-booking", element: <LabTestBooking /> },
  { path: "/disease-info", element: <DiseaseInfo /> },
  
  { path: "/clinic-info", element: <ClinicInfo /> },
  { path: "/children-health", element: <ChildrenHealth /> },
  { path: "/men-health", element: <MenHealth /> },
  { path: "/women-health", element: <WomenHealth /> },
  { path: "/senior-health", element: <SeniorHealth /> },
  { path: "/dashboard", element: <MyDashboard /> },
  { path: "/edit-profile", element: <EditProfilePage /> },
  { path: "/about", element: <AboutPage /> },
  { path: "/patient-profile", element: <PatientProfile /> },
  { path: "/faq", element: <FAQPage /> },
  { path: "/privacy-policy", element: <PrivacyPage /> },
  { path: "/terms-and-conditions", element: <TermsPage /> },
  { path: "/Prescription-Upload", element: <PrescriptionUpload /> },
  { path: "/Care-Urgent-learn-more", element: <CareUrgentlearnmore /> },
  { path: "/Chronic-desease-learn-more", element: <Chronicdeseaselearnmore /> },
  {
    path: "/Specilazied-learn-more",
    element: <Specilaziedtreatmentleartnmore />,
  },
  { path: "/Preventive-care-learn-more", element: <Preventivecarelearnmore /> },
  { path: "/pharmaProfile-page", element: <PharmacyProfilePage /> },
  { path: "/Home-visit-Booking", element: <HomevisitBooking /> },
  { path: "/blood-bank-success", element: <BloodBankIndex /> },
  { path: "/Medicine-Finder-nav", element: <MedicineFinder /> },
  { path: "/Pharma-Customercare-support", element: <PharmaCustomercare /> },
  { path: "/Return-Policy", element: <ReturnPolicy /> },
  { path: "/Same-Day-Delivery", element: <SameDayDelivery /> },
  { path: "/Track-delivery", element: <Trackdelivery /> },
  { path: "/First-Aid-store", element: <FirstAidStore /> },
  { path: "/Allergy-cold-store", element: <AllergyColdStore /> },
  { path: "/Person-Visit-Booking", element: <PersonVisitBooking /> },
  { path: "/symptom-checker-dashboard", element: <Currentcondition /> },
  { path: "/Appointment-Management-panel", element: <AppointmentManagement /> },
   { path: "/report-management", element: <ReportManagementPage /> },

  // Specialist Department Routes
  { path: "/specialties", element: <Specialties /> },
  { path: "/specialties-index", element: <Specialityindex /> },
  { path: "/all-specialties", element: <AllSpecialties /> },
  { path: "/specialty/:slug", element: <SpecialtyDetail /> },
  { path: "/doctor/:id", element: <SpecialityDoctorProfile /> },
  { path: "/book/:id", element: <BookingPage /> },
  { path: "/payment/:id", element: <PaymentPage /> },
  { path: "/specialty-booking-success", element: <BookingSuccess /> },

  // Mental Health Routes

  { path: "/mood-analysis", element: <MoodAnalysis /> },
  { path: "/Mood-Tracker", element: <MoodTracker /> },
  { path: "/MentalHealth-Resources", element: <MentalHealthResources /> },
  { path: "/AI-Counseling-Bot", element: <AICounselingBot /> },
  { path: "/Mental-Health-Report", element: <MentalHealthReport /> },
  {
    path: "/Mental-Health-Professionals",
    element: <MentalHealthProfessionals />,
  },
  { path: "/Mental-Health-dasboard", element: <MentalHealthdasboard /> },
  { path: "/Mental-Health-consultaion", element: <MentalHealthconsultaion /> },
  { path: "/Mental-Health-voice-agent", element: <MentalHealthvoiceagent /> },
  { path: "/Community", element: <Community /> },
  { path: "/mood-history", element: <MentalHistory /> },
];

const hospitalandclinicRoutes: AppRoute[] = [
  { path: "/hospital-info", element: <HospitalInfo /> },
  { path: "/hospital/:slug" , element: <HospitalDetail />} ,
  { path: "/apollo-HOS", element: <AplloContent /> },
  { path: "/book-appointment/:doctorId", element: <AppointmentBookingPage /> },
  { path: "/DD-my-appointment", element: <DDmyappointment /> },
  { path: "/Apollo-Dashboard", element: <DDDashboard /> },
  // { path: "/AIIMS-Dashboard", element: <AIIMSDashboard /> },
  // { path: "/SCB-Dashboard", element: <SCBDashboard /> },

  { path: "/AR-Clinic", element: <ARMaternityClinic /> },
  { path: "/emergency-booking", element: <EmergencyBooking/> },
  

];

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

const socketRoutes: AppRoute[] = [
  { path: "/online-consultation", element: <OnlineConsultation /> },
  { path: "/doctor-finder", element: <DoctorFinder /> },
  { path: "/notifications", element: <NotificationPage /> },
  
  //  { path: "/chatbot", element: <AI />, protected: true },
];

const allRoutes: AppRoute[] = [
  ...patientRoutes,
  ...doctorRoutes,
  ...hospitalandclinicRoutes,
  ...socketRoutes,
  { path: "*", element: <NotFound /> },
];

export default App;
