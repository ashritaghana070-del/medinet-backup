
import React, { useState } from 'react';
import { Users, MessageSquare, Heart, Plus, Search, Filter, ThumbsUp, Calendar, MapPin, Stethoscope, UserCheck, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "../../../ui/card"; // Assuming shadcn/ui or similar
import { Button } from "../../../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../../../ui/tabs";
import { Input } from "../../../ui/input";
import { useNavigate } from "react-router-dom";

// Merged data structures with enhancements for mental health support
const supportGroups = [
  {
    id: 1,
    name: 'Anxiety Support Circle',
    description: 'A safe space to share experiences and coping strategies for anxiety.',
    members: 1247,
    category: 'Anxiety',
    meetingTime: 'Tuesdays 7PM ET',
    moderator: 'Dr. Sarah Johnson',
    active: true
  },
  {
    id: 2,
    name: 'Depression Recovery Network',
    description: 'Supporting each other through the journey of depression recovery.',
    members: 892,
    category: 'Depression',
    meetingTime: 'Sundays 6PM ET',
    moderator: 'Licensed Therapist',
    active: true
  },
  {
    id: 3,
    name: 'Mindfulness & Meditation Hub',
    description: 'Practice mindfulness together and share meditation techniques.',
    members: 2156,
    category: 'Wellness',
    meetingTime: 'Daily 8AM ET',
    moderator: 'Mindfulness Coach',
    active: true
  },
  {
    id: 4,
    name: 'Young Adults Mental Health',
    description: 'Peer support for adults aged 18-30 navigating mental health challenges.',
    members: 634,
    category: 'Age-Specific',
    meetingTime: 'Fridays 8PM ET',
    moderator: 'Peer Facilitator',
    active: true
  },
  {
    id: 5,
    name: 'Sleep & Wellness',
    description: 'Share tips and support for better sleep and overall wellness.',
    members: 122,
    category: 'Wellness',
    meetingTime: 'Wednesdays 9PM ET',
    moderator: 'Sleep Specialist',
    active: true
  },
  {
    id: 6,
    name: 'Stress Management',
    description: 'Learn effective techniques for managing daily stress.',
    members: 201,
    category: 'Stress',
    meetingTime: 'Mondays 6PM ET',
    moderator: 'Therapist',
    active: true
  }
];

const forumPosts = {
  patients: [
    {
      id: 1,
      title: 'Tips for managing work-related anxiety?',
      user: 'Anonymous_User',
      avatar: '👩‍💼',
      replies: 23,
      likes: 45,
      timeAgo: '2 hours ago',
      category: 'Anxiety',
      preview: 'I\'ve been struggling with anxiety at work lately, especially during meetings...',
      content: 'I\'ve been struggling with anxiety at work lately, especially during meetings...',
      type: 'question'
    },
    {
      id: 2,
      title: 'Celebrating small wins in depression recovery',
      user: 'HopefulJourney',
      avatar: '👨‍🎓',
      replies: 18,
      likes: 67,
      timeAgo: '4 hours ago',
      category: 'Depression',
      preview: 'Today I managed to get out of bed before noon and made myself breakfast...',
      content: 'Today I managed to get out of bed before noon and made myself breakfast...',
      type: 'post'
    },
    {
      id: 3,
      title: 'Meditation apps vs. guided sessions - what works?',
      user: 'MindfulMike',
      avatar: '👩‍🎨',
      replies: 31,
      likes: 29,
      timeAgo: '6 hours ago',
      category: 'Wellness',
      preview: 'I\'ve been trying different meditation approaches and wanted to share...',
      content: 'I\'ve been trying different meditation approaches and wanted to share...',
      type: 'question'
    }
  ],
  doctors: [
    {
      id: 1,
      title: 'Understanding Anxiety Disorders',
      user: 'Dr. Jennifer Wilson',
      specialty: 'Clinical Psychologist',
      avatar: '👩‍⚕️',
      replies: 15,
      likes: 45,
      timeAgo: '1 hour ago',
      category: 'Educational',
      preview: 'Common symptoms include persistent worry, restlessness...',
      content: 'Understanding Anxiety Disorders: Common symptoms include persistent worry, restlessness, and physical symptoms like rapid heartbeat. Remember, anxiety is treatable with proper care.',
      type: 'educational'
    },
    {
      id: 2,
      title: 'The importance of sleep hygiene in mental health',
      user: 'Dr. Michael Chen',
      specialty: 'Psychiatrist',
      avatar: '👨‍⚕️',
      replies: 22,
      likes: 67,
      timeAgo: '3 hours ago',
      category: 'Educational',
      preview: 'Establish a consistent sleep schedule...',
      content: 'The importance of sleep hygiene in mental health: Establish a consistent sleep schedule, create a relaxing bedtime routine, and limit screen time before bed.',
      type: 'educational'
    },
    {
      id: 3,
      title: 'Q&A Session: Cognitive Behavioral Therapy',
      user: 'Dr. Sarah Thompson',
      specialty: 'Therapist',
      avatar: '👩‍⚕️',
      replies: 34,
      likes: 89,
      timeAgo: '5 hours ago',
      category: 'Q&A',
      preview: 'I\'m here to answer your questions about CBT...',
      content: 'Q&A Session: I\'m here to answer your questions about cognitive behavioral therapy and its effectiveness in treating depression and anxiety disorders.',
      type: 'qa'
    }
  ]
};

const upcomingEvents = [
  {
    id: 1,
    title: 'Virtual Mental Health Awareness Workshop',
    date: '2024-01-25',
    time: '7:00 PM ET',
    type: 'Workshop',
    attendees: 145,
    host: 'MindWell Community',
    description: 'Learn about mental health stigma and how to be a supportive ally.',
    location: 'Virtual'
  },
  {
    id: 2,
    title: 'Group Meditation Session',
    date: '2024-01-26',
    time: '8:00 AM ET',
    type: 'Meditation',
    attendees: 78,
    host: 'Mindfulness Hub',
    description: 'Start your day with a guided 30-minute meditation session.',
    location: 'Virtual'
  },
  {
    id: 3,
    title: 'Anxiety Coping Strategies Webinar',
    date: '2024-01-28',
    time: '6:30 PM ET',
    type: 'Webinar',
    attendees: 203,
    host: 'Dr. Sarah Johnson',
    description: 'Learn evidence-based techniques for managing anxiety in daily life.',
    location: 'Virtual'
  }
];

// CommentPopup component (stubbed for completeness, can be implemented separately)
const CommentPopup = ({ isOpen, onClose, post, onLike, isLiked }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      <div className="bg-white p-6 rounded-lg max-w-md w-full">
        <h3 className="font-bold mb-4">{post.title || post.content.substring(0, 50)}</h3>
        <p>{post.content}</p>
        <div className="flex justify-end mt-4">
          <Button onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
};

const Community: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'groups' | 'forums' | 'events' | 'chats'>('groups');
  const [searchTerm, setSearchTerm] = useState('');
  const [joinedGroups, setJoinedGroups] = useState<number[]>([]);
  const [likedPosts, setLikedPosts] = useState<number[]>([]);
  const [selectedPost, setSelectedPost] = useState<any>(null);
  const [showComments, setShowComments] = useState(false);
  const [forumSubTab, setForumSubTab] = useState<'patients' | 'doctors'>('patients');

  const handleJoinGroup = (groupId: number) => {
    if (joinedGroups.includes(groupId)) {
      navigate(`/mental-health/group-chat/${groupId}`);
    } else {
      setJoinedGroups([...joinedGroups, groupId]);
    }
  };

  const handleLike = (postId: number) => {
    setLikedPosts(prev => prev.includes(postId) ? prev.filter(id => id !== postId) : [...prev, postId]);
  };

  const handleShowComments = (post: any) => {
    setSelectedPost(post);
    setShowComments(true);
  };

  const filteredGroups = supportGroups.filter(group => 
    group.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    group.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPosts = (type: 'patients' | 'doctors') => forumPosts[type].filter(post =>
    (post.title?.toLowerCase() || post.content.toLowerCase()).includes(searchTerm.toLowerCase())
  );

  const filteredEvents = upcomingEvents.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    event.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const PostCard = ({ post, isProfessional = false }: { post: any, isProfessional?: boolean }) => (
    <Card className="mb-4 hover:shadow-md transition-shadow border border-gray-200 rounded-xl">
      <CardContent className="p-6">
        <div className="flex items-start space-x-3">
          <div className="text-2xl">{post.avatar}</div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <h4 className="font-semibold text-sm">{post.user}</h4>
                {isProfessional && (
                  <>
                    <Stethoscope className="h-4 w-4 text-blue-600" />
                    <span className="text-xs text-gray-600">{post.specialty}</span>
                  </>
                )}
                <span className="text-xs text-gray-600">• {post.timeAgo}</span>
              </div>
              <span className="px-2 py-1 bg-purple-100 text-purple-700 text-xs rounded-full">
                {post.category}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">{post.title}</h3>
            <p className="text-gray-600 text-sm">{post.content}</p>
            <div className="flex items-center justify-between text-sm text-gray-600 pt-2">
              <div className="flex items-center space-x-4">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center space-x-1 ${likedPosts.includes(post.id) ? 'text-red-500' : 'text-gray-600'} hover:text-red-500 transition-colors`}
                >
                  <Heart className={`h-4 w-4 ${likedPosts.includes(post.id) ? 'fill-current' : ''}`} />
                  <span>{post.likes + (likedPosts.includes(post.id) ? 1 : 0)}</span>
                </button>
                <button 
                  onClick={() => handleShowComments(post)}
                  className="flex items-center space-x-1 text-gray-600 hover:text-blue-500 transition-colors"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>{post.replies || post.comments} {post.replies ? 'replies' : 'comments'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-8 bg-gradient-to-b from-gray-50 to-white min-h-screen p-4 md:p-8">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 text-white rounded-2xl p-8 text-center">
        <div className="flex items-center justify-center space-x-4">
          <Users className="w-12 h-12" />
          <div>
            <h1 className="text-4xl font-bold">Mental Health Community</h1>
            <p className="text-lg text-green-100 mt-2">Connect, share experiences, find support, and heal together in a safe space.</p>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as any)} className="bg-white rounded-xl shadow-sm border border-gray-100">
        <TabsList className="grid grid-cols-4">
          <TabsTrigger value="groups" className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Groups
          </TabsTrigger>
          <TabsTrigger value="forums" className="flex items-center gap-2">
            <MessageSquare className="h-5 w-5" />
            Forums
          </TabsTrigger>
          <TabsTrigger value="events" className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Events
          </TabsTrigger>
          <TabsTrigger value="chats" className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" />
            Chats
          </TabsTrigger>
        </TabsList>

        {/* Search and Filters */}
        <div className="p-6 border-b border-gray-200 flex items-center space-x-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={`Search ${activeTab}...`}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
            />
          </div>
          <Button variant="outline" className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Filter
          </Button>
          <Button className="bg-green-600 text-white hover:bg-green-700 flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Create
          </Button>
        </div>

        <TabsContent value="groups" className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.map((group) => {
              const isJoined = joinedGroups.includes(group.id);
              return (
                <Card key={group.id} className="hover:shadow-md transition-all border border-gray-200 rounded-xl">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{group.name}</CardTitle>
                      <div className={`w-3 h-3 rounded-full ${group.active ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                    </div>
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">{group.category}</span>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600">{group.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4" />
                        <span>{group.members.toLocaleString()} members</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{group.meetingTime}</span>
                      </div>
                    </div>
                    <div className="text-sm text-gray-600">
                      <strong>Moderator:</strong> {group.moderator}
                    </div>
                    <Button 
                      className="w-full" 
                      variant={isJoined ? "default" : "outline"}
                      onClick={() => handleJoinGroup(group.id)}
                    >
                      {isJoined ? 'Joined - Enter Chat' : 'Join Group'}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        <TabsContent value="forums" className="p-6">
          <Tabs value={forumSubTab} onValueChange={(value) => setForumSubTab(value as any)} className="mb-6">
            <TabsList className="grid grid-cols-2">
              <TabsTrigger value="patients" className="flex items-center gap-2">
                <UserCheck className="h-4 w-4" />
                Patients
              </TabsTrigger>
              <TabsTrigger value="doctors" className="flex items-center gap-2">
                <Stethoscope className="h-4 w-4" />
                Doctors
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <Card className="p-4 mb-6">
            <div className="flex items-center space-x-3">
              <div className="text-2xl">👤</div>
              <Input 
                placeholder="Share your experience, ask a question, or start a discussion..."
                className="flex-1"
              />
              <Button size="sm" className="bg-green-600 text-white">
                <Plus className="h-4 w-4 mr-1" />
                Post
              </Button>
            </div>
          </Card>

          <div className="space-y-4">
            {filteredPosts(forumSubTab).map((post) => (
              <PostCard 
                key={post.id} 
                post={post} 
                isProfessional={forumSubTab === 'doctors'} 
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="events" className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-md transition-all border border-gray-200 rounded-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{event.title}</CardTitle>
                    <span className="px-2 py-1 bg-orange-100 text-orange-700 text-xs rounded-full">{event.type}</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{event.description}</p>
                  <div className="space-y-2 text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(event.date).toLocaleDateString()} at {event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{event.location} - Hosted by {event.host}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{event.attendees} attendees</span>
                    </div>
                  </div>
                  <Button className="w-full bg-orange-600 text-white hover:bg-orange-700">
                    Join Event
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="chats" className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGroups.filter(group => joinedGroups.includes(group.id)).map((group) => (
              <Card key={group.id} className="hover:shadow-md transition-all border border-gray-200 rounded-xl">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{group.name}</CardTitle>
                    <div className={`w-3 h-3 rounded-full ${group.active ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{group.description}</p>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      <span>{group.members} members</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" />
                      <span>Active</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full bg-green-600 text-white hover:bg-green-700"
                    onClick={() => navigate(`/mental-health/group-chat/${group.id}`)}
                  >
                    Enter Chat
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          {joinedGroups.length === 0 && (
            <p className="text-center text-gray-600">Join groups from the Groups tab to access chats.</p>
          )}
        </TabsContent>
      </Tabs>

      {/* Comment Popup */}
      {selectedPost && (
        <CommentPopup
          isOpen={showComments}
          onClose={() => setShowComments(false)}
          post={selectedPost}
          onLike={handleLike}
          isLiked={likedPosts.includes(selectedPost.id)}
        />
      )}
    </div>
  );
};

export default Community;