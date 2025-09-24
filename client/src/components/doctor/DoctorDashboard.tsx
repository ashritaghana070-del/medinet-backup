
import React from 'react';
import { Layout } from '../../components/patient/pages/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../ui/tabs';
import { Button } from '../../ui/button';
import { Calendar, Clock, FileText, MessageCircle, User, Search } from 'lucide-react';
import { Badge } from '../../ui/badge';
import { useNavigate } from 'react-router-dom';

const DoctorDashboard = () => {
  const navigate = useNavigate();
  
  // Mock data - in a real app this would come from an API
  const upcomingAppointments = [
    { id: 1, patient: "Alex Johnson", age: 28, concern: "Anxiety", date: "2025-05-10", time: "10:30 AM", status: "Confirmed" },
    { id: 2, patient: "Emma Wilson", age: 34, concern: "Depression", date: "2025-05-10", time: "11:45 AM", status: "Confirmed" },
    { id: 3, patient: "Michael Brown", age: 42, concern: "Stress management", date: "2025-05-10", time: "2:15 PM", status: "Rescheduled" },
    { id: 4, patient: "Sarah Miller", age: 25, concern: "Sleep issues", date: "2025-05-11", time: "9:00 AM", status: "New patient" }
  ];

  const patientMessages = [
    { id: 1, patient: "Emma Wilson", message: "I've been feeling much better since our last session", date: "2025-05-09" },
    { id: 2, patient: "Alex Johnson", message: "I need to reschedule my appointment next week", date: "2025-05-08" },
  ];

  const pendingTasks = [
    { id: 1, task: "Review lab results for Michael Brown", deadline: "2025-05-11" },
    { id: 2, task: "Complete treatment plan for Emma Wilson", deadline: "2025-05-12" },
    { id: 3, task: "Sign off on prescription renewals", deadline: "2025-05-10" },
  ];

  return (
    <Layout>
      <div className="container mx-auto px-4 py-24 bg-gradient-to-b from-wellify-50/50 to-transparent">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-wellify-800">Doctor Dashboard</h1>
            <p className="text-wellify-600">Welcome back, Dr. Johnson</p>
          </div>
          
          <div className="mt-4 md:mt-0 flex gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Your Schedule
            </Button>
            <Button className="bg-wellify-600 hover:bg-wellify-700">
              <MessageCircle className="h-4 w-4 mr-2" />
              Start Consultation
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Summary Cards */}
          <Card className="bg-white/80 backdrop-blur-sm border-wellify-200">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <div className="p-2 bg-wellify-100 rounded-full mr-3">
                  <Clock className="h-5 w-5 text-wellify-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Today's Patients</p>
                  <h3 className="text-2xl font-bold text-wellify-800">8</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-wellify-200">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <div className="p-2 bg-wellify-100 rounded-full mr-3">
                  <MessageCircle className="h-5 w-5 text-wellify-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pending Messages</p>
                  <h3 className="text-2xl font-bold text-wellify-800">5</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-wellify-200">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <div className="p-2 bg-wellify-100 rounded-full mr-3">
                  <User className="h-5 w-5 text-wellify-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Patients</p>
                  <h3 className="text-2xl font-bold text-wellify-800">124</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-wellify-200">
            <CardContent className="pt-6">
              <div className="flex items-center">
                <div className="p-2 bg-wellify-100 rounded-full mr-3">
                  <FileText className="h-5 w-5 text-wellify-600" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Pending Tasks</p>
                  <h3 className="text-2xl font-bold text-wellify-800">{pendingTasks.length}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
          
          {/* Today's Schedule */}
          <Card className="lg:col-span-3 bg-white backdrop-blur-sm border-wellify-200">
            <CardHeader>
              <CardTitle className="text-wellify-800">Today's Appointments</CardTitle>
              <CardDescription>Your schedule for {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</CardDescription>
            </CardHeader>
            <CardContent>
              {upcomingAppointments.length > 0 ? (
                <div className="space-y-4">
                  {upcomingAppointments.map(appointment => (
                    <div key={appointment.id} className="flex flex-col sm:flex-row sm:items-center p-4 border rounded-md bg-white">
                      <div className="flex items-center">
                        <div className="p-2 bg-wellify-50 rounded-full mr-3">
                          <User className="h-5 w-5 text-wellify-600" />
                        </div>
                        <div>
                          <h4 className="font-semibold">{appointment.patient}</h4>
                          <p className="text-sm text-muted-foreground">Age: {appointment.age} • {appointment.concern}</p>
                          <p className="text-sm mt-1">{appointment.time}</p>
                        </div>
                      </div>
                      <div className="mt-3 sm:mt-0 sm:ml-auto flex flex-wrap items-center gap-2">
                        {appointment.status === "New patient" && (
                          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                            New patient
                          </Badge>
                        )}
                        {appointment.status === "Rescheduled" && (
                          <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                            Rescheduled
                          </Badge>
                        )}
                        <Button size="sm" variant="outline" className="ml-2">View Details</Button>
                        <Button size="sm" className="bg-wellify-600 hover:bg-wellify-700">Start Session</Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No appointments scheduled for today</p>
              )}
            </CardContent>
          </Card>
          
          {/* Tasks List */}
          <Card className="bg-white backdrop-blur-sm border-wellify-200">
            <CardHeader>
              <CardTitle className="text-wellify-800">Pending Tasks</CardTitle>
              <CardDescription>Tasks requiring your attention</CardDescription>
            </CardHeader>
            <CardContent>
              {pendingTasks.length > 0 ? (
                <div className="space-y-3">
                  {pendingTasks.map(task => (
                    <div key={task.id} className="p-3 border rounded-md bg-white">
                      <p className="font-medium">{task.task}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Due: {new Date(task.deadline).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted-foreground">No pending tasks</p>
              )}
            </CardContent>
          </Card>
          
          {/* Patient Messages */}
          <Card className="lg:col-span-3 bg-white backdrop-blur-sm border-wellify-200">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-wellify-800">Patient Communications</CardTitle>
                  <CardDescription>Recent messages from your patients</CardDescription>
                </div>
                <Button variant="outline" size="sm">View All</Button>
              </div>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="messages">
                <TabsList className="mb-4">
                  <TabsTrigger value="messages">Messages</TabsTrigger>
                  <TabsTrigger value="reports">Submitted Reports</TabsTrigger>
                </TabsList>
                
                <TabsContent value="messages">
                  {patientMessages.length > 0 ? (
                    <div className="space-y-4">
                      {patientMessages.map(msg => (
                        <div key={msg.id} className="flex items-start p-4 border rounded-md bg-white">
                          <div className="p-2 bg-wellify-50 rounded-full mr-3">
                            <MessageCircle className="h-5 w-5 text-wellify-600" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{msg.patient}</h4>
                            <p className="text-sm mt-1">{msg.message}</p>
                            <p className="text-xs text-muted-foreground mt-2">
                              {new Date(msg.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                            </p>
                          </div>
                          <Button size="sm" variant="ghost" className="ml-auto">Reply</Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted-foreground">No new messages</p>
                  )}
                </TabsContent>
                
                <TabsContent value="reports">
                  <p className="text-muted-foreground">No recent reports submitted by patients</p>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
          
          {/* Patient Search / Quick Access */}
          <Card className="lg:col-span-4 bg-white backdrop-blur-sm border-wellify-200">
            <CardHeader>
              <CardTitle className="text-wellify-800">Patient Lookup</CardTitle>
              <CardDescription>Find patient records quickly</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <div className="relative flex-grow">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <input 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-9 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    placeholder="Search patients by name or ID..."
                  />
                </div>
                <Button className="bg-wellify-600 hover:bg-wellify-700">Search</Button>
              </div>
              <div className="mt-6">
                <h4 className="font-medium mb-3">Recently Viewed Patients</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {["Emma Wilson", "Alex Johnson", "Michael Brown"].map((name, i) => (
                    <div key={i} className="p-3 border rounded-md hover:bg-wellify-50 cursor-pointer transition-colors">
                      <div className="flex items-center">
                        <div className="p-1 bg-wellify-100 rounded-full mr-2">
                          <User className="h-4 w-4 text-wellify-600" />
                        </div>
                        <span>{name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default DoctorDashboard;
