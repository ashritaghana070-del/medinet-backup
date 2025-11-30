import { useState, useEffect } from "react";
import {
  Sidebar,
  SidebarProvider,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarTrigger,
} from "../../../ui/sidebar";
import { Button } from "../../../ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "../../../ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs";
import { Input } from "../../../ui/input";
import {
  Bell,
  Mail,
  Video,
  Edit3,
  BarChart3,
  Thermometer,
  HeartPulse,
  Droplet,
  ShieldAlert,
  Microscope,
  Syringe,
  Activity,
  Search,
  Download,
  QrCode,
  Share2,
  ChevronDown,
  UserCog,
  BookOpen,
  History,
  ShieldQuestion,
  FileArchive,
  UsersRound,
  Eye,
  ScanLine,
  Loader2,
  CalendarDays,
  FileText,
  CreditCard,
  Settings,
  LogOut,
  Paperclip,
  Upload,
  Building
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "../../../ui/avatar";
import ProfileSkeleton from "./ProfileSkeleton";
import { Badge } from "../../../ui/badge";
import { Separator } from "../../../ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../ui/table";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../ui/dropdown-menu";
import QRCode from "react-qr-code";
import { useProfile } from "../services/ProfileContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../../patient/Navbar";
import axios from "axios";


interface SidebarNavItem {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
}

const sidebarNavItems: SidebarNavItem[] = [
  { label: "Overview", icon: Activity, href: "#overview" },
  { label: "My Dashboard", icon: BarChart3, href: "/dashboard" },
  { label: "Appointment-Dashboard", icon: Building, href: "/Appointment-Management-panel" },
  { label: "Contact", icon: UserCog, href: "/contact" },
  { label: "Pharmacy History", icon: BookOpen, href: "/pharmaProfile-page" },
  { label: "Report Upload", icon: Upload, href: "/report-upload" },
  { label: "Current Conditions", icon: ShieldQuestion, href: "#current_conditions" },
  { label: "Lab Results", icon: Microscope, href: "#lab_results" },
  { label: "Visit History", icon: CalendarDays, href: "#visit_history" },
  { label: "Doctor's Notes", icon: FileText, href: "#doctors_notes" },
  { label: "My Files", icon: FileArchive, href: "#my_files" },
  { label: "Insurance Billing", icon: CreditCard, href: "/billing" },

];

const PatientProfilePage = () => {



  const { profileData, loading, error, fetchProfile } = useProfile();
  const navigate = useNavigate();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleDownloadSummary = () => {
    if (!profileData) return;

    const summaryContent = `
      Patient Summary - ${profileData.fullName}
      -------------------------------
      ID: ${profileData._id}
      Age/Gender: ${calculateAge(profileData.dateOfBirth)} / ${profileData.gender}
      Blood Group: ${profileData.bloodGroup || 'N/A'}
      Allergies: ${profileData.allergies?.map(a => a.name).join(', ') || 'None'}
      Primary Doctor: ${profileData.primaryDoctor || 'N/A'}
      
      Current Medications:
      ${profileData.medications?.map(m => `- ${m.name} ${m.dosage} ${m.frequency}`).join('\n') || 'None'}
      
      Conditions:
      ${profileData.conditions?.map(c => `- ${c.name} (Diagnosed: ${new Date(c.diagnosedDate).toLocaleDateString()})`).join('\n') || 'None'}
    `;

    const blob = new Blob([summaryContent], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `patient-summary-${profileData.fullName}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  const handleLogout = async () => {
    try {
      // Get refresh token from localStorage or cookie


      // Clear tokens from frontend storage
      localStorage.removeItem("token");

      navigate("/login"); // redirect to login page
    } catch (error) {
      console.error("Logout failed:", error);
      navigate("/login"); // even if failed, force logout
    }
  };
  const handleShare = async () => {
    if (!profileData) return;

    const shareData = {
      title: `${profileData.fullName} - Patient Profile`,
      text: `View ${profileData.fullName}'s health profile`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        console.log("Web Share API not supported, using fallback");
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  const calculateAge = (dob: string) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handleDownloadQRCode = () => {
    const svg = document.querySelector('.react-qr-code > svg') as SVGElement | null;
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();

      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.download = `patient-qr-code-${profileData?.fullName || 'patient'}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      };

      img.src = `data:image/svg+xml;base64,${btoa(svgData)}`;
    }
  };

  if (!mounted || loading) {
    return (
      <div className="flex justify-center items-center min-h-screen absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
      </div>
    );
  }

  if (error || !profileData) {
    return (
      <div className="relative min-h-screen bg-gray-50">
        {/* Skeleton Content */}
        <ProfileSkeleton />

        {/* Login Overlay */}
        <div className="absolute inset-0 bg-white/60 backdrop-blur-sm flex flex-col items-center justify-center z-50">
          <Card className="w-full max-w-md p-8 shadow-2xl border-0 bg-white/90 animate-in fade-in zoom-in duration-500">
            <div className="text-center space-y-6">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mx-auto animate-bounce">
                <UserCog className="w-10 h-10 text-blue-600" />
              </div>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-900">Profile Access Restricted</h2>
                <p className="text-gray-500">Please login or register to view your complete medical profile and history.</p>
              </div>
              <div className="grid gap-4">
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg transition-all hover:scale-105"
                  onClick={() => navigate("/patient/register")}
                >
                  Create Account
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full border-2 hover:bg-gray-50 transition-all hover:scale-105"
                  onClick={() => navigate("/patient/login")}
                >
                  Already have an account? Login
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  const [firstName, lastName] = profileData.fullName.split(" ");

  return (
    <>
      <Navbar />

      <SidebarProvider defaultOpen>
        <div className="flex min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-emerald-50/40 ">
          <Sidebar side="left" variant="sidebar" collapsible="icon" className="border-r bg-white/80 backdrop-blur-sm">
            <SidebarHeader className="p-4 border-b">
              <div className="flex items-center space-x-3">
                <Avatar className="h-12 w-12 ring-2 ring-primary/20">
                  <AvatarImage src={profileData.profileImage} alt={profileData.fullName} />
                  <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-white font-semibold">
                    {firstName[0]}{lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div className="group-data-[collapsible=icon]:hidden">
                  <p className="font-semibold text-sm text-gray-900">{profileData.fullName}</p>
                  <p className="text-xs text-muted-foreground bg-primary/10 px-2 py-1 rounded-full inline-block mt-1">
                    ID: {profileData._id}
                  </p>
                </div>
              </div>
            </SidebarHeader>
            <SidebarContent className="p-2">
              <SidebarMenu>
                {sidebarNavItems.map((item) => (
                  <SidebarMenuItem key={item.label}>
                    <SidebarMenuButton
                      isActive={
                        item.href === "#overview" ||
                        window.location.pathname === item.href
                      }
                      tooltip={item.label}
                      onClick={() => {
                        if (item.href.startsWith("#")) {
                          const el = document.getElementById(item.href.replace("#", ""));
                          if (el) el.scrollIntoView({ behavior: "smooth" });
                        } else {
                          navigate(item.href);
                        }
                      }}
                      className="rounded-lg transition-all duration-200 hover:bg-primary/10 hover:text-primary hover:shadow-sm"
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="group-data-[collapsible=icon]:hidden font-medium">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>

          <SidebarInset>
            <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-white/80 backdrop-blur-sm px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-10 mt-16">
              <SidebarTrigger className="md:hidden" />
              <div className="relative flex-1 md:grow-0">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search profile sections..."
                  className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px] border-0 shadow-sm focus-visible:ring-2 focus-visible:ring-primary/50"
                />
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Button asChild variant="outline" size="icon" className="rounded-full border-gray-200 hover:bg-primary/10 hover:text-primary">
                  <a href="/notifications">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Notifications</span>
                  </a>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-1 hover:bg-primary/10">
                      <Avatar className="h-8 w-8 mr-2 ring-1 ring-primary/20">
                        <AvatarImage src={profileData.profileImage} alt={profileData.fullName} />
                        <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-white text-sm">
                          {firstName[0]}{lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-medium text-gray-700">{profileData.fullName}</span>
                      <ChevronDown className="h-4 w-4 text-gray-500" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56 border shadow-lg rounded-xl">
                    <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                      <a href="/settings" className="flex items-center gap-2">
                        <Settings className="h-4 w-4" /> Settings
                      </a>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild className="cursor-pointer rounded-lg text-red-600 hover:text-red-700 hover:bg-red-50">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 w-full"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>

            <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8 mt-16" id="overview">
              <Card className="mb-6 shadow-xl border-0 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-700 text-white">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                  <div>
                    <CardTitle className="text-2xl font-bold text-white">{profileData.fullName}</CardTitle>
                    <CardDescription className="text-blue-100 mt-2">
                      Patient ID: {profileData._id} • {calculateAge(profileData.dateOfBirth)} years • {profileData.gender}
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button asChild variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-0">
                      <a href="/edit-profile">
                        <Edit3 className="mr-2 h-4 w-4" /> Edit Profile
                      </a>
                    </Button>
                    <Button variant="secondary" size="sm" onClick={handleDownloadSummary} className="bg-white/20 hover:bg-white/30 text-white border-0">
                      <Download className="mr-2 h-4 w-4" /> Summary
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="secondary" size="icon" className="bg-white/20 hover:bg-white/30 text-white border-0">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="rounded-xl border shadow-lg">
                        <DropdownMenuItem
                          onClick={() => {
                            window.open(
                              `mailto:?subject=${encodeURIComponent(`${profileData.fullName} - Patient Profile`)}&body=${encodeURIComponent(`View ${profileData.fullName}'s health profile: ${window.location.href}`)}`
                            );
                          }}
                          className="rounded-lg"
                        >
                          <Mail className="mr-2 h-4 w-4" /> Email
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            window.open(
                              `https://twitter.com/intent/tweet?text=${encodeURIComponent(`View ${profileData.fullName}'s health profile`)}&url=${encodeURIComponent(window.location.href)}`
                            );
                          }}
                          className="rounded-lg"
                        >
                          <svg className="mr-2 h-4 w-4 fill-current" viewBox="0 0 24 24">
                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                          </svg>
                          Twitter
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            navigator.clipboard.writeText(window.location.href);
                          }}
                          className="rounded-lg"
                        >
                          <FileText className="mr-2 h-4 w-4" /> Copy Link
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="secondary" size="icon" className="bg-white/20 hover:bg-white/30 text-white border-0">
                          <QrCode className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px] rounded-2xl border shadow-2xl">
                        <DialogHeader>
                          <DialogTitle className="text-xl font-bold">Patient ID QR Code</DialogTitle>
                        </DialogHeader>
                        <div className="flex flex-col items-center gap-4 py-4">
                          <div className="p-6 bg-white rounded-2xl shadow-inner react-qr-code">
                            <QRCode
                              value={`Patient: ${profileData.fullName}\nID: ${profileData._id}\nDOB: ${profileData.dateOfBirth}`}
                              size={256}
                              level="H"
                            />
                          </div>
                          <p className="text-sm text-muted-foreground text-center max-w-sm">
                            Scan this QR code to quickly access this patient's basic information.
                          </p>
                          <Button
                            variant="outline"
                            onClick={handleDownloadQRCode}
                            className="rounded-lg border-primary text-primary hover:bg-primary hover:text-white"
                          >
                            <Download className="mr-2 h-4 w-4" /> Download QR Code
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-blue-100 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="space-y-1">
                    <p><strong className="text-white">Blood Group:</strong> {profileData.bloodGroup || 'N/A'}</p>
                    <p><strong className="text-white">Primary Doctor:</strong> {profileData.primaryDoctor || 'N/A'}</p>
                  </div>
                  <div>
                    <strong className="text-white">Allergies:</strong>{" "}
                    {profileData.allergies?.length ? (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {profileData.allergies.map((allergy, index) => (
                          <Badge key={index} variant="destructive" className="bg-red-400/20 text-red-100 border-red-300/30">
                            {allergy.name}
                          </Badge>
                        ))}
                      </div>
                    ) : (
                      <span className="text-blue-200">None</span>
                    )}
                  </div>
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1 shadow-xl border-0 rounded-2xl overflow-hidden">
                  <CardHeader className="items-center text-center bg-gradient-to-b from-primary/5 to-transparent pb-6">
                    <Avatar className="h-28 w-28 mb-4 ring-4 ring-primary/20 ring-offset-2 ring-offset-white">
                      <AvatarImage src={profileData.profileImage} alt={profileData.fullName} />
                      <AvatarFallback className="bg-gradient-to-br from-primary to-primary/70 text-white text-2xl font-bold">
                        {firstName[0]}{lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-2xl font-bold text-gray-900">{profileData.fullName}</CardTitle>
                    <CardDescription className="text-base">
                      Condition: {profileData.conditions?.length ? profileData.conditions[0].name : 'Stable'}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2 justify-center mt-3">
                      {profileData.conditions?.map((condition, index) => (
                        <Badge key={index} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                          #{condition.name.toLowerCase()}
                        </Badge>
                      ))}
                      {profileData.isVerified && <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">#verified</Badge>}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 text-sm p-6">
                    <Separator className="bg-gray-200" />
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="font-semibold text-gray-900">Age</p>
                        <p className="text-muted-foreground">{calculateAge(profileData.dateOfBirth)}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">DOB</p>
                        <p className="text-muted-foreground">{new Date(profileData.dateOfBirth).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Gender</p>
                        <p className="text-muted-foreground">{profileData.gender}</p>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">Blood Group</p>
                        <p className="text-muted-foreground">{profileData.bloodGroup || 'N/A'}</p>
                      </div>
                    </div>

                    {profileData.address && (
                      <>
                        <Separator className="bg-gray-200" />
                        <div>
                          <p className="font-semibold text-gray-900 mb-2">Address</p>
                          {typeof profileData.address === 'object' ? (
                            <>
                              <p className="text-muted-foreground text-sm">{profileData.address.street}</p>
                              <p className="text-muted-foreground text-sm">
                                {profileData.address.city}, {profileData.address.state} {profileData.address.zipCode}
                              </p>
                              <p className="text-muted-foreground text-sm">{profileData.address.country}</p>
                            </>
                          ) : (
                            <>
                              <p className="text-muted-foreground text-sm">{profileData.address}</p>
                              <p className="text-muted-foreground text-sm">
                                {profileData.city}, {profileData.state} {profileData.zipCode}
                              </p>
                              <p className="text-muted-foreground text-sm">{profileData.country}</p>
                            </>
                          )}
                        </div>
                      </>
                    )}

                    <Separator className="bg-gray-200" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Contact Information</h4>
                      <p className="text-muted-foreground"><strong>Email:</strong> {profileData.email}</p>
                      {profileData.phone && <p className="text-muted-foreground"><strong>Mobile:</strong> {profileData.phone}</p>}
                    </div>

                    <Separator className="bg-gray-200" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Emergency Contact</h4>
                      {profileData.emergencyContact ? (
                        <p className="text-muted-foreground text-sm">
                          {profileData.emergencyContact.name} ({profileData.emergencyContact.relationship})<br />
                          {profileData.emergencyContact.phone}
                        </p>
                      ) : (
                        <p className="text-muted-foreground text-sm">No emergency contact provided</p>
                      )}
                    </div>
                  </CardContent>

                </Card>

                <div className="lg:col-span-2 space-y-6">
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { label: "Blood Pressure", value: "120/80 mmHg", icon: Droplet, normal: true },
                      { label: "Pulse", value: "72 bpm", icon: HeartPulse, normal: true },
                      { label: "Temperature", value: "98.6°F", icon: Thermometer, normal: true },
                    ].map((vital) => (
                      <Card key={vital.label} className="text-center shadow-lg border-0 rounded-xl hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                        <CardHeader className="pb-3">
                          <vital.icon className={`w-12 h-12 mx-auto mb-3 p-2 rounded-full ${vital.normal ? "text-green-500 bg-green-50" : "text-red-500 bg-red-50"}`} />
                          <CardTitle className="text-lg font-semibold text-gray-800">{vital.label}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-2xl font-bold text-gray-900">{vital.value}</p>
                          <p className={`text-xs mt-2 ${vital.normal ? "text-green-600" : "text-red-600"}`}>
                            {vital.normal ? "Normal" : "Abnormal"}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Tabs defaultValue="medications" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-4 bg-gray-100/50 p-1 rounded-xl border">
                      <TabsTrigger value="medications" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary font-medium">Medications</TabsTrigger>
                      <TabsTrigger value="allergies" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary font-medium">Allergies</TabsTrigger>
                      <TabsTrigger value="lab_results" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary font-medium">Lab Results</TabsTrigger>
                      <TabsTrigger value="doctors_notes" className="rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-primary font-medium">Doctor&apos;s Notes</TabsTrigger>
                    </TabsList>

                    <TabsContent value="medications">
                      <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                        <CardHeader className="bg-gradient-to-r from-primary/5 to-primary/10 border-b">
                          <CardTitle className="flex items-center text-gray-900">
                            <Syringe className="mr-3 text-primary h-6 w-6" /> Current Medications
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                          {profileData.medications?.length ? (
                            <ul className="space-y-4 text-sm">
                              {profileData.medications.map((med, index) => (
                                <li key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                  <div>
                                    <p className="font-semibold text-gray-900">{med.name}</p>
                                    <p className="text-muted-foreground">{med.dosage} • {med.frequency}</p>
                                  </div>
                                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                    Active
                                  </Badge>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-muted-foreground text-center py-8">No medications recorded</p>
                          )}
                          <Button variant="link" className="p-0 h-auto mt-4 text-primary font-semibold hover:no-underline">
                            View all medications →
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="allergies">
                      <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                        <CardHeader className="bg-gradient-to-r from-red-50 to-orange-50 border-b">
                          <CardTitle className="flex items-center text-gray-900">
                            <ShieldAlert className="mr-3 text-red-500 h-6 w-6" /> Known Allergies
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                          {profileData.allergies?.length ? (
                            <ul className="space-y-3 text-sm">
                              {profileData.allergies.map((allergy, index) => (
                                <li key={index} className="flex items-center justify-between p-3 bg-white border border-red-100 rounded-lg">
                                  <div>
                                    <p className="font-semibold text-gray-900">{allergy.name}</p>
                                    <p className="text-muted-foreground">Reaction: {allergy.reaction}</p>
                                  </div>
                                  <Badge className={`${allergy.severity === 'High' ? 'bg-red-500' : allergy.severity === 'Medium' ? 'bg-yellow-500' : 'bg-gray-500'} text-white`}>
                                    {allergy.severity}
                                  </Badge>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="text-muted-foreground text-center py-8">No allergies recorded</p>
                          )}
                          <Button variant="link" className="p-0 h-auto mt-4 text-primary font-semibold hover:no-underline">
                            View all allergies →
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="lab_results">
                      <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                        <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
                          <CardTitle className="flex items-center text-gray-900">
                            <Microscope className="mr-3 text-blue-500 h-6 w-6" /> Recent Lab Results
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                          {profileData.labResults?.length ? (
                            <Table>
                              <TableHeader>
                                <TableRow className="hover:bg-transparent border-b">
                                  <TableHead className="font-semibold text-gray-900">Test Name</TableHead>
                                  <TableHead className="font-semibold text-gray-900">Date</TableHead>
                                  <TableHead className="font-semibold text-gray-900">Result</TableHead>
                                  <TableHead className="font-semibold text-gray-900">Status</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {profileData.labResults.map((result, index) => (
                                  <TableRow key={index} className="border-b hover:bg-gray-50/50 transition-colors">
                                    <TableCell className="font-medium">{result.testName}</TableCell>
                                    <TableCell>{new Date(result.date).toLocaleDateString()}</TableCell>
                                    <TableCell>{result.result}</TableCell>
                                    <TableCell>
                                      <Button variant="ghost" size="sm" className="p-0 h-auto text-primary hover:text-primary/80 hover:bg-transparent">
                                        View Details
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          ) : (
                            <p className="text-muted-foreground text-center py-8">No lab results recorded</p>
                          )}
                          <Button variant="link" className="p-0 h-auto mt-4 text-primary font-semibold hover:no-underline">
                            View all lab results →
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="doctors_notes">
                      <Card className="shadow-lg border-0 rounded-2xl overflow-hidden">
                        <CardHeader className="bg-gradient-to-r from-green-50 to-emerald-50 border-b">
                          <CardTitle className="flex items-center text-gray-900">
                            <FileText className="mr-3 text-green-500 h-6 w-6" /> Doctor&apos;s Notes
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="p-6">
                          {profileData.doctorsNotes?.length ? (
                            <div className="space-y-4">
                              {profileData.doctorsNotes.map((note, index) => (
                                <div key={index} className="p-4 bg-white border border-green-100 rounded-lg shadow-sm">
                                  <div className="flex items-center justify-between mb-2">
                                    <p className="font-semibold text-gray-900">{note.doctor}</p>
                                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 text-xs">
                                      {new Date(note.date).toLocaleDateString()}
                                    </Badge>
                                  </div>
                                  <p className="text-sm text-muted-foreground">{note.note}</p>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-muted-foreground text-center py-8">No doctor&apos;s notes recorded</p>
                          )}
                          <Button variant="link" className="p-0 h-auto mt-4 text-primary font-semibold hover:no-underline">
                            View all notes →
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">More Health Information</h3>
                <Accordion type="multiple" className="w-full space-y-4">
                  <AccordionItem value="medical_history" className="bg-white rounded-2xl shadow-lg border-0 overflow-hidden">
                    <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-center">
                        <History className="mr-4 h-6 w-6 text-primary" />
                        Medical History
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-sm bg-gray-50/30">
                      {profileData.conditions?.length ? (
                        <div className="space-y-4">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Chronic Conditions</h4>
                            <div className="flex flex-wrap gap-2">
                              {profileData.conditions.map((c, index) => (
                                <Badge key={index} variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                                  {c.name} (Diagnosed: {new Date(c.diagnosedDate).toLocaleDateString()})
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2">Surgeries</h4>
                              <p className="text-muted-foreground">None recorded</p>
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900 mb-2">Family History</h4>
                              <p className="text-muted-foreground">Not provided</p>
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-2">Immunizations</h4>
                            <p className="text-muted-foreground">
                              {profileData.vaccines?.map(v => `${v.name} (${new Date(v.date).toLocaleDateString()})`).join(', ') || 'None recorded'}
                            </p>
                          </div>
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-4">No medical history recorded</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="imaging" className="bg-white rounded-2xl shadow-lg border-0 overflow-hidden">
                    <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-center">
                        <ScanLine className="mr-4 h-6 w-6 text-primary" />
                        Imaging Reports
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 bg-gray-50/30">
                      {profileData.imaging?.length ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                          {profileData.imaging.map((img, index) => (
                            <div key={index} className="relative group">
                              <img
                                src={img.url}
                                alt={`${img.type} ${new Date(img.date).toLocaleDateString()}`}
                                className="rounded-lg shadow-md w-full h-32 object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                                <Eye className="h-6 w-6 text-white" />
                              </div>
                              <p className="text-xs text-muted-foreground mt-2 text-center">
                                {new Date(img.date).toLocaleDateString()}
                              </p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-muted-foreground text-center py-8">No imaging reports available</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="visit_history" className="bg-white rounded-2xl shadow-lg border-0 overflow-hidden">
                    <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-center">
                        <CalendarDays className="mr-4 h-6 w-6 text-primary" />
                        Visit & Consultation History
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 bg-gray-50/30">
                      {profileData.visitHistory?.length ? (
                        <Table>
                          <TableHeader>
                            <TableRow className="hover:bg-transparent border-b">
                              <TableHead className="font-semibold text-gray-900">Date</TableHead>
                              <TableHead className="font-semibold text-gray-900">Doctor</TableHead>
                              <TableHead className="font-semibold text-gray-900">Reason</TableHead>
                              <TableHead className="font-semibold text-gray-900">Type</TableHead>
                              <TableHead className="font-semibold text-gray-900">Status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody className="text-sm">
                            {profileData.visitHistory.map((visit, index) => (
                              <TableRow key={index} className="border-b hover:bg-gray-50/50 transition-colors">
                                <TableCell className="font-medium">{new Date(visit.date).toLocaleDateString()}</TableCell>
                                <TableCell>{visit.doctor}</TableCell>
                                <TableCell>{visit.reason}</TableCell>
                                <TableCell>
                                  <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                                    {visit.type}
                                  </Badge>
                                </TableCell>
                                <TableCell>
                                  <Badge
                                    variant="default"
                                    className="bg-green-100 text-green-700 border-green-300"
                                  >
                                    {visit.status}
                                  </Badge>
                                </TableCell>
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      ) : (
                        <p className="text-muted-foreground text-center py-8">No visit history available</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="settings" className="bg-white rounded-2xl shadow-lg border-0 overflow-hidden">
                    <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-center">
                        <Settings className="mr-4 h-6 w-6 text-primary" />
                        Profile Settings
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-sm bg-gray-50/30">
                      <p className="text-muted-foreground mb-4">
                        Manage account settings, notification preferences, and privacy controls.
                      </p>
                      <Button variant="outline" className="rounded-lg border-primary text-primary hover:bg-primary hover:text-white transition-colors" asChild>
                        <a href="/settings">Manage Settings</a>
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </>
  );
};

export default PatientProfilePage;