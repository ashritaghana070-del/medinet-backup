
import { useState } from "react"
import { Card, CardContent } from "../../../ui/card"
import { Button } from "../../../ui/button"
import { Badge } from "../../../ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "../../../ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../../ui/dialog"
import { Textarea } from "../../../ui/textarea"
import { Label } from "../../../ui/label"
import { Calendar, Clock, Video, Phone, MessageSquare, Play, Download, FileText, Plus, CheckCircle } from "lucide-react"

interface Session {
  id: string
  therapistName: string
  therapistImage: string
  date: Date
  duration: number
  type: "video" | "phone" | "chat"
  status: "upcoming" | "completed" | "cancelled"
  notes?: string
  recording?: string
}

const mockSessions: Session[] = [
  {
    id: "1",
    therapistName: "Dr. Sarah Johnson",
    therapistImage: "/placeholder.svg?height=40&width=40",
    date: new Date(Date.now() + 24 * 60 * 60 * 1000), // Tomorrow
    duration: 50,
    type: "video",
    status: "upcoming",
  },
  {
    id: "2",
    therapistName: "Dr. Michael Chen",
    therapistImage: "/placeholder.svg?height=40&width=40",
    date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
    duration: 50,
    type: "phone",
    status: "upcoming",
  },
  {
    id: "3",
    therapistName: "Dr. Sarah Johnson",
    therapistImage: "/placeholder.svg?height=40&width=40",
    date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // Last week
    duration: 50,
    type: "video",
    status: "completed",
    notes: "Discussed coping strategies for anxiety. Made good progress on breathing techniques.",
    recording: "session-recording-1.mp4",
  },
  {
    id: "4",
    therapistName: "Dr. Emily Rodriguez",
    therapistImage: "/placeholder.svg?height=40&width=40",
    date: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000), // 2 weeks ago
    duration: 50,
    type: "video",
    status: "completed",
    notes: "Worked on trauma processing using EMDR techniques. Client showed resilience.",
    recording: "session-recording-2.mp4",
  },
]

export default function Sessions() {
  const [selectedSession, setSelectedSession] = useState<Session | null>(null)
  const [sessionNotes, setSessionNotes] = useState("")

  const upcomingSessions = mockSessions.filter((s) => s.status === "upcoming")
  const pastSessions = mockSessions.filter((s) => s.status === "completed")

  const getTimeUntilSession = (date: Date) => {
    const now = new Date()
    const diff = date.getTime() - now.getTime()
    const hours = Math.floor(diff / (1000 * 60 * 60))
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60))

    if (hours < 24) {
      return `${hours}h ${minutes}m`
    } else {
      const days = Math.floor(hours / 24)
      return `${days} day${days > 1 ? "s" : ""}`
    }
  }

  const getSessionIcon = (type: Session["type"]) => {
    switch (type) {
      case "video":
        return <Video className="h-4 w-4" />
      case "phone":
        return <Phone className="h-4 w-4" />
      case "chat":
        return <MessageSquare className="h-4 w-4" />
    }
  }

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
          <Calendar className="h-8 w-8 text-blue-600" />
          My Sessions
        </h1>
        <p className="text-gray-600">Manage your therapy appointments and session history</p>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList>
            <TabsTrigger value="upcoming">Upcoming Sessions</TabsTrigger>
            <TabsTrigger value="past">Past Sessions</TabsTrigger>
          </TabsList>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Schedule New Session
          </Button>
        </div>

        <TabsContent value="upcoming" className="space-y-4">
          {upcomingSessions.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <Calendar className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Upcoming Sessions</h3>
                <p className="text-gray-600 mb-4">
                  Schedule your next therapy session to continue your mental health journey
                </p>
                <Button>Schedule Session</Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {upcomingSessions.map((session) => (
                <Card key={session.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={session.therapistImage || "/placeholder.svg"} />
                          <AvatarFallback>
                            {session.therapistName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>

                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">{session.therapistName}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {session.date.toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {session.date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                            </div>
                            <div className="flex items-center gap-1">
                              {getSessionIcon(session.type)}
                              <span className="capitalize">{session.type}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-sm font-medium text-gray-900">
                            Starts in {getTimeUntilSession(session.date)}
                          </div>
                          <div className="text-xs text-gray-500">{session.duration} minutes</div>
                        </div>
                        <Button>
                          <Play className="h-4 w-4 mr-2" />
                          Join Session
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          {pastSessions.length === 0 ? (
            <Card>
              <CardContent className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No Past Sessions</h3>
                <p className="text-gray-600">Your completed sessions will appear here</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pastSessions.map((session) => (
                <Card key={session.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={session.therapistImage || "/placeholder.svg"} />
                          <AvatarFallback>
                            {session.therapistName
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>

                        <div className="flex-1">
                          <h3 className="text-lg font-semibold text-gray-900">{session.therapistName}</h3>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                            <div className="flex items-center gap-1">
                              <Calendar className="h-4 w-4" />
                              {session.date.toLocaleDateString()}
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="h-4 w-4" />
                              {session.duration} minutes
                            </div>
                            <div className="flex items-center gap-1">
                              {getSessionIcon(session.type)}
                              <span className="capitalize">{session.type}</span>
                            </div>
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <CheckCircle className="h-3 w-3" />
                              Completed
                            </Badge>
                          </div>

                          {session.notes && (
                            <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                              <p className="text-sm text-gray-700">{session.notes}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        {session.recording && (
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            Recording
                          </Button>
                        )}
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" onClick={() => setSelectedSession(session)}>
                              <FileText className="h-4 w-4 mr-2" />
                              Notes
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Session Notes</DialogTitle>
                              <DialogDescription>
                                Session with {session.therapistName} on {session.date.toLocaleDateString()}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="therapist-notes">Therapist Notes</Label>
                                <Textarea
                                  id="therapist-notes"
                                  value={session.notes || ""}
                                  readOnly
                                  className="mt-2"
                                  rows={4}
                                />
                              </div>
                              <div>
                                <Label htmlFor="personal-notes">Your Personal Notes</Label>
                                <Textarea
                                  id="personal-notes"
                                  placeholder="Add your own reflections about this session..."
                                  value={sessionNotes}
                                  onChange={(e) => setSessionNotes(e.target.value)}
                                  className="mt-2"
                                  rows={4}
                                />
                              </div>
                              <Button className="w-full">Save Notes</Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}