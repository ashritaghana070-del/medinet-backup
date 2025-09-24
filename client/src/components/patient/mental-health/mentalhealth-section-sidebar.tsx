import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Brain, 
  Users, 
  Calendar, 
  FileText, 
  BookOpen, 
  Mic, 
  Home, 
  Heart,
  Moon,
  TrendingUp,
  Activity,
  Smile,
  ChevronRight,
  Sparkles,
  Menu,
  X
} from "lucide-react";
import { Layout } from "../pages/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "../../../ui/card";
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import Aicounselingbot from './AICounselingBot';

interface MenuItem {
  title: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
  component: React.ComponentType<any>;
  description: string;
}

interface TherapyTool {
  name: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
}

// Section components
const MoodTrackerSection: React.FC = () => <div>Mood Tracker Section</div>;
const MoodAnalysisSection: React.FC = () => <div>Mood Analysis Section</div>;
const TherapistsSection: React.FC = () => <div>Therapists Section</div>;
const SessionsSection: React.FC = () => <div>Sessions Section</div>;
const ReportsSection: React.FC = () => <div>Reports Section</div>;
const ResourcesSection: React.FC = () => <div>Resources Section</div>;
const VoiceAgentSection: React.FC = () => <div>Voice Agent Section</div>;

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5 }
  }
} satisfies Variants;

const staggerChildren = {
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
} satisfies Variants;

const pulseAnimation = {
  scale: [1, 1.05, 1],
  transition: { duration: 2, repeat: Infinity }
};

const slideIn = {
  hidden: { x: -300, opacity: 0 },
  visible: { 
    x: 0, 
    opacity: 1,
    transition: { type: "spring", damping: 25, stiffness: 200 }
  },
  exit: { 
    x: -300, 
    opacity: 0,
    transition: { duration: 0.3 }
  }
} satisfies Variants;

const overlayFade = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1,
    transition: { duration: 0.3 }
  },
  exit: { 
    opacity: 0,
    transition: { duration: 0.3 }
  }
} satisfies Variants;

const DashboardSection: React.FC<{
  menuItems: MenuItem[];
  therapyTools: TherapyTool[];
}> = ({ menuItems, therapyTools }) => {
  const [activeTool, setActiveTool] = useState<number | null>(null);

  return (
    <div className="space-y-12">
      {/* Hero Section with Background Image */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="relative mb-8 py-16 px-6 rounded-xl overflow-hidden"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ 
            backgroundImage: 'url(https://static.vecteezy.com/system/resources/previews/004/928/056/non_2x/mental-health-awareness-with-meditation-background-free-vector.jpg)',
            filter: 'brightness(0.8)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/70 to-purple-900/60 z-1"></div>
        
        {/* Floating elements */}
        <motion.div 
          className="absolute top-10 left-10 text-yellow-300 opacity-60"
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <Sparkles size={24} />
        </motion.div>
        <motion.div 
          className="absolute bottom-10 right-10 text-pink-300 opacity-60"
          animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        >
          <Sparkles size={24} />
        </motion.div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.h1 
            className="text-4xl font-bold text-white mb-4 font-sans drop-shadow-md"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Your Mental Wellness Journey
          </motion.h1>
          <motion.p 
            className="text-xl text-white/90 max-w-2xl mx-auto font-sans mb-6 drop-shadow-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            MindWell empowers you with tools and resources to support your emotional wellbeing.
          </motion.p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link 
              to="/Mood-Tracker" 
              className="inline-flex items-center bg-white text-indigo-600 hover:bg-gray-100 py-3 px-8 rounded-full transition-colors text-sm font-medium shadow-lg"
            >
              Get Started
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <ChevronRight className="ml-1 h-4 w-4" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Menu Items Grid */}
      <motion.div 
        className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={staggerChildren}
        initial="hidden"
        animate="visible"
      >
        {menuItems.filter(item => item.url !== '/Mental-Health-dasboard').map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.url}
              variants={fadeIn}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3 }}
            >
              <Link to={item.url}>
                <Card className="h-full rounded-xl shadow-md hover:shadow-xl transition-all bg-white overflow-hidden group">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <motion.div 
                      className="p-3 rounded-full bg-blue-100 text-blue-600 group-hover:bg-blue-200 transition-colors"
                      whileHover={{ rotate: 10 }}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <div>
                      <CardTitle className="text-lg font-sans">{item.title}</CardTitle>
                      <p className="text-sm text-gray-500 font-sans">{item.description}</p>
                    </div>
                  </CardHeader>
                  <motion.div 
                    className="h-1 bg-gradient-to-r from-blue-400 to-purple-400"
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.3 }}
                  />
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Therapy Tools Section */}
      <motion.div 
        className="mt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.h2 
          className="text-2xl font-bold text-gray-900 mb-6 font-sans flex items-center"
          animate={pulseAnimation}
        >
          <Sparkles className="mr-2 text-yellow-500" size={20} />
          Therapy Tools
        </motion.h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {therapyTools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                onHoverStart={() => setActiveTool(index)}
                onHoverEnd={() => setActiveTool(null)}
              >
                <Card className="h-full rounded-xl shadow-md hover:shadow-xl transition-all bg-white overflow-hidden group">
                  <CardHeader className="flex flex-row items-center gap-4">
                    <motion.div 
                      className={`p-3 rounded-full ${tool.color} group-hover:scale-110 transition-transform`}
                      animate={activeTool === index ? { rotate: 10 } : { rotate: 0 }}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <div>
                      <CardTitle className="text-lg font-sans">{tool.name}</CardTitle>
                      <p className="text-sm text-gray-500 font-sans">{tool.description}</p>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <motion.div 
                      className="h-2 bg-gradient-to-r from-indigo-300 to-purple-300"
                      initial={{ width: 0 }}
                      whileHover={{ width: "100%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Animated Stats Section */}
      <motion.div 
        className="mt-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
      >
        <h3 className="text-xl font-bold mb-4 font-sans">Your Progress This Week</h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Mood Entries", value: 5 },
            { label: "Meditation", value: "120min" },
            { label: "Goals Met", value: "3/5" }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              className="text-center p-4 bg-white/10 rounded-lg backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              <motion.p 
                className="text-2xl font-bold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8 + index * 0.1, type: "spring" }}
              >
                {stat.value}
              </motion.p>
              <p className="text-sm opacity-80">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

const Mentalhealthhome: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const menuItems: MenuItem[] = [
    { 
      title: "Dashboard", 
      url: "/Mental-Health-dasboard", 
      icon: Home,
      component: DashboardSection,
      description: "Overview of your mental health journey"
    },
    { 
      title: "Mood Tracker", 
      url: "/Mood-Tracker", 
      icon: Brain,
      component: MoodTrackerSection,
      description: "Track and analyze your daily moods"
    },
    { 
      title: "Mood Analysis", 
      url: "/mood-analysis", 
      icon: FileText,
      component: MoodAnalysisSection,
      description: "View your mood patterns and insights"
    },
    { 
      title: "Therapists", 
      url: "/Mental-Health-consultaion", 
      icon: Users,
      component: TherapistsSection,
      description: "Connect with licensed professionals"
    },
    { 
      title: "Sessions", 
      url: "/Mental-Health-Professionals", 
      icon: Calendar,
      component: SessionsSection,
      description: "Schedule and manage therapy sessions"
    },
    { 
      title: "Reports", 
      url: "/Mental-Health-Report", 
      icon: FileText,
      component: ReportsSection,
      description: "View your progress reports"
    },
    { 
      title: "Resources", 
      url: "/MentalHealth-Resources", 
      icon: BookOpen,
      component: ResourcesSection,
      description: "Educational materials and tools"
    },
    { 
      title: "Community", 
      url: "/community", 
      icon: BookOpen,
      component: ResourcesSection,
      description: "Connect with others"
    },
    { 
      title: "Voice Agent", 
      url: "/Mental-Health-voice-agent", 
      icon: Mic,
      component: VoiceAgentSection,
      description: "Voice-enabled mental health support"
    },
  ];

  const therapyTools: TherapyTool[] = [
    {
      name: 'Mindfulness Meditation',
      description: 'Practice guided meditation to reduce stress and improve focus.',
      icon: Heart,
      color: 'bg-indigo-100 text-indigo-600'
    },
    {
      name: 'Journaling Prompts',
      description: 'Thoughtful prompts to help process emotions and gain clarity.',
      icon: FileText,
      color: 'bg-emerald-100 text-emerald-600'
    },
    {
      name: 'Breathing Exercises',
      description: 'Use controlled breathing to calm your mind and body.',
      icon: Smile,
      color: 'bg-amber-100 text-amber-600'
    },
    {
      name: 'Sleep Hygiene',
      description: 'Improve your sleep quality with science-backed techniques.',
      icon: Moon,
      color: 'bg-blue-100 text-blue-600'
    },
    {
      name: 'Mood Boosters',
      description: 'Quick activities to elevate your mood in minutes.',
      icon: TrendingUp,
      color: 'bg-purple-100 text-purple-600'
    },
    {
      name: 'Anxiety Relief',
      description: 'Tools to manage anxiety and panic symptoms.',
      icon: Activity,
      color: 'bg-rose-100 text-rose-600'
    },
  ];

  const ActiveSectionComponent = menuItems.find(item => item.url === pathname)?.component || DashboardSection;

  return (
    <Layout>
      <div className="flex min-h-screen bg-gradient-to-b from-indigo-50 to-white">
        {/* Hamburger Menu Button - Fixed with proper top spacing */}
        <motion.button
          className="fixed top-24 right-6 z-30 bg-white p-3 rounded-full shadow-lg"
          onClick={toggleSidebar}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>

        {/* Sidebar Overlay */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div
              className="fixed inset-0 bg-black/30 z-20"
              variants={overlayFade}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={toggleSidebar}
            />
          )}
        </AnimatePresence>

        {/* Sidebar - Increased top margin and width */}
        <AnimatePresence>
          {isSidebarOpen && (
            <motion.div 
              className="fixed top-24 left-6 bg-white z-20 shadow-xl rounded-xl overflow-hidden"
              variants={slideIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              style={{ 
                maxHeight: 'calc(100vh - 8rem)',
                width: '280px' // Increased width to prevent scrollbar on hover
              }}
            >
              <header className="sidebar-header p-4 border-b flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <motion.div
                    animate={{ rotate: [0, 10, 0] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Brain className="h-6 w-6 text-blue-600" />
                  </motion.div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900 font-sans">MindWell</h2>
                    <p className="text-xs text-gray-500 font-sans">Mental Health</p>
                  </div>
                </div>
                <button onClick={toggleSidebar} className="p-1 rounded-full hover:bg-gray-100">
                  
                </button>
              </header>

              <div className="sidebar-content overflow-y-auto py-4" style={{ maxHeight: 'calc(100vh - 14rem)' }}>
                <section className="sidebar-group">
                  <h3 className="sidebar-group-label px-4 py-2 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans">
                    Navigation
                  </h3>
                  <div className="sidebar-group-content">
                    <nav className="sidebar-menu">
                      {menuItems.map((item) => {
                        const Icon = item.icon;
                        return (
                          <motion.div 
                            key={item.title} 
                            className="sidebar-menu-item"
                            whileHover={{ x: 5 }}
                            transition={{ type: "spring", stiffness: 300 }}
                          >
                            <Link
                              to={item.url}
                              onClick={toggleSidebar}
                              className={`sidebar-menu-button w-full text-left flex items-center px-4 py-3 text-sm font-medium transition-colors font-sans ${
                                pathname === item.url
                                  ? 'bg-blue-100 text-blue-700 border-l-4 border-blue-600' 
                                  : 'text-gray-600 hover:bg-gray-50'
                              }`}
                            >
                              <motion.div
                                whileHover={{ scale: 1.2 }}
                                transition={{ type: "spring", stiffness: 400 }}
                              >
                                <Icon className="h-4 w-4 mr-3" />
                              </motion.div>
                              <span className="truncate">{item.title}</span>
                              {pathname === item.url && (
                                <motion.div
                                  className="ml-auto"
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  transition={{ type: "spring", stiffness: 500 }}
                                >
                                  <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                                </motion.div>
                              )}
                            </Link>
                          </motion.div>
                        );
                      })}
                    </nav>
                  </div>
                </section>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <motion.main 
          className="flex-1 overflow-auto p-8 mt-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ActiveSectionComponent 
                menuItems={menuItems}
                therapyTools={therapyTools}
              />
            </motion.div>
          </AnimatePresence>
        </motion.main>
        <Aicounselingbot />
      </div>
    </Layout>
  );
};

export default Mentalhealthhome;