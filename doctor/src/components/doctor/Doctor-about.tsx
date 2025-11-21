import React, { useState } from 'react';

// TypeScript interfaces
interface User {
  id: string;
  name: string;
  specialty: string;
  avatar: string;
  isMentor: boolean;
  badges: string[];
}

interface Post {
  id: string;
  title: string;
  content: string;
  author: User;
  timestamp: string;
  specialty: string;
  likes: number;
  comments: Comment[];
  isAnonymous: boolean;
}

interface Comment {
  id: string;
  content: string;
  author: User;
  timestamp: string;
}

interface Webinar {
  id: string;
  title: string;
  description: string;
  date: string;
  speaker: User;
  cmeCredits: number;
  isLive: boolean;
}

interface Specialty {
  id: string;
  name: string;
  icon: string;
  memberCount: number;
}

interface MentorshipProgram {
  id: string;
  title: string;
  description: string;
  mentor: User;
  capacity: number;
  currentParticipants: number;
}

interface JournalClub {
  id: string;
  title: string;
  article: string;
  date: string;
  moderator: User;
  participants: User[];
}

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
}

interface Article {
  id: string;
  title: string;
  excerpt: string;
  source: string;
  date: string;
  specialty: string;
}

interface CollaborationRoom {
  id: string;
  name: string;
  type: 'specialist' | 'hospital';
  participants: User[];
  lastMessage: string;
  timestamp: string;
}

interface RiskAlert {
  id: string;
  title: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: string;
}

// Mock data
const mockUsers: User[] = [
  { id: '1', name: 'Dr. Sarah Johnson', specialty: 'Cardiology', avatar: '👩‍⚕️', isMentor: true, badges: ['top-contributor', 'mentor-pro'] },
  { id: '2', name: 'Dr. Michael Chen', specialty: 'Pediatrics', avatar: '👨‍⚕️', isMentor: true, badges: ['research-expert'] },
  { id: '3', name: 'Dr. Lisa Rodriguez', specialty: 'Psychiatry', avatar: '👩‍⚕️', isMentor: false, badges: ['rising-star'] },
  { id: '4', name: 'Dr. James Wilson', specialty: 'Neurology', avatar: '👨‍⚕️', isMentor: true, badges: ['case-master'] },
  { id: '5', name: 'Dr. Emily Patel', specialty: 'Oncology', avatar: '👩‍⚕️', isMentor: false, badges: [] },
];

const mockSpecialties: Specialty[] = [
  { id: '1', name: 'Cardiology', icon: '❤️', memberCount: 1245 },
  { id: '2', name: 'Pediatrics', icon: '👶', memberCount: 987 },
  { id: '3', name: 'Psychiatry', icon: '🧠', memberCount: 876 },
  { id: '4', name: 'Neurology', icon: '🧠', memberCount: 765 },
  { id: '5', name: 'Oncology', icon: '🎗️', memberCount: 654 },
  { id: '6', name: 'Surgery', icon: '🔪', memberCount: 543 },
];

const mockPosts: Post[] = [
  {
    id: '1',
    title: 'New approach to treating atrial fibrillation',
    content: 'I\'ve been researching a new minimally invasive technique that shows promise for patients with persistent AFib. Would love to hear thoughts from others who have tried similar approaches.',
    author: mockUsers[0],
    timestamp: '2025-09-15T14:30:00Z',
    specialty: 'Cardiology',
    likes: 24,
    comments: [
      {
        id: '1',
        content: 'Interesting approach! I\'ve had success with a similar technique but modified for elderly patients.',
        author: mockUsers[3],
        timestamp: '2025-09-15T16:45:00Z'
      },
      {
        id: '2',
        content: 'Have you considered the long-term effects on cardiac rhythm?',
        author: mockUsers[4],
        timestamp: '2025-09-16T09:15:00Z'
      }
    ],
    isAnonymous: false
  },
  {
    id: '2',
    title: 'Managing ADHD in pediatric patients during summer break',
    content: 'With school out, many of my young patients are struggling with routine changes. What strategies have you found effective for maintaining treatment consistency during summer months?',
    author: mockUsers[1],
    timestamp: '2025-09-14T09:15:00Z',
    specialty: 'Pediatrics',
    likes: 17,
    comments: [],
    isAnonymous: false
  },
  {
    id: '3',
    title: 'Sensitive case: Patient with rare autoimmune disorder',
    content: 'I have a challenging case of a 34-year-old female presenting with symptoms that suggest a rare autoimmune disorder. Looking for insights from specialists who have encountered similar cases.',
    author: mockUsers[2],
    timestamp: '2025-09-16T11:20:00Z',
    specialty: 'Rheumatology',
    likes: 8,
    comments: [
      {
        id: '3',
        content: 'Sounds like it could be Sjögren\'s syndrome. Recommend checking for anti-SSA antibodies.',
        author: mockUsers[0],
        timestamp: '2025-09-16T13:30:00Z'
      }
    ],
    isAnonymous: true
  }
];

const mockWebinars: Webinar[] = [
  {
    id: '1',
    title: 'Advances in Cardiac Imaging',
    description: 'Explore the latest techniques in non-invasive cardiac imaging and their impact on patient outcomes.',
    date: '2025-09-20T18:00:00Z',
    speaker: mockUsers[0],
    cmeCredits: 1.5,
    isLive: false
  },
  {
    id: '2',
    title: 'Pediatric Mental Health First Aid - LIVE',
    description: 'Learn evidence-based approaches to addressing mental health crises in pediatric patients.',
    date: '2025-09-18T17:30:00Z',
    speaker: mockUsers[1],
    cmeCredits: 2.0,
    isLive: true
  },
  {
    id: '3',
    title: 'Oncology Breakthroughs in Immunotherapy',
    description: 'Discuss recent advances in cancer treatment using immunotherapy.',
    date: '2025-09-22T19:00:00Z',
    speaker: mockUsers[4],
    cmeCredits: 1.0,
    isLive: false
  }
];

const mockMentorshipPrograms: MentorshipProgram[] = [
  {
    id: '1',
    title: 'Cardiology Research Mentorship',
    description: 'Guidance on designing and publishing clinical research in cardiology',
    mentor: mockUsers[0],
    capacity: 5,
    currentParticipants: 3
  },
  {
    id: '2',
    title: 'Early Career Pediatric Practice',
    description: 'Transitioning from residency to independent practice',
    mentor: mockUsers[1],
    capacity: 8,
    currentParticipants: 6
  },
  {
    id: '3',
    title: 'Oncology Patient Care Mentorship',
    description: 'Best practices for managing complex oncology cases',
    mentor: mockUsers[4],
    capacity: 4,
    currentParticipants: 2
  }
];

const mockJournalClubs: JournalClub[] = [
  {
    id: '1',
    title: 'NEJM: New Alzheimer\'s Treatment Approaches',
    article: 'https://www.nejm.org/doi/full/10.1056/NEJMoa2202586',
    date: '2025-09-22T19:00:00Z',
    moderator: mockUsers[3],
    participants: [mockUsers[0], mockUsers[2], mockUsers[4]]
  },
  {
    id: '2',
    title: 'JAMA: Pediatric Vaccine Efficacy Study',
    article: 'https://jamanetwork.com/journals/jama/article-abstract/2802356',
    date: '2025-09-25T18:30:00Z',
    moderator: mockUsers[1],
    participants: [mockUsers[0]]
  },
  {
    id: '3',
    title: 'Lancet: AI in Diagnostic Imaging',
    article: 'https://www.thelancet.com/journals/lancet/article/PIIS0140-6736(23)00001-0/fulltext',
    date: '2025-09-28T20:00:00Z',
    moderator: mockUsers[4],
    participants: [mockUsers[1], mockUsers[2]]
  }
];

const mockBadges: Badge[] = [
  { id: '1', name: 'Top Contributor', description: 'Awarded for high-quality posts and comments', icon: '🏆' },
  { id: '2', name: 'Research Expert', description: 'Recognized for sharing valuable research insights', icon: '📊' },
  { id: '3', name: 'Mentor Pro', description: 'Provided exceptional guidance to peers', icon: '👨‍🏫' },
  { id: '4', name: 'Case Master', description: 'Submitted exceptional case studies', icon: '📋' },
  { id: '5', name: 'Rising Star', description: 'New member showing great promise', icon: '⭐' },
];

const mockArticles: Article[] = [
  {
    id: '1',
    title: 'Breakthrough in mRNA Vaccines for Cancer',
    excerpt: 'New study shows promising results in phase II trials for personalized cancer vaccines.',
    source: 'Nature Medicine',
    date: '2025-09-15',
    specialty: 'Oncology'
  },
  {
    id: '2',
    title: 'AI-Assisted Diagnosis in Radiology',
    excerpt: 'How machine learning is improving accuracy in detecting early-stage diseases.',
    source: 'Radiology Journal',
    date: '2025-09-14',
    specialty: 'Radiology'
  },
  {
    id: '3',
    title: 'Mental Health Impacts of Climate Change',
    excerpt: 'Emerging research on psychological effects of environmental changes.',
    source: 'The Lancet Psychiatry',
    date: '2025-09-16',
    specialty: 'Psychiatry'
  },
  {
    id: '4',
    title: 'New Guidelines for Hypertension Management',
    excerpt: 'Updated recommendations from the American Heart Association.',
    source: 'AHA Journal',
    date: '2025-09-13',
    specialty: 'Cardiology'
  }
];

const mockCollaborationRooms: CollaborationRoom[] = [
  {
    id: '1',
    name: 'Cardiology Specialists Group',
    type: 'specialist',
    participants: [mockUsers[0], mockUsers[3], mockUsers[4]],
    lastMessage: 'Discussing new stent technology',
    timestamp: '2025-09-20T15:45:00Z'
  },
  {
    id: '2',
    name: 'City General Hospital Coordination',
    type: 'hospital',
    participants: [mockUsers[1], mockUsers[2]],
    lastMessage: 'Patient transfer details',
    timestamp: '2025-09-19T14:30:00Z'
  },
  {
    id: '3',
    name: 'Oncology Consultation Network',
    type: 'specialist',
    participants: [mockUsers[4], mockUsers[0]],
    lastMessage: 'Reviewing chemo protocols',
    timestamp: '2025-09-21T10:15:00Z'
  }
];

const mockRiskAlerts: RiskAlert[] = [
  {
    id: '1',
    title: 'Critical Patient Alert',
    description: 'Patient ID: 45678 showing abnormal vital signs. Possible sepsis risk.',
    severity: 'high',
    timestamp: '2025-09-21T08:45:00Z'
  },
  {
    id: '2',
    title: 'Abnormal Lab Results',
    description: 'Elevated troponin levels in Patient ID: 12345. Recommend immediate cardiac evaluation.',
    severity: 'medium',
    timestamp: '2025-09-20T16:30:00Z'
  },
  {
    id: '3',
    title: 'Medication Interaction Warning',
    description: 'Potential interaction detected for Patient ID: 78901 between prescribed drugs.',
    severity: 'low',
    timestamp: '2025-09-19T11:15:00Z'
  }
];

const DoctorCommunityRoom: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'discussion' | 'specialties' | 'resources' | 'webinars' | 'collaboration' | 'mentorship' | 'journal-clubs'>('discussion');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-blue-600">MedConnect</div>
            <div className="ml-6 text-gray-500">Doctor Community Room</div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-md text-sm font-medium">
                Notifications <span className="bg-blue-600 text-white rounded-full px-2 py-1 text-xs ml-1">3</span>
              </button>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </div>
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-blue-200 flex items-center justify-center mr-2">👨‍⚕️</div>
              <span className="text-sm font-medium">Dr. Smith</span>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8 overflow-x-auto">
            {[
              { id: 'discussion', label: 'Discussion Forum' },
              { id: 'specialties', label: 'Specialties' },
              { id: 'resources', label: 'Articles & Blogs' },
              { id: 'webinars', label: 'Webinars & CME' },
              { id: 'collaboration', label: 'Collaboration' },
              { id: 'mentorship', label: 'Mentorship' },
              { id: 'journal-clubs', label: 'Journal Clubs' }
            ].map((tab) => (
              <button
                key={tab.id}
                className={`py-4 px-1 font-medium text-sm border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
                onClick={() => setActiveTab(tab.id as any)}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Recommendation Banner */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg shadow-md p-4 mb-4 text-white">
          <div className="flex items-center">
            <div className="mr-4 text-2xl">🤖</div>
            <div>
              <h3 className="font-bold">AI-Powered Case Matching</h3>
              <p className="text-sm">Our AI has found 3 cases and 2 research papers that match your interests</p>
            </div>
            <button className="ml-auto bg-white text-blue-600 px-4 py-1 rounded-md text-sm font-medium">View Matches</button>
          </div>
        </div>

        {/* AI-Powered Risk Alerts Banner */}
        <div className="bg-gradient-to-r from-red-500 to-orange-600 rounded-lg shadow-md p-4 mb-8 text-white">
          <div className="flex items-center">
            <div className="mr-4 text-2xl">⚠️</div>
            <div>
              <h3 className="font-bold">AI-Powered Risk Alerts</h3>
              <p className="text-sm">Real-time warnings about critical patients or abnormal reports</p>
            </div>
            <button className="ml-auto bg-white text-red-600 px-4 py-1 rounded-md text-sm font-medium">View All Alerts</button>
          </div>
        </div>

        {/* Tab Content */}
        {activeTab === 'discussion' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Discussion Forum</h2>
              <div className="flex space-x-4">
                <label className="flex items-center text-sm text-gray-600">
                  <input 
                    type="checkbox" 
                    className="rounded mr-2" 
                    checked={isAnonymous}
                    onChange={() => setIsAnonymous(!isAnonymous)}
                  />
                  Post Anonymously
                </label>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                  New Discussion
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-6">
                {mockPosts.map((post) => (
                  <div key={post.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                    {post.isAnonymous && (
                      <div className="flex items-center text-sm text-gray-500 mb-2">
                        <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
                        </svg>
                        Anonymous Post
                      </div>
                    )}
                    <div className="flex items-start">
                      <div className="flex-shrink-0 mr-4">
                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xl">
                          {post.isAnonymous ? '👤' : post.author.avatar}
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-lg font-medium text-gray-900">{post.title}</h3>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {post.specialty}
                          </span>
                        </div>
                        {!post.isAnonymous && (
                          <div className="mt-2 text-sm text-gray-600">
                            <span className="font-medium">{post.author.name}</span> • <span>{new Date(post.timestamp).toLocaleString()}</span>
                          </div>
                        )}
                        <p className="mt-4 text-gray-700">{post.content}</p>
                        <div className="mt-6 flex items-center space-x-4">
                          <button className="flex items-center text-sm text-gray-500 hover:text-gray-700">
                            <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905a3.61 3.61 0 01-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                            </svg>
                            <span>{post.likes}</span>
                          </button>
                          <button className="flex items-center text-sm text-gray-500 hover:text-gray-700">
                            <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                            </svg>
                            <span>{post.comments.length} comments</span>
                          </button>
                          <button className="flex items-center text-sm text-gray-500 hover:text-gray-700">
                            <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                            </svg>
                            <span>Share</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">AI Case Matching</h3>
                  <div className="bg-blue-50 p-4 rounded-md mb-4">
                    <div className="flex items-center mb-2">
                      <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">MATCH</span>
                      <span className="ml-2 text-sm font-medium">92% match to your specialty</span>
                    </div>
                    <p className="text-sm text-gray-700">Pediatric case study: Unexplained febrile seizures in 4-year-old</p>
                    <button className="mt-2 text-sm text-blue-600 font-medium hover:underline">View Case</button>
                  </div>
                  <button className="w-full text-center text-blue-600 text-sm font-medium hover:underline">
                    See all AI recommendations →
                  </button>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Top Specialties</h3>
                  <div className="space-y-3">
                    {mockSpecialties.slice(0, 5).map((specialty) => (
                      <div key={specialty.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-md transition-colors">
                        <div className="flex items-center">
                          <span className="mr-3 text-xl">{specialty.icon}</span>
                          <span className="font-medium">{specialty.name}</span>
                        </div>
                        <span className="text-sm text-gray-500">{specialty.memberCount} members</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Risk Alerts</h3>
                  <div className="space-y-4">
                    {mockRiskAlerts.slice(0, 2).map((alert) => (
                      <div key={alert.id} className="p-3 border rounded-md hover:border-red-300 transition-colors">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="font-medium text-gray-900">{alert.title}</h4>
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                            {alert.severity.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{alert.description}</p>
                        <p className="text-xs text-gray-500 mt-1">{new Date(alert.timestamp).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'specialties' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Medical Specialties</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mockSpecialties.map((specialty) => (
                <div key={specialty.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center mb-4">
                    <span className="text-4xl mr-4">{specialty.icon}</span>
                    <h3 className="text-xl font-bold text-gray-900">{specialty.name}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{specialty.memberCount} members</p>
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                    Join Community
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Research & Updates Feed</h2>
            <p className="text-gray-600 mb-8">Personalized feed of latest research & treatment updates.</p>
            <div className="space-y-6">
              {mockArticles.map((article) => (
                <div key={article.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-medium text-gray-900">{article.title}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {article.specialty}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4">{article.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{article.source}</span>
                    <span>{article.date}</span>
                  </div>
                  <button className="mt-4 text-sm text-blue-600 font-medium hover:underline">Read Full Article</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'webinars' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Webinars & CME</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {mockWebinars.map((webinar) => (
                <div key={webinar.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{webinar.title}</h3>
                    {webinar.isLive && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                        LIVE
                      </span>
                    )}
                  </div>
                  <p className="text-gray-700 mb-4">{webinar.description}</p>
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm mr-2">
                      {webinar.speaker.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{webinar.speaker.name}</p>
                      <p className="text-xs text-gray-500">{webinar.speaker.specialty}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                    <span>{new Date(webinar.date).toLocaleString()}</span>
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                      {webinar.cmeCredits} CME Credits
                    </span>
                  </div>
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                    Register Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'collaboration' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Collaboration Hub</h2>
            <p className="text-gray-600 mb-8">Secure communication with specialists & hospitals.</p>
            <div className="space-y-6">
              {mockCollaborationRooms.map((room) => (
                <div key={room.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{room.name}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
                      {room.type.charAt(0).toUpperCase() + room.type.slice(1)}
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4">Last message: {room.lastMessage}</p>
                  <div className="flex items-center mb-4">
                    <div className="flex -space-x-2">
                      {room.participants.slice(0, 3).map(participant => (
                        <div key={participant.id} className="w-8 h-8 rounded-full bg-blue-100 border-2 border-white flex items-center justify-center text-sm">
                          {participant.avatar}
                        </div>
                      ))}
                      {room.participants.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center text-xs font-medium">
                          +{room.participants.length - 3}
                        </div>
                      )}
                    </div>
                    <span className="ml-4 text-sm text-gray-600">{room.participants.length} participants</span>
                  </div>
                  <div className="text-sm text-gray-500">{new Date(room.timestamp).toLocaleString()}</div>
                  <button className="mt-4 w-full px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                    Join Chat
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Start New Collaboration</h3>
              <div className="flex space-x-4">
                <select className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Select Type (Specialist/Hospital)</option>
                  <option>Specialist</option>
                  <option>Hospital</option>
                </select>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                  Create Room
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'mentorship' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Mentorship Programs</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {mockMentorshipPrograms.map((program) => (
                <div key={program.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{program.title}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                      Mentorship
                    </span>
                  </div>
                  <p className="text-gray-700 mb-4">{program.description}</p>
                  
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm mr-2">
                      {program.mentor.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{program.mentor.name}</p>
                      <p className="text-xs text-gray-500">{program.mentor.specialty}</p>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <p className="text-sm text-gray-600 mb-1">Spots available</p>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div 
                        className="bg-blue-600 h-2.5 rounded-full transition-all duration-300" 
                        style={{ width: `${(program.currentParticipants / program.capacity) * 100}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{program.capacity - program.currentParticipants} spots left ({program.currentParticipants}/{program.capacity})</p>
                  </div>
                  
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                    Join Program
                  </button>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Mentor Match</h3>
              <p className="text-gray-600 mb-4">Find the perfect mentor based on your specialty, interests, and career goals.</p>
              <div className="flex space-x-4">
                <select className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Select Specialty</option>
                  {mockSpecialties.map(specialty => (
                    <option key={specialty.id}>{specialty.name}</option>
                  ))}
                </select>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                  Find Mentor
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'journal-clubs' && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Virtual Journal Clubs</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {mockJournalClubs.map((club) => (
                <div key={club.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-bold text-gray-900">{club.title}</h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                      Journal Club
                    </span>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-sm mr-2">
                      {club.moderator.avatar}
                    </div>
                    <div>
                      <p className="text-sm font-medium">Moderated by {club.moderator.name}</p>
                      <p className="text-xs text-gray-500">{club.moderator.specialty}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4">
                    <span className="font-medium">Article:</span> 
                    <a href={club.article} className="text-blue-600 hover:underline ml-1 block truncate">{club.article}</a>
                  </p>
                  
                  <div className="flex items-center justify-between mb-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <svg className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {new Date(club.date).toLocaleString()}
                    </div>
                    <div className="flex -space-x-2">
                      {club.participants.slice(0, 3).map(participant => (
                        <div key={participant.id} className="w-6 h-6 rounded-full bg-blue-100 border border-white flex items-center justify-center text-xs">
                          {participant.avatar}
                        </div>
                      ))}
                      {club.participants.length > 3 && (
                        <div className="w-6 h-6 rounded-full bg-gray-200 border border-white flex items-center justify-center text-xs">
                          +{club.participants.length - 3}
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <button className="w-full px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                    Join Discussion
                  </button>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Suggest a Journal Article</h3>
              <p className="text-gray-600 mb-4">Recommend an article for an upcoming journal club discussion.</p>
              <div className="flex space-x-4">
                <input 
                  type="text" 
                  placeholder="Paste article URL" 
                  className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button className="px-4 py-2 bg-blue-600 text-white rounded-md font-medium hover:bg-blue-700 transition-colors">
                  Suggest
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Community Recognition */}
        <div className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Community Recognition</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {mockBadges.map(badge => (
              <div key={badge.id} className="text-center p-4 border rounded-lg hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">{badge.icon}</div>
                <h4 className="font-medium text-gray-900">{badge.name}</h4>
                <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Telemedicine Practice Section */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Telemedicine Practice Rooms</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
              <h4 className="font-medium text-gray-900 mb-2">Practice Consultation</h4>
              <p className="text-sm text-gray-600 mb-4">Hone your telemedicine skills with simulated patient cases and receive feedback from peers.</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                Start Practice Session
              </button>
            </div>
            <div className="border rounded-lg p-4 hover:border-blue-300 transition-colors">
              <h4 className="font-medium text-gray-900 mb-2">Peer Observation</h4>
              <p className="text-sm text-gray-600 mb-4">Observe telemedicine consultations and provide constructive feedback to colleagues.</p>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md text-sm font-medium hover:bg-blue-700 transition-colors">
                Join Observation
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DoctorCommunityRoom;