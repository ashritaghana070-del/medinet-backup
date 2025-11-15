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
  { label: "Medications", icon: Syringe, href: "#medications" },
  { label: "Allergies", icon: ShieldAlert, href: "#allergies" },
  { label: "Lab Results", icon: Microscope, href: "#lab_results" },
  { label: "Imaging", icon: ScanLine, href: "#imaging" },
  { label: "Vaccines", icon: Syringe, href: "#vaccines" },
  { label: "Visit History", icon: CalendarDays, href: "#visit_history" },
  { label: "Doctor's Notes", icon: FileText, href: "#doctors_notes" },
  { label: "My Files", icon: FileArchive, href: "#my_files" },
  { label: "Billing", icon: CreditCard, href: "/billing" },
  { label: "Access Logs", icon: Eye, href: "#access_logs" },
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
      <div className="flex justify-center items-center min-h-screen">
        <Card className="p-6">
          <CardTitle>Error</CardTitle>
          <CardContent>{error || "first Login"}</CardContent>
          <CardFooter>
            <Button onClick={fetchProfile}>Retry</Button>
            <Button variant="outline" onClick={() => navigate("/login")}>
              Back to Login
            </Button>
          </CardFooter>
        </Card>
      </div>
    );
  }

  const [firstName, lastName] = profileData.fullName.split(" ");

  return (
    <>
      <Navbar />
      <div className="mt-4" />
      <SidebarProvider defaultOpen>
        <div className="flex min-h-screen bg-muted/40">
          <Sidebar side="left" variant="sidebar" collapsible="icon" className="border-r">
            <SidebarHeader className="p-4">
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={profileData.profileImage} alt={profileData.fullName} />
                  <AvatarFallback>{firstName[0]}{lastName[0]}</AvatarFallback>
                </Avatar>
                <div className="group-data-[collapsible=icon]:hidden">
                  <p className="font-semibold text-sm">{profileData.fullName}</p>
                  <p className="text-xs text-muted-foreground">ID: {profileData._id}</p>
                </div>
              </div>
            </SidebarHeader>
            <SidebarContent>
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
                    >
                      <item.icon className="h-5 w-5" />
                      <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>

          <SidebarInset>
            <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-10" style={{ marginTop: "1rem" }}>
              <SidebarTrigger className="md:hidden" />
              <div className="relative flex-1 md:grow-0">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search profile sections..."
                  className="w-full rounded-lg bg-background pl-8 md:w-[200px] lg:w-[336px]"
                />
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Button asChild variant="outline" size="icon" className="rounded-full">
                  <a href="/notifications">
                    <Bell className="h-5 w-5" />
                    <span className="sr-only">Notifications</span>
                  </a>
                </Button>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-1">
                      <Avatar className="h-8 w-8 mr-2">
                        <AvatarImage src={profileData.profileImage} alt={profileData.fullName} />
                        <AvatarFallback>{firstName[0]}{lastName[0]}</AvatarFallback>
                      </Avatar>
                      <span>{profileData.fullName}</span>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuItem asChild>
                      <a href="/settings">
                        <Settings className="mr-2 h-4 w-4" /> Settings
                      </a>
                    </DropdownMenuItem>
                     <DropdownMenuItem asChild>
                      <button
      onClick={handleLogout}
      className="flex items-center gap-2 text-red-600 hover:text-red-800"
    >
      <LogOut className="h-4 w-4" />
      Logout
    </button>
                    </DropdownMenuItem> 




                  </DropdownMenuContent>
                </DropdownMenu>

              </div>
            </header>

            <main className="flex-1 p-4 sm:px-6 sm:py-0 md:gap-8" id="overview">
              <Card className="mb-6 shadow-lg bg-gradient-to-r from-primary/10 via-background to-accent/10">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-2xl font-bold">{profileData.fullName}</CardTitle>
                  <div className="flex items-center space-x-2">
                    <Button asChild variant="outline" size="sm">
                      <a href="/edit-profile">
                        <Edit3 className="mr-2 h-4 w-4" /> Edit Profile
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" onClick={handleDownloadSummary}>
                      <Download className="mr-2 h-4 w-4" /> Summary
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon">
                          <Share2 className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem
                          onClick={() => {
                            window.open(
                              `mailto:?subject=${encodeURIComponent(`${profileData.fullName} - Patient Profile`)}&body=${encodeURIComponent(`View ${profileData.fullName}'s health profile: ${window.location.href}`)}`
                            );
                          }}
                        >
                          <Mail className="mr-2 h-4 w-4" /> Email
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            window.open(
                              `https://twitter.com/intent/tweet?text=${encodeURIComponent(`View ${profileData.fullName}'s health profile`)}&url=${encodeURIComponent(window.location.href)}`
                            );
                          }}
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
                        >
                          <FileText className="mr-2 h-4 w-4" /> Copy Link
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="icon">
                          <QrCode className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Patient ID QR Code</DialogTitle>
                        </DialogHeader>
                        <div className="flex flex-col items-center gap-4 py-4">
                          <div className="p-4 bg-white rounded-lg react-qr-code">
                            <QRCode
                              value={`Patient: ${profileData.fullName}\nID: ${profileData._id}\nDOB: ${profileData.dateOfBirth}`}
                              size={256}
                              level="H"
                            />
                          </div>
                          <p className="text-sm text-muted-foreground text-center">
                            Scan this QR code to quickly access this patient's basic information.
                          </p>
                          <Button
                            variant="outline"
                            onClick={handleDownloadQRCode}
                          >
                            <Download className="mr-2 h-4 w-4" /> Download QR Code
                          </Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground grid grid-cols-2 md:grid-cols-4 gap-2">
                  <p><strong>Patient ID:</strong> {profileData._id}</p>
                  <p><strong>Age/Gender:</strong> {calculateAge(profileData.dateOfBirth)} / {profileData.gender}</p>
                  <p><strong>Blood Group:</strong> {profileData.bloodGroup || 'N/A'}</p>
                  <div>
                    <strong>Allergies:</strong>{" "}
                    {profileData.allergies?.length ? (
                      profileData.allergies.map((allergy, index) => (
                        <Badge key={index} variant="destructive">{allergy.name}</Badge>
                      ))
                    ) : (
                      'None'
                    )}
                  </div>
                  <p className="col-span-2 md:col-span-4">
                    <strong>Primary Doctor:</strong> {profileData.primaryDoctor || 'N/A'}
                  </p>
                </CardContent>
              </Card>

              <div className="grid lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-1 shadow-lg">
                  <CardHeader className="items-center text-center">
                    <Avatar className="h-24 w-24 mb-4 ring-2 ring-primary ring-offset-2">
                      <AvatarImage src={profileData.profileImage} alt={profileData.fullName} />
                      <AvatarFallback>{firstName[0]}{lastName[0]}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-2xl">{profileData.fullName}</CardTitle>
                    <CardDescription>
                      Condition: {profileData.conditions?.length ? profileData.conditions[0].name : 'Stable'}
                    </CardDescription>
                    <div className="flex flex-wrap gap-2 justify-center mt-2">
                      {profileData.conditions?.map((condition, index) => (
                        <Badge key={index} variant="secondary">#{condition.name.toLowerCase()}</Badge>
                      ))}
                      {profileData.isVerified && <Badge variant="outline">#verified</Badge>}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm">
                    <Separator />
                    <p><strong>Age:</strong> {calculateAge(profileData.dateOfBirth)}</p>
                    <p><strong>DOB:</strong> {new Date(profileData.dateOfBirth).toLocaleDateString()}</p>
                    <p><strong>Gender:</strong> {profileData.gender}</p>
                    {profileData.address && (
                      <>
                        <p><strong>Address:</strong> {profileData.address}</p>
                        <p><strong>City:</strong> {profileData.city}</p>
                        <p><strong>State:</strong> {profileData.state}</p>
                        <p><strong>Zip Code:</strong> {profileData.zipCode}</p>
                        <p><strong>Country:</strong> {profileData.country}</p>
                      </>
                    )}
                    <p><strong>Blood Group:</strong> {profileData.bloodGroup || 'N/A'}</p>
                    <Separator />
                    <h4 className="font-semibold pt-2">Contact Information</h4>
                    <p><strong>Email:</strong> {profileData.email}</p>
                    {profileData.phone && <p><strong>Mobile:</strong> {profileData.phone}</p>}
                    <Separator />
                    <h4 className="font-semibold pt-2">Emergency Contact</h4>
                    {profileData.emergencyContact ? (
                      <p>{profileData.emergencyContact.name} ({profileData.emergencyContact.relationship}) - {profileData.emergencyContact.phone}</p>
                    ) : (
                      <p>No emergency contact provided</p>
                    )}
                  </CardContent>
                  <CardFooter className="flex gap-2">
                    <Button className="flex-1">
                      <Mail className="mr-2 h-4 w-4" /> Message
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Video className="mr-2 h-4 w-4" /> Video Call
                    </Button>
                  </CardFooter>
                </Card>

                <div className="lg:col-span-2 space-y-6">
                  <div className="grid sm:grid-cols-3 gap-4">
                    {[
                      { label: "Blood Pressure", value: "120/80 mmHg", icon: Droplet, normal: true },
                      { label: "Pulse", value: "72 bpm", icon: HeartPulse, normal: true },
                      { label: "Temperature", value: "98.6°F", icon: Thermometer, normal: true },
                    ].map((vital) => (
                      <Card key={vital.label} className="text-center shadow-md hover:shadow-lg transition-shadow">
                        <CardHeader>
                          <vital.icon className={`w-10 h-10 mx-auto mb-2 ${vital.normal ? "text-green-500" : "text-red-500"}`} />
                          <CardTitle className="text-lg">{vital.label}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <p className="text-2xl font-bold">{vital.value}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  <Tabs defaultValue="medications" className="w-full">
                    <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-4 mb-4">
                      <TabsTrigger value="medications">Medications</TabsTrigger>
                      <TabsTrigger value="allergies">Allergies</TabsTrigger>
                      <TabsTrigger value="lab_results">Lab Results</TabsTrigger>
                      <TabsTrigger value="doctors_notes">Doctor&apos;s Notes</TabsTrigger>
                    </TabsList>

                    <TabsContent value="medications">
                      <Card className="shadow-md">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Syringe className="mr-2 text-primary" /> Current Medications
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {profileData.medications?.length ? (
                            <ul className="space-y-2 text-sm">
                              {profileData.medications.map((med, index) => (
                                <li key={index}>{med.name} - {med.dosage} {med.frequency}</li>
                              ))}
                            </ul>
                          ) : (
                            <p>No medications recorded</p>
                          )}
                          <Button variant="link" className="p-0 h-auto mt-2 text-primary">
                            View all medications
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="allergies">
                      <Card className="shadow-md">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <ShieldAlert className="mr-2 text-primary" /> Known Allergies
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {profileData.allergies?.length ? (
                            <ul className="space-y-1 text-sm">
                              {profileData.allergies.map((allergy, index) => (
                                <li key={index}>
                                  <Badge className={`${allergy.severity === 'High' ? 'bg-red-500' : allergy.severity === 'Medium' ? 'bg-yellow-500' : 'bg-gray-500'} text-white mr-2`}>
                                    {allergy.severity}
                                  </Badge>{" "}
                                  {allergy.name} - {allergy.reaction}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p>No allergies recorded</p>
                          )}
                          <Button variant="link" className="p-0 h-auto mt-2 text-primary">
                            View all allergies
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="lab_results">
                      <Card className="shadow-md">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <Microscope className="mr-2 text-primary" /> Recent Lab Results
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {profileData.labResults?.length ? (
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead>Test Name</TableHead>
                                  <TableHead>Date</TableHead>
                                  <TableHead>Result</TableHead>
                                  <TableHead>Status</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                {profileData.labResults.map((result, index) => (
                                  <TableRow key={index}>
                                    <TableCell>{result.testName}</TableCell>
                                    <TableCell>{new Date(result.date).toLocaleDateString()}</TableCell>
                                    <TableCell>{result.result}</TableCell>
                                    <TableCell>
                                      <Button variant="link" size="sm" className="p-0 h-auto">
                                        View
                                      </Button>
                                    </TableCell>
                                  </TableRow>
                                ))}
                              </TableBody>
                            </Table>
                          ) : (
                            <p>No lab results recorded</p>
                          )}
                          <Button variant="link" className="p-0 h-auto mt-2 text-primary">
                            View all lab results
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                    <TabsContent value="doctors_notes">
                      <Card className="shadow-md">
                        <CardHeader>
                          <CardTitle className="flex items-center">
                            <FileText className="mr-2 text-primary" /> Doctor&apos;s Notes
                          </CardTitle>
                        </CardHeader>
                        <CardContent>
                          {profileData.doctorsNotes?.length ? (
                            profileData.doctorsNotes.map((note, index) => (
                              <p key={index} className="text-sm text-muted-foreground">
                                <strong>{note.doctor} ({new Date(note.date).toLocaleDateString()}):</strong> {note.note}
                              </p>
                            ))
                          ) : (
                            <p>No doctor&apos;s notes recorded</p>
                          )}
                          <Button variant="link" className="p-0 h-auto mt-2 text-primary">
                            View all notes
                          </Button>
                        </CardContent>
                      </Card>
                    </TabsContent>
                  </Tabs>
                </div>
              </div>

              <div className="mt-6">
                <h3 className="text-xl font-semibold mb-4">More Health Information</h3>
                <Accordion type="multiple" className="w-full space-y-4">
                  <AccordionItem value="medical_history" className="bg-card rounded-lg shadow-md">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline">
                      <History className="mr-3 h-5 w-5 text-primary" />
                      Medical History
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-sm">
                      {profileData.conditions?.length ? (
                        <>
                          <p><strong>Chronic Conditions:</strong> {profileData.conditions.map(c => `${c.name} (Diagnosed: ${new Date(c.diagnosedDate).toLocaleDateString()})`).join(', ')}</p>
                          <p><strong>Surgeries:</strong> None</p>
                          <p><strong>Family History:</strong> Not provided</p>
                          <p><strong>Immunizations:</strong> {profileData.vaccines?.map(v => `${v.name} (${new Date(v.date).toLocaleDateString()})`).join(', ') || 'None'}</p>
                        </>
                      ) : (
                        <p>No medical history recorded</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="imaging" className="bg-card rounded-lg shadow-md">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline">
                      <ScanLine className="mr-3 h-5 w-5 text-primary" />
                      Imaging Reports
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                      {profileData.imaging?.length ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                          {profileData.imaging.map((img, index) => (
                            <img
                              key={index}
                              src={img.url}
                              alt={`${img.type} ${new Date(img.date).toLocaleDateString()}`}
                              width={200}
                              height={150}
                              className="rounded shadow"
                            />
                          ))}
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground">No imaging reports available</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="vaccines" className="bg-card rounded-lg shadow-md">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline">
                      <Syringe className="mr-3 h-5 w-5 text-primary" />
                      Vaccination History
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-sm">
                      {profileData.vaccines?.length ? (
                        <ul className="list-disc pl-5 space-y-1 mt-2">
                          {profileData.vaccines.map((vaccine, index) => (
                            <li key={index}>{vaccine.name} - {new Date(vaccine.date).toLocaleDateString()}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-muted-foreground">No vaccination records available</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="visit_history" className="bg-card rounded-lg shadow-md">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline">
                      <CalendarDays className="mr-3 h-5 w-5 text-primary" />
                      Visit & Consultation History
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0">
                      {profileData.visitHistory?.length ? (
                        <Table>
                          <TableHeader>
                            <TableRow>
                              <TableHead>Date</TableHead>
                              <TableHead>Doctor</TableHead>
                              <TableHead>Reason</TableHead>
                              <TableHead>Type</TableHead>
                              <TableHead>Status</TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody className="text-sm">
                            {profileData.visitHistory.map((visit, index) => (
                              <TableRow key={index}>
                                <TableCell>{new Date(visit.date).toLocaleDateString()}</TableCell>
                                <TableCell>{visit.doctor}</TableCell>
                                <TableCell>{visit.reason}</TableCell>
                                <TableCell>{visit.type}</TableCell>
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
                        <p>No visit history available</p>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="my_files" className="bg-card rounded-lg shadow-md">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline">
                      <FileArchive className="mr-3 h-5 w-5 text-primary" />
                      My Files (Upload/Download)
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-sm">
                      <p className="mb-2">Manage your uploaded health documents and reports.</p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li><a href="#" className="text-primary hover:underline">Placeholder for files</a></li>
                      </ul>
                      <Button variant="outline" className="mt-4">
                        <Paperclip className="mr-2 h-4 w-4" /> Upload New File
                      </Button>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="access_logs" className="bg-card rounded-lg shadow-md">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline">
                      <Eye className="mr-3 h-5 w-5 text-primary" />
                      Access Logs
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-sm">
                      <p className="text-muted-foreground">
                        Placeholder for displaying who accessed your record, when, and what they viewed.
                      </p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="billing" className="bg-card rounded-lg shadow-md">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline">
                      <CreditCard className="mr-3 h-5 w-5 text-primary" />
                      Billing & Insurance
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-sm">
                      <p>Placeholder for billing and insurance information.</p>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="settings" className="bg-card rounded-lg shadow-md">
                    <AccordionTrigger className="p-6 text-lg font-medium hover:no-underline">
                      <Settings className="mr-3 h-5 w-5 text-primary" />
                      Profile Settings
                    </AccordionTrigger>
                    <AccordionContent className="p-6 pt-0 text-sm">
                      <p className="text-muted-foreground">
                        Manage account settings, notification preferences, and privacy controls.
                      </p>
                      <Button variant="outline" className="mt-2" asChild>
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