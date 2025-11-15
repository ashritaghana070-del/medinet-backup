import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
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
  X,
  Zap,
  Target,
  Shield,
  Leaf,
  BarChart3,
  History,
  Lightbulb,
  TrendingDown,
  Clock,
  Calendar as CalendarIcon,
  Star,
  Award,
  TargetIcon,
  Frown,
  Meh,
  Laugh,
  CheckCircle,
  RotateCcw,
  Play,
  MessageCircle,
  Sun,
  ArrowLeft,
  Activity as ActivityIcon,
  Cloud,
  Waves,
  Mountain,
  Bird,
  Palette,
  Sparkle
} from "lucide-react";
import { Layout } from "../pages/Layout";
import { Card, CardHeader, CardTitle, CardContent } from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Progress } from "@radix-ui/react-progress";
import { motion, AnimatePresence } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { useToast } from "../../../hooks/use-toast";
import { format, parseISO, differenceInDays, eachDayOfInterval, subDays } from "date-fns";

// Enhanced interfaces
interface MenuItem {
  title: string;
  url: string;
  icon: React.ComponentType<any>;
  component: React.FC<any>;
  description: string;
  badge?: string;
  gradient: string;
}

interface TherapyTool {
  name: string;
  description: string;
  icon: React.ComponentType<any>;
  color: string;
  gradient: string;
  duration: string;
  intensity: 'Low' | 'Medium' | 'High';
  category: string;
}

interface MoodEntry {
  id: string;
  mood: number;
  emoji: string;
  label: string;
  timestamp: Date;
  notes?: string;
  tags: string[];
  energyLevel: number;
  stressLevel: number;
  date: string;
}

interface MoodStat {
  label: string;
  value: string;
  icon: React.ComponentType<any>;
  color: string;
  trend?: number;
  description: string;
  gradient: string;
}

// Mood Store (Zustand implementation)
import { create } from 'zustand';

interface MoodStore {
  moodEntries: MoodEntry[];
  addMoodEntry: (entry: Omit<MoodEntry, 'id'>) => void;
  updateMoodEntry: (id: string, updates: Partial<MoodEntry>) => void;
  deleteMoodEntry: (id: string) => void;
}

export const useMoodStore = create<MoodStore>((set) => ({
  moodEntries: [],
  addMoodEntry: (entry) => 
    set((state) => ({
      moodEntries: [...state.moodEntries, { ...entry, id: Date.now().toString() }]
    })),
  updateMoodEntry: (id, updates) =>
    set((state) => ({
      moodEntries: state.moodEntries.map(entry =>
        entry.id === id ? { ...entry, ...updates } : entry
      )
    })),
  deleteMoodEntry: (id) =>
    set((state) => ({
      moodEntries: state.moodEntries.filter(entry => entry.id !== id)
    }))
}));

// Mood types and emojis
export const moodEmojis = [
  { value: 1, emoji: '😢', label: 'Very Sad', gradient: 'from-blue-400 to-indigo-500' },
  { value: 2, emoji: '😔', label: 'Sad', gradient: 'from-purple-400 to-blue-500' },
  { value: 3, emoji: '😐', label: 'Neutral', gradient: 'from-amber-400 to-orange-500' },
  { value: 4, emoji: '😊', label: 'Happy', gradient: 'from-green-400 to-emerald-500' },
  { value: 5, emoji: '😄', label: 'Very Happy', gradient: 'from-yellow-400 to-amber-500' },
];

// Theme Context
const ThemeContext = React.createContext({
  theme: 'light',
  toggleTheme: () => {},
});

export const useTheme = () => React.useContext(ThemeContext);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Enhanced Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      duration: 0.6, 
      ease: [0.25, 0.46, 0.45, 0.94] 
    } 
  }
};

const staggerContainer: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2
    }
  }
};

const scaleIn: Variants = {
  hidden: { scale: 0.8, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

const slideInLeft: Variants = {
  hidden: { x: -50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

const slideInRight: Variants = {
  hidden: { x: 50, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15
    }
  }
};

const floatingAnimation = {
  y: [0, -10, 0],
  transition: {
    duration: 4,
    repeat: Infinity
  }
};

const pulseGlow = {
  scale: [1, 1.05, 1],
  boxShadow: [
    "0 0 0 0 rgba(99, 102, 241, 0.4)",
    "0 0 0 10px rgba(99, 102, 241, 0)",
    "0 0 0 0 rgba(99, 102, 241, 0)"
  ],
  transition: {
    duration: 3,
    repeat: Infinity
  }
};

// Enhanced Therapy Tools with Categories
const enhancedTherapyTools: TherapyTool[] = [
  {
    name: 'Mindfulness Meditation',
    description: 'Guided sessions to cultivate presence and reduce stress through focused awareness.',
    icon: Brain,
    color: 'bg-gradient-to-br from-indigo-500 to-purple-600',
    gradient: 'from-indigo-500 to-purple-600',
    duration: '10-20 min',
    intensity: 'Low',
    category: 'Meditation'
  },
  {
    name: 'Gratitude Journaling',
    description: 'Curated writing exercises to explore thoughts and cultivate positive mindset.',
    icon: FileText,
    color: 'bg-gradient-to-br from-emerald-500 to-green-600',
    gradient: 'from-emerald-500 to-green-600',
    duration: '5-15 min',
    intensity: 'Medium',
    category: 'Journaling'
  },
  {
    name: 'Breathing Exercises',
    description: 'Techniques to regulate your nervous system and find calm in moments of stress.',
    icon: Activity,
    color: 'bg-gradient-to-br from-amber-500 to-orange-600',
    gradient: 'from-amber-500 to-orange-600',
    duration: '3-10 min',
    intensity: 'Low',
    category: 'Breathing'
  },
  {
    name: 'Sleep Sanctuary',
    description: 'Science-backed routines to improve sleep quality and establish healthy patterns.',
    icon: Moon,
    color: 'bg-gradient-to-br from-blue-500 to-cyan-600',
    gradient: 'from-blue-500 to-cyan-600',
    duration: 'Varies',
    intensity: 'Medium',
    category: 'Sleep'
  },
  {
    name: 'Mood Elevation',
    description: 'Quick, effective activities designed to uplift your spirits instantly.',
    icon: TrendingUp,
    color: 'bg-gradient-to-br from-purple-500 to-pink-600',
    gradient: 'from-purple-500 to-pink-600',
    duration: '2-5 min',
    intensity: 'Low',
    category: 'Mood'
  },
  {
    name: 'Anxiety Relief',
    description: 'Immediate tools and techniques to manage anxiety symptoms effectively.',
    icon: Shield,
    color: 'bg-gradient-to-br from-rose-500 to-red-600',
    gradient: 'from-rose-500 to-red-600',
    duration: '5-15 min',
    intensity: 'Medium',
    category: 'Anxiety'
  },
];

// Enhanced Mood Tracker Component with Beautiful Design
const MoodTracker: React.FC<{ className?: string }> = ({ className }) => {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState<'mood' | 'details' | 'completion'>('mood');
  const [notes, setNotes] = useState('');
  const [energyLevel, setEnergyLevel] = useState(3);
  const [stressLevel, setStressLevel] = useState(3);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const { addMoodEntry, moodEntries } = useMoodStore();
  const { toast } = useToast();

  const moodOptions = [
    { level: 1, emoji: '😢', label: 'Very Sad', gradient: 'from-blue-400 to-indigo-500', bgColor: 'bg-blue-500/10' },
    { level: 2, emoji: '😔', label: 'Sad', gradient: 'from-purple-400 to-blue-500', bgColor: 'bg-purple-500/10' },
    { level: 3, emoji: '😐', label: 'Neutral', gradient: 'from-amber-400 to-orange-500', bgColor: 'bg-amber-500/10' },
    { level: 4, emoji: '😊', label: 'Happy', gradient: 'from-green-400 to-emerald-500', bgColor: 'bg-green-500/10' },
    { level: 5, emoji: '😄', label: 'Very Happy', gradient: 'from-yellow-400 to-amber-500', bgColor: 'bg-yellow-500/10' },
  ];

  const tagOptions = [
    'Work', 'Family', 'Friends', 'Exercise', 'Relaxed', 'Stressed', 
    'Creative', 'Productive', 'Tired', 'Energetic', 'Social', 'Alone',
    'Nature', 'Learning', 'Achievement', 'Challenge'
  ];

  const handleMoodSelect = (moodLevel: number) => {
    setSelectedMood(moodLevel);
    setTimeout(() => setCurrentStep('details'), 600);
  };

  const handleSubmit = async () => {
    if (selectedMood === null) return;
    
    setIsSubmitting(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newEntry: Omit<MoodEntry, 'id'> = {
      mood: selectedMood,
      emoji: moodOptions.find(m => m.level === selectedMood)?.emoji || '😐',
      label: moodOptions.find(m => m.level === selectedMood)?.label || 'Neutral',
      timestamp: new Date(),
      notes: notes.trim() || undefined,
      tags: selectedTags,
      energyLevel,
      stressLevel,
      date: new Date().toISOString()
    };
    
    addMoodEntry(newEntry);
    setShowCelebration(true);
    setCurrentStep('completion');
    setIsSubmitting(false);
    
    toast({
      title: "Mood Recorded! 🌟",
      description: `Successfully logged your ${moodOptions.find(m => m.level === selectedMood)?.label} mood.`,
      duration: 3000,
    });
    
    setTimeout(() => setShowCelebration(false), 3000);
  };

  const resetTracker = () => {
    setSelectedMood(null);
    setNotes('');
    setEnergyLevel(3);
    setStressLevel(3);
    setSelectedTags([]);
    setCurrentStep('mood');
  };

  return (
    <div className={`w-full max-w-6xl mx-auto ${className}`}>
      <AnimatePresence>
        {showCelebration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-blue-500/20 backdrop-blur-xl" />
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              className="relative z-10 text-center"
            >
              <motion.div
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0]
                }}
                transition={{ duration: 2 }}
                className="text-8xl mb-6"
              >
                🎉
              </motion.div>
              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-white bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 px-8 py-4 rounded-3xl shadow-2xl mb-4"
              >
                Mood Recorded Successfully!
              </motion.h3>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-white/90 text-lg"
              >
                Thank you for checking in with yourself today
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="bg-gradient-to-br from-white via-blue-50/30 to-purple-50/30 rounded-3xl shadow-2xl overflow-hidden border border-white/60 backdrop-blur-sm"
      >
        {/* Header with Animated Background */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
          </div>
          
          {/* Floating Elements */}
          <motion.div 
            className="absolute top-4 left-8 text-white/20"
            animate={{ y: [0, -10, 0] }}
            transition={floatingAnimation.transition}
          >
            <Cloud size={40} />
          </motion.div>
          <motion.div 
            className="absolute bottom-4 right-8 text-white/20"
            animate={{ y: [0, -10, 0] }}
            transition={{ 
              ...floatingAnimation.transition, 
              delay: 2 
            }}
          >
            <Sparkle size={32} />
          </motion.div>
          
          <div className="relative z-10 p-8 text-white">
            <div className="flex items-center justify-between mb-4">
              <div>
                <motion.h2 
                  className="text-3xl font-bold font-sans mb-2"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  How are you feeling?
                </motion.h2>
                <motion.p 
                  className="text-indigo-100 text-lg"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Take a moment to check in with your emotions
                </motion.p>
              </div>
              <motion.div
                animate={{ rotate: [0, 10, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Sparkles className="h-8 w-8 text-yellow-300" />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="px-8 pt-6">
          <div className="flex items-center justify-between mb-8">
            {['mood', 'details', 'completion'].map((step, index) => (
              <div key={step} className="flex items-center flex-1">
                <motion.div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-semibold text-sm border-2 backdrop-blur-sm ${
                    currentStep === step
                      ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white border-transparent shadow-lg'
                      : index < ['mood', 'details', 'completion'].indexOf(currentStep)
                      ? 'bg-green-500 text-white border-transparent shadow-lg'
                      : 'bg-white/80 text-gray-400 border-gray-200 shadow-sm'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                >
                  {index < ['mood', 'details', 'completion'].indexOf(currentStep) ? (
                    <CheckCircle className="h-6 w-6" />
                  ) : (
                    index + 1
                  )}
                </motion.div>
                {index < 2 && (
                  <div
                    className={`flex-1 h-1 mx-4 rounded-full ${
                      index < ['mood', 'details', 'completion'].indexOf(currentStep)
                        ? 'bg-gradient-to-r from-green-400 to-emerald-500'
                        : 'bg-gray-200'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-8">
          <AnimatePresence mode="wait">
            {currentStep === 'mood' && (
              <motion.div
                key="mood"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="text-center"
              >
                <motion.h3 
                  className="text-2xl font-bold text-gray-800 mb-8"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  Select your current mood
                </motion.h3>
                
                <div className="grid grid-cols-5 gap-4 mb-8">
                  {moodOptions.map((mood) => (
                    <motion.button
                      key={mood.level}
                      whileHover={{ 
                        scale: 1.1, 
                        y: -5,
                        transition: { type: "spring", stiffness: 400 }
                      }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleMoodSelect(mood.level)}
                      className={`p-6 rounded-2xl transition-all backdrop-blur-sm border-2 ${
                        selectedMood === mood.level
                          ? `bg-gradient-to-br ${mood.gradient} text-white shadow-2xl scale-110 border-transparent`
                          : `${mood.bgColor} text-gray-700 shadow-lg hover:shadow-xl border-white/50`
                      }`}
                    >
                      <motion.div
                        animate={selectedMood === mood.level ? { scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.5 }}
                        className="text-4xl mb-3"
                      >
                        {mood.emoji}
                      </motion.div>
                      <div className="text-sm font-medium">{mood.label}</div>
                    </motion.button>
                  ))}
                </div>
                
                <motion.p 
                  className="text-gray-500 text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Choose the face that best represents how you're feeling right now
                </motion.p>
              </motion.div>
            )}

            {currentStep === 'details' && selectedMood && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <motion.h3 
                  className="text-2xl font-bold text-gray-800 mb-6"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Tell us more about your day
                </motion.h3>
                
                {/* Selected Mood Display */}
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="flex items-center justify-center mb-8"
                >
                  <div className={`bg-gradient-to-br ${moodOptions.find(m => m.level === selectedMood)?.gradient} text-white px-8 py-4 rounded-2xl shadow-xl backdrop-blur-sm`}>
                    <div className="flex items-center gap-4">
                      <motion.span 
                        className="text-4xl"
                        animate={{ 
                          scale: [1, 1.2, 1],
                          rotate: [0, 5, -5, 0]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        {moodOptions.find(m => m.level === selectedMood)?.emoji}
                      </motion.span>
                      <div>
                        <div className="text-2xl font-bold">
                          {moodOptions.find(m => m.level === selectedMood)?.label}
                        </div>
                        <div className="text-white/80 text-sm">Current Selection</div>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Energy and Stress Levels */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                    <label className="block text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Zap className="h-5 w-5 text-yellow-500" />
                      Energy Level
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <motion.button
                          key={level}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setEnergyLevel(level)}
                          className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all backdrop-blur-sm ${
                            energyLevel >= level
                              ? 'bg-gradient-to-br from-yellow-400 to-amber-500 text-white shadow-md'
                              : 'bg-white/80 text-gray-600 hover:bg-white shadow-sm border border-white/50'
                          }`}
                        >
                          {level}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg">
                    <label className="block text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                      <Waves className="h-5 w-5 text-blue-500" />
                      Stress Level
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((level) => (
                        <motion.button
                          key={level}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setStressLevel(level)}
                          className={`flex-1 py-3 rounded-xl text-sm font-medium transition-all backdrop-blur-sm ${
                            stressLevel >= level
                              ? 'bg-gradient-to-br from-blue-400 to-cyan-500 text-white shadow-md'
                              : 'bg-white/80 text-gray-600 hover:bg-white shadow-sm border border-white/50'
                          }`}
                        >
                          {level}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-8">
                  <label className="block text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Palette className="h-5 w-5 text-purple-500" />
                    What influenced your mood today?
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {tagOptions.map((tag) => (
                      <motion.button
                        key={tag}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => {
                          setSelectedTags(prev =>
                            prev.includes(tag)
                              ? prev.filter(t => t !== tag)
                              : [...prev, tag]
                          );
                        }}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all backdrop-blur-sm border ${
                          selectedTags.includes(tag)
                            ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md border-transparent'
                            : 'bg-white/80 text-gray-700 hover:bg-white shadow-sm border-white/50'
                        }`}
                      >
                        {tag}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="mb-8">
                  <label className="block text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <FileText className="h-5 w-5 text-green-500" />
                    Additional notes (optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="How was your day? What made you feel this way? Share anything that's on your mind..."
                    className="w-full h-32 px-4 py-3 rounded-2xl border border-white/50 bg-white/60 backdrop-blur-sm focus:border-indigo-300 focus:ring-2 focus:ring-indigo-200 resize-none transition-all placeholder-gray-500"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex gap-4">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setCurrentStep('mood')}
                    className="flex-1 py-4 px-6 bg-white/80 text-gray-700 rounded-2xl font-semibold hover:bg-white transition-all backdrop-blur-sm border border-white/50 shadow-lg"
                  >
                    Back
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="flex-1 py-4 px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-semibold shadow-xl hover:shadow-2xl disabled:opacity-50 transition-all backdrop-blur-sm"
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-3">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <Sparkles className="h-5 w-5" />
                        </motion.div>
                        Recording Your Mood...
                      </div>
                    ) : (
                      'Complete Entry ✨'
                    )}
                  </motion.button>
                </div>
              </motion.div>
            )}

            {currentStep === 'completion' && (
              <motion.div
                key="completion"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                  className="w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl"
                >
                  <CheckCircle className="h-12 w-12 text-white" />
                </motion.div>
                
                <motion.h3 
                  className="text-3xl font-bold text-gray-800 mb-4"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  Mood Recorded! 🎉
                </motion.h3>
                <motion.p 
                  className="text-gray-600 text-lg mb-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Thank you for checking in with yourself today.
                </motion.p>
                <motion.p 
                  className="text-gray-500 mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  Regular mood tracking helps you understand your emotional patterns and grow.
                </motion.p>

                <div className="flex gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={resetTracker}
                    className="px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all"
                  >
                    Track Another Mood
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {/* Navigate to analysis */}}
                    className="px-8 py-4 bg-white/80 text-gray-700 rounded-2xl font-semibold hover:bg-white transition-all backdrop-blur-sm border border-white/50 shadow-lg"
                  >
                    View Insights
                  </motion.button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

// AI Counseling Bot Component with Enhanced Design
const Aicounselingbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const [conversation, setConversation] = useState<Array<{ type: 'user' | 'bot'; text: string }>>([]);

  const handleSendMessage = () => {
    if (!message.trim()) return;
    
    const userMessage = { type: 'user' as const, text: message };
    setConversation(prev => [...prev, userMessage]);
    setMessage('');
    
    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "I understand how you're feeling. Would you like to talk more about that?",
        "That sounds challenging. Remember to be kind to yourself during difficult times.",
        "Thank you for sharing. It's brave of you to open up about your feelings.",
        "I'm here to listen. What else is on your mind?",
        "That's a common feeling. Many people experience similar emotions."
      ];
      const botMessage = { 
        type: 'bot' as const, 
        text: responses[Math.floor(Math.random() * responses.length)] 
      };
      setConversation(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <>
      <motion.button
        className="fixed bottom-8 right-8 bg-gradient-to-r from-indigo-500 to-purple-600 text-white p-5 rounded-3xl shadow-2xl z-40 backdrop-blur-sm border border-white/20"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        animate={pulseGlow}
      >
        <Brain className="h-7 w-7" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed bottom-28 right-8 w-96 bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl z-50 border border-white/50"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 rounded-t-3xl text-white relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: [0, 10, -5, 0] }}
                      transition={{ duration: 4, repeat: Infinity }}
                    >
                      <Brain className="h-7 w-7" />
                    </motion.div>
                    <div>
                      <h3 className="font-bold text-lg">Mindful Companion</h3>
                      <p className="text-indigo-100 text-sm">Here to listen and support you</p>
                    </div>
                  </div>
                  <motion.button 
                    onClick={() => setIsOpen(false)} 
                    className="text-white/80 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="h-5 w-5" />
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Conversation */}
            <div className="h-80 overflow-y-auto p-4 space-y-4">
              {conversation.map((msg, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-xs rounded-2xl p-4 backdrop-blur-sm ${
                      msg.type === 'user'
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-br-none shadow-lg'
                        : 'bg-white/80 text-gray-800 rounded-bl-none shadow-lg border border-white/50'
                    }`}
                  >
                    {msg.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-white/50">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Share what's on your mind..."
                  className="flex-1 px-4 py-3 border border-white/50 bg-white/60 backdrop-blur-sm rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-200 placeholder-gray-500"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-2xl hover:shadow-lg transition-all backdrop-blur-sm"
                >
                  Send
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// Enhanced Line Graph Component for Mood Tracking
const MoodLineGraph: React.FC<{ moodEntries: MoodEntry[] }> = ({ moodEntries }) => {
  const [timeRange, setTimeRange] = useState<'7d' | '30d'>('7d');
  
  // Generate data for the graph
  const getGraphData = () => {
    const days = timeRange === '7d' ? 7 : 30;
    const endDate = new Date();
    const startDate = subDays(endDate, days - 1);
    
    const dateRange = eachDayOfInterval({ start: startDate, end: endDate });
    
    return dateRange.map(date => {
      const dateStr = format(date, 'yyyy-MM-dd');
      const entry = moodEntries.find(entry => format(parseISO(entry.date), 'yyyy-MM-dd') === dateStr);
      
      return {
        date: format(date, 'MMM dd'),
        mood: entry ? entry.mood : null,
        emoji: entry ? entry.emoji : '○',
        fullDate: dateStr
      };
    });
  };

  const graphData = getGraphData();
  const validEntries = graphData.filter(item => item.mood !== null);
  
  // Calculate line points for SVG
  const getLinePoints = () => {
    if (validEntries.length < 2) return '';
    
    const points = graphData.map((item, index) => {
      if (item.mood === null) return null;
      
      const x = (index / (graphData.length - 1)) * 100;
      const y = 100 - ((item.mood - 1) / 4) * 100; // Scale 1-5 to 0-100%
      
      return `${x},${y}`;
    }).filter(point => point !== null);
    
    return points.join(' ');
  };

  const linePoints = getLinePoints();

  return (
    <motion.div 
      className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-white/50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-2xl">
            <TrendingUp className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-800">Mood Trends</h2>
            <p className="text-gray-600 text-sm">Your emotional journey over time</p>
          </div>
        </div>
        
        <div className="flex gap-2 bg-white/60 backdrop-blur-sm rounded-2xl p-1 border border-white/50">
          {['7d', '30d'].map((range) => (
            <motion.button
              key={range}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setTimeRange(range as '7d' | '30d')}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                timeRange === range
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              {range}
            </motion.button>
          ))}
        </div>
      </div>
      
      {validEntries.length > 0 ? (
        <div className="relative">
          {/* SVG Graph */}
          <div className="h-48 w-full">
            <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="none">
              {/* Grid Lines */}
              {[0, 25, 50, 75, 100].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="100"
                  y2={y}
                  stroke="#e5e7eb"
                  strokeWidth="0.5"
                  strokeDasharray="2,2"
                />
              ))}
              
              {/* Mood Line */}
              {linePoints && (
                <motion.path
                  d={`M ${linePoints}`}
                  fill="none"
                  stroke="url(#moodGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, ease: "easeInOut" }}
                />
              )}
              
              {/* Data Points */}
              {graphData.map((item, index) => {
                if (item.mood === null) return null;
                
                const x = (index / (graphData.length - 1)) * 100;
                const y = 100 - ((item.mood - 1) / 4) * 100;
                
                return (
                  <motion.g key={index}>
                    <circle
                      cx={x}
                      cy={y}
                      r="3"
                      fill="url(#moodGradient)"
                      stroke="#ffffff"
                      strokeWidth="2"
                    />
                    <motion.text
                      x={x}
                      y={y - 8}
                      textAnchor="middle"
                      fontSize="8"
                      fill="#6b7280"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      {item.emoji}
                    </motion.text>
                  </motion.g>
                );
              })}
              
              {/* Gradient Definition */}
              <defs>
                <linearGradient id="moodGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#6366f1" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          
          {/* X-axis Labels */}
          <div className="flex justify-between text-xs text-gray-500 mt-4 px-2">
            {graphData.filter((_, i) => i % (timeRange === '7d' ? 1 : 3) === 0).map((item, i) => (
              <span key={i}>{item.date}</span>
            ))}
          </div>
          
          {/* Y-axis Labels */}
          <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 py-4">
            <span>5 😄</span>
            <span>4 😊</span>
            <span>3 😐</span>
            <span>2 😔</span>
            <span>1 😢</span>
          </div>
          
          {/* Stats Summary */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center p-3 bg-white/60 rounded-2xl border border-white/50">
              <div className="text-2xl font-bold text-indigo-600">
                {validEntries.length}
              </div>
              <div className="text-xs text-gray-600">Entries</div>
            </div>
            <div className="text-center p-3 bg-white/60 rounded-2xl border border-white/50">
              <div className="text-2xl font-bold text-green-600">
                {Math.round(validEntries.reduce((sum, item) => sum + (item.mood || 0), 0) / validEntries.length * 10) / 10}
              </div>
              <div className="text-xs text-gray-600">Avg Mood</div>
            </div>
            <div className="text-center p-3 bg-white/60 rounded-2xl border border-white/50">
              <div className="text-2xl font-bold text-purple-600">
                {Math.max(...validEntries.map(item => item.mood || 0))}
              </div>
              <div className="text-xs text-gray-600">Best</div>
            </div>
          </div>
        </div>
      ) : (
        <motion.div 
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="text-gray-300 text-6xl mb-4">📊</div>
          <p className="text-gray-500 font-medium">No mood data yet</p>
          <p className="text-gray-400 text-sm mt-1">Start tracking to see your mood trends</p>
        </motion.div>
      )}
    </motion.div>
  );
};

// Enhanced Dashboard Section with Real Graph and Dynamic Suggestions
const DashboardSection: React.FC<{
  menuItems: MenuItem[];
  therapyTools: TherapyTool[];
}> = ({ menuItems, therapyTools }) => {
  const [activeTool, setActiveTool] = useState<number | null>(null);
  const [currentTip, setCurrentTip] = useState(0);
  const { moodEntries } = useMoodStore();
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const navigate = useNavigate();

  // Calculate dashboard metrics
  const today = new Date();
  const todayMoodEntry = moodEntries.find(
    (entry) => format(parseISO(entry.date), "yyyy-MM-dd") === format(today, "yyyy-MM-dd")
  );
  const todayMood = todayMoodEntry ? todayMoodEntry.label : "Not logged";
  const yesterdayMoodEntry = moodEntries.find(
    (entry) =>
      format(parseISO(entry.date), "yyyy-MM-dd") === format(new Date(today.getTime() - 86400000), "yyyy-MM-dd")
  );
  const moodChange = todayMoodEntry && yesterdayMoodEntry
    ? todayMoodEntry.mood - yesterdayMoodEntry.mood
    : 0;

  const weeklyProgress = moodEntries.length
    ? Math.round((moodEntries.slice(-7).reduce((sum, entry) => sum + entry.mood, 0) / 7 / 5) * 100)
    : 0;

  const streakDays = moodEntries.length > 0 
    ? Math.max(...moodEntries.map(entry => differenceInDays(new Date(), parseISO(entry.date)))) + 1
    : 0;

  const recentMoods = moodEntries.slice(-7).reverse();
  const currentMood = recentMoods[0];
  
  const averageMood = moodEntries.length > 0 
    ? Math.round(moodEntries.reduce((sum, entry) => sum + entry.mood, 0) / moodEntries.length * 10) / 10
    : 0;

  // Get health suggestions based on current mood
  const getHealthSuggestions = () => {
    const currentMoodLevel = currentMood?.mood || 3;
    
    const suggestions = {
      1: [ // Very Sad
        {
          text: "Practice self-compassion meditation - be kind to yourself in this moment",
          icon: "💝",
          category: "Self-Care",
          gradient: "from-pink-400 to-rose-500",
          duration: "10 min"
        },
        {
          text: "Reach out to a trusted friend or family member for support",
          icon: "🤗",
          category: "Connection",
          gradient: "from-blue-400 to-cyan-500",
          duration: "15 min"
        },
        {
          text: "Gentle stretching or yoga to release physical tension",
          icon: "🧘‍♀️",
          category: "Movement",
          gradient: "from-green-400 to-emerald-500",
          duration: "10 min"
        }
      ],
      2: [ // Sad
        {
          text: "Listen to uplifting music that brings you comfort",
          icon: "🎵",
          category: "Music Therapy",
          gradient: "from-purple-400 to-pink-500",
          duration: "15 min"
        },
        {
          text: "Write down three things you're grateful for today",
          icon: "📝",
          category: "Gratitude",
          gradient: "from-amber-400 to-orange-500",
          duration: "5 min"
        },
        {
          text: "Take a walk in nature to refresh your perspective",
          icon: "🌳",
          category: "Nature",
          gradient: "from-green-400 to-teal-500",
          duration: "20 min"
        }
      ],
      3: [ // Neutral
        {
          text: "Try a 5-minute mindfulness meditation to stay present",
          icon: "🧠",
          category: "Mindfulness",
          gradient: "from-indigo-400 to-purple-500",
          duration: "5 min"
        },
        {
          text: "Engage in a creative activity like drawing or writing",
          icon: "🎨",
          category: "Creativity",
          gradient: "from-pink-400 to-rose-500",
          duration: "15 min"
        },
        {
          text: "Learn something new through a podcast or article",
          icon: "📚",
          category: "Learning",
          gradient: "from-blue-400 to-cyan-500",
          duration: "10 min"
        },
        {
          text: "Practice deep breathing exercises for mental clarity",
          icon: "🌬️",
          category: "Breathing",
          gradient: "from-teal-400 to-cyan-500",
          duration: "5 min"
        },
        {
          text: "Organize your space for a fresh start feeling",
          icon: "✨",
          category: "Productivity",
          gradient: "from-amber-400 to-orange-500",
          duration: "20 min"
        }
      ],
      4: [ // Happy
        {
          text: "Share your positive energy with someone through a kind act",
          icon: "🌟",
          category: "Kindness",
          gradient: "from-yellow-400 to-amber-500",
          duration: "10 min"
        },
        {
          text: "Dance to your favorite songs to celebrate the moment",
          icon: "💃",
          category: "Movement",
          gradient: "from-purple-400 to-pink-500",
          duration: "15 min"
        },
        {
          text: "Plan something enjoyable to look forward to",
          icon: "📅",
          category: "Planning",
          gradient: "from-green-400 to-emerald-500",
          duration: "10 min"
        }
      ],
      5: [ // Very Happy
        {
          text: "Capture this moment in a journal to revisit later",
          icon: "📖",
          category: "Journaling",
          gradient: "from-blue-400 to-cyan-500",
          duration: "10 min"
        },
        {
          text: "Express gratitude to people who support you",
          icon: "🙏",
          category: "Gratitude",
          gradient: "from-amber-400 to-orange-500",
          duration: "15 min"
        },
        {
          text: "Engage in physical activity to channel your energy",
          icon: "⚡",
          category: "Exercise",
          gradient: "from-red-400 to-orange-500",
          duration: "30 min"
        }
      ]
    };

    return suggestions[currentMoodLevel as keyof typeof suggestions] || suggestions[3];
  };

  const healthSuggestions = getHealthSuggestions();

  // Quick mood handler
  const handleQuickMood = (moodValue: number) => {
    const moodData = moodEmojis.find((m) => m.value === moodValue);
    if (!moodData) return;

    const newEntry: Omit<MoodEntry, 'id'> = {
      mood: moodData.value,
      emoji: moodData.emoji,
      label: moodData.label,
      timestamp: new Date(),
      notes: "",
      tags: [],
      energyLevel: Math.floor(Math.random() * 5) + 1,
      stressLevel: Math.floor(Math.random() * 5) + 1,
      date: new Date().toISOString()
    };

    useMoodStore.getState().addMoodEntry(newEntry);
    toast({
      title: "Quick Mood Logged! 🌟",
      description: `Logged ${moodData.label} mood.`,
      duration: 3000,
    });
  };

  const moodStats: MoodStat[] = [
    { 
      label: "Current Mood", 
      value: currentMood ? `${currentMood.mood}/5` : "Not set", 
      icon: currentMood ? Smile : Clock, 
      color: "from-green-400 to-emerald-500",
      trend: moodChange,
      description: "How you're feeling today",
      gradient: "from-green-400 to-emerald-500"
    },
    { 
      label: "Average Mood", 
      value: moodEntries.length > 0 ? `${averageMood}/5` : "No data", 
      icon: BarChart3, 
      color: "from-blue-400 to-cyan-500",
      description: "Your 7-day average",
      gradient: "from-blue-400 to-cyan-500"
    },
    { 
      label: "Mood Entries", 
      value: moodEntries.length.toString(), 
      icon: History, 
      color: "from-purple-400 to-pink-500",
      description: "Total tracked days",
      gradient: "from-purple-400 to-pink-500"
    },
    { 
      label: "Consistency", 
      value: moodEntries.length > 7 ? `${Math.min(100, Math.round((moodEntries.length / 7) * 100))}%` : "New", 
      icon: Award, 
      color: "from-orange-400 to-red-500",
      description: "Tracking streak",
      gradient: "from-orange-400 to-red-500"
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % healthSuggestions.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [healthSuggestions.length]);

  return (
    <div className="space-y-8">
      {/* Enhanced Hero Section */}
      <motion.div 
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="relative mb-8 py-20 px-6 rounded-3xl overflow-hidden"
      >
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent"></div>
        </div>
        
        {/* Floating Elements */}
        <motion.div 
          className="absolute top-8 left-8 text-white/20"
          animate={{ y: [0, -10, 0] }}
          transition={floatingAnimation.transition}
        >
          <Cloud size={48} />
        </motion.div>
        <motion.div 
          className="absolute bottom-8 right-8 text-white/20"
          animate={{ y: [0, -10, 0] }}
          transition={{ 
            ...floatingAnimation.transition, 
            delay: 1 
          }}
        >
          <Bird size={40} />
        </motion.div>
        <motion.div 
          className="absolute top-12 right-20 text-white/15"
          animate={{ y: [0, -10, 0] }}
          transition={{ 
            ...floatingAnimation.transition, 
            delay: 2 
          }}
        >
          <Mountain size={56} />
        </motion.div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <motion.h1 
            className="text-5xl md:text-6xl font-bold text-white mb-6 font-sans"
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, type: "spring", stiffness: 100 }}
          >
            Welcome to Your
            <motion.span 
              className="block bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent mt-2"
              animate={{ 
                backgroundPosition: ['0%', '100%'],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                backgroundPosition: { duration: 4, repeat: Infinity, repeatType: "reverse" },
                scale: { duration: 3, repeat: Infinity }
              }}
              style={{ backgroundSize: '300%' }}
            >
              Mental Wellness Sanctuary
            </motion.span>
          </motion.h1>
          
          <motion.p
            className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            Your personalized journey to mental clarity and emotional balance starts here
          </motion.p>

          {currentMood && (
            <motion.div 
              className="inline-flex items-center gap-4 bg-white/20 backdrop-blur-xl rounded-2xl px-8 py-5 mb-6 border border-white/30 shadow-2xl"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.7, type: "spring" }}
              whileHover={{ scale: 1.05, y: -2 }}
            >
              <motion.span 
                className="text-4xl"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                {currentMood.emoji}
              </motion.span>
              <div className="text-left">
                <p className="text-white font-semibold text-lg">Today's Mood</p>
                <p className="text-white/80 text-sm">{currentMood.label}</p>
              </div>
              <motion.div 
                className="w-2 h-12 bg-gradient-to-b from-green-400 to-blue-400 rounded-full"
                animate={{ scaleY: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* MOOD TRACKER SECTION */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, type: "spring" }}
        className="mb-12"
      >
        <MoodTracker />
      </motion.div>

      {/* Quick Stats Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        {moodStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              whileHover={{ 
                y: -8, 
                scale: 1.03,
                transition: { type: "spring", stiffness: 400 }
              }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-3xl transform group-hover:scale-105 transition-all duration-300 shadow-lg" />
              <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all border border-white/50">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${stat.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  {stat.trend !== undefined && stat.trend !== 0 && (
                    <motion.div 
                      className={`flex items-center text-sm font-semibold px-3 py-1 rounded-full backdrop-blur-sm ${
                        stat.trend > 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.5 }}
                    >
                      {stat.trend > 0 ? <TrendingUp className="h-3 w-3 mr-1" /> : <TrendingDown className="h-3 w-3 mr-1" />}
                      {Math.abs(stat.trend)}
                    </motion.div>
                  )}
                </div>
                <p className="text-3xl font-bold text-gray-800 mb-2 font-sans">{stat.value}</p>
                <p className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</p>
                <p className="text-sm text-gray-500 font-medium">{stat.description}</p>
                
                {/* Hover gradient effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        {/* Left Column - Quick Actions & Mood Graph */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Actions Grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            {/* Quick Mood Check */}
            <motion.div variants={slideInLeft} className="group">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all border border-white/50 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1, repeat: Infinity, repeatDelay: 5 }}
                    className="p-3 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl"
                  >
                    <Zap className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">Quick Mood Check</h2>
                    <p className="text-gray-600 text-sm">How are you feeling right now?</p>
                  </div>
                </div>
                
                <div className="flex justify-between gap-2 mb-6">
                  {moodEmojis.map((mood) => (
                    <motion.button
                      key={mood.value}
                      whileHover={{ scale: 1.1, y: -5 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleQuickMood(mood.value)}
                      className="flex flex-col items-center p-3 rounded-2xl hover:bg-white transition-all backdrop-blur-sm border border-white/50 group/mood"
                    >
                      <motion.span 
                        className="text-3xl mb-2 group-hover/mood:scale-110 transition-transform"
                        whileHover={{ scale: 1.2 }}
                      >
                        {mood.emoji}
                      </motion.span>
                      <span className="text-xs font-medium text-gray-700">{mood.label}</span>
                    </motion.button>
                  ))}
                </div>
                
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                  <Button asChild className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-2xl py-3 shadow-lg">
                    <Link to="/mood-tracker" className="flex items-center justify-center gap-2">
                      <Activity className="h-4 w-4" />
                      Detailed Mood Entry
                      <ChevronRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Personalized Suggestions */}
            <motion.div variants={slideInRight} className="group">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl hover:shadow-2xl transition-all border border-white/50 h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-gradient-to-r from-green-400 to-emerald-500 rounded-2xl">
                    <MessageCircle className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-800">
                      {currentMood ? `For ${currentMood.label} Days` : 'Daily Suggestions'}
                    </h2>
                    <p className="text-gray-600 text-sm">Personalized activities for you</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  {healthSuggestions.slice(0, 3).map((suggestion, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className={`flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r ${suggestion.gradient} text-white shadow-lg`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="text-xl">{suggestion.icon}</div>
                        <span className="text-sm font-medium flex-1">{suggestion.text}</span>
                      </div>
                      <span className="text-xs bg-white/20 px-2 py-1 rounded-full backdrop-blur-sm">
                        {suggestion.duration}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Real Mood Line Graph */}
          <MoodLineGraph moodEntries={moodEntries} />
        </div>

        {/* Right Column - Recent Activity & Wellness Tips */}
        <div className="space-y-8">
          {/* Recent Mood Entries */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 shadow-xl border border-white/50"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-gradient-to-r from-gray-400 to-gray-500 rounded-2xl">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">Recent Mood Entries</h2>
                <p className="text-gray-600 text-sm">Your latest emotional check-ins</p>
              </div>
            </div>
            
            <div className="space-y-4">
              {moodEntries.slice(0, 4).map((entry, index) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="p-4 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/50 hover:bg-white/80 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <motion.span 
                      className="text-3xl group-hover:scale-110 transition-transform"
                      whileHover={{ scale: 1.2 }}
                    >
                      {entry.emoji}
                    </motion.span>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 truncate">{entry.label}</p>
                      <p className="text-xs text-gray-500">
                        {format(parseISO(entry.date), "MMM d, h:mm a")}
                      </p>
                    </div>
                    <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${moodEmojis.find(m => m.value === entry.mood)?.gradient}`}></div>
                  </div>
                  {entry.notes && (
                    <p className="text-sm text-gray-600 mt-3 line-clamp-2">{entry.notes}</p>
                  )}
                </motion.div>
              ))}
              
              {moodEntries.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="text-center py-8"
                >
                  <div className="text-gray-300 text-6xl mb-4">😴</div>
                  <p className="text-gray-500 font-medium">No mood entries yet</p>
                  <p className="text-gray-400 text-sm mt-1">Start tracking to see your history here</p>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-4">
                    <Button asChild className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white rounded-2xl">
                      <Link to="/mood-tracker">Track Your First Mood</Link>
                    </Button>
                  </motion.div>
                </motion.div>
              )}
            </div>
          </motion.div>

          {/* Dynamic Wellness Tips */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <motion.div
                  animate={{ rotate: [0, 10, -5, 0] }}
                  transition={{ duration: 6, repeat: Infinity }}
                >
                  <Lightbulb className="h-6 w-6 text-yellow-300" />
                </motion.div>
                <h3 className="text-lg font-bold">
                  {currentMood ? `Tips for ${currentMood.label} Days` : 'Wellness Tips'}
                </h3>
              </div>
              
              <AnimatePresence mode="wait">
                <motion.div 
                  key={currentTip}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.5 }}
                  className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-2xl flex-shrink-0">{healthSuggestions[currentTip].icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium mb-2">{healthSuggestions[currentTip].text}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-emerald-100 text-xs font-medium px-2 py-1 bg-white/10 rounded-full">
                          {healthSuggestions[currentTip].category}
                        </span>
                        <span className="text-emerald-100 text-xs">
                          {healthSuggestions[currentTip].duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
              
              <div className="flex justify-center gap-1 mt-4">
                {healthSuggestions.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTip(index)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      index === currentTip ? 'bg-yellow-300' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Enhanced Therapy Tools Section */}
      <motion.div 
        className="mb-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        <motion.div 
          className="text-center mb-12"
          animate={{ 
            scale: [1, 1.02, 1],
            transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <h2 className="text-4xl font-bold text-gray-800 font-sans mb-4">
            Therapeutic Exercises
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Curated tools and techniques to support your mental wellness journey
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {therapyTools.map((tool, index) => {
            const Icon = tool.icon;
            return (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.03,
                  transition: { type: "spring", stiffness: 400 }
                }}
                onHoverStart={() => setActiveTool(index)}
                onHoverEnd={() => setActiveTool(null)}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white to-gray-50 rounded-3xl transform group-hover:scale-105 transition-all duration-300 shadow-lg" />
                <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all border border-white/50 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="p-6 relative z-10">
                    <div className="flex items-start justify-between mb-4">
                      <motion.div 
                        className={`p-4 rounded-2xl text-white shadow-lg bg-gradient-to-br ${tool.color} group-hover:scale-110 transition-transform`}
                        animate={activeTool === index ? 
                          { rotate: [0, 5, -5, 0], scale: 1.1 } : 
                          { rotate: 0, scale: 1 }
                        }
                        transition={{ duration: 0.5 }}
                      >
                        <Icon className="h-6 w-6" />
                      </motion.div>
                      
                      <div className="flex flex-col items-end gap-2">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm ${
                          tool.intensity === 'Low' ? 'bg-green-100 text-green-700' :
                          tool.intensity === 'Medium' ? 'bg-amber-100 text-amber-700' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {tool.intensity}
                        </span>
                        <span className="text-xs text-gray-500 font-medium bg-white/80 px-3 py-1 rounded-full backdrop-blur-sm border border-white/50">
                          {tool.duration}
                        </span>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{tool.name}</h3>
                    <p className="text-gray-600 leading-relaxed mb-4">{tool.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-500 bg-white/60 px-3 py-1 rounded-full backdrop-blur-sm">
                        {tool.category}
                      </span>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 rounded-xl font-semibold hover:from-gray-200 hover:to-gray-300 transition-all shadow-sm hover:shadow-md text-sm"
                      >
                        Start
                      </motion.button>
                    </div>
                  </div>
                  
                  <motion.div 
                    className={`h-1 bg-gradient-to-r ${tool.gradient} shadow-lg`}
                    initial={{ width: 0 }}
                    whileHover={{ width: "100%" }}
                    transition={{ duration: 0.6, type: "spring" }}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
};

// ... (rest of the components remain the same as in your original code)

// Enhanced Menu Items with Gradients
const menuItems: MenuItem[] = [
  { 
    title: "Dashboard", 
    url: "/Mental-Health-dasboard", 
    icon: Home,
    component: DashboardSection,
    description: "Overview of your mental health journey",
    badge: "Active",
    gradient: "from-blue-400 to-cyan-500"
  },
  { 
    title: "Mood Tracker", 
    url: "/Mood-Tracker", 
    icon: Brain,
    component: MoodTracker,
    description: "Track and analyze your daily moods",
    badge: "New",
    gradient: "from-purple-400 to-pink-500"
  },
  { 
    title: "Mood Analysis", 
    url: "/mood-analysis", 
    icon: BarChart3,
    component: DashboardSection,
    description: "View your mood patterns and insights",
    gradient: "from-green-400 to-emerald-500"
  },
  { 
    title: "Therapists", 
    url: "/Mental-Health-consultaion", 
    icon: Users,
    component: DashboardSection,
    description: "Connect with licensed professionals",
    gradient: "from-orange-400 to-red-500"
  },
  { 
    title: "Sessions", 
    url: "/Mental-Health-Professionals", 
    icon: Calendar,
    component: DashboardSection,
    description: "Schedule and manage therapy sessions",
    gradient: "from-yellow-400 to-amber-500"
  },
  { 
    title: "Reports", 
    url: "/Mental-Health-Report", 
    icon: FileText,
    component: DashboardSection,
    description: "View your progress reports",
    gradient: "from-indigo-400 to-purple-500"
  },
  { 
    title: "Resources", 
    url: "/MentalHealth-Resources", 
    icon: BookOpen,
    component: DashboardSection,
    description: "Educational materials and tools",
    gradient: "from-pink-400 to-rose-500"
  },
  { 
    title: "Community", 
    url: "/community", 
    icon: Users,
    component: DashboardSection,
    description: "Connect with others on similar journeys",
    gradient: "from-teal-400 to-cyan-500"
  },
  { 
    title: "Voice Agent", 
    url: "/Mental-Health-voice-agent", 
    icon: Mic,
    component: DashboardSection,
    description: "Voice-enabled mental health support",
    badge: "AI",
    gradient: "from-violet-400 to-purple-500"
  },
];

// Enhanced Sidebar Component
const EnhancedSidebar: React.FC<{
  isOpen: boolean;
  toggleSidebar: () => void;
  pathname: string;
}> = ({ isOpen, toggleSidebar, pathname }) => (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          className="fixed inset-0 bg-black/50 backdrop-blur-md z-40"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1 },
            exit: { opacity: 0 }
          }}
          initial="hidden"
          animate="visible"
          exit="exit"
          onClick={toggleSidebar}
        />
        <motion.div 
          className="fixed top-20 left-6 bg-white/90 backdrop-blur-xl z-50 shadow-2xl rounded-3xl overflow-hidden border border-white/50"
          variants={{
            hidden: { x: -400, opacity: 0 },
            visible: { x: 0, opacity: 1 },
            exit: { x: -400, opacity: 0 }
          }}
          initial="hidden"
          animate="visible"
          exit="exit"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          style={{ 
            maxHeight: 'calc(100vh - 6rem)',
            width: '320px'
          }}
        >
          <header className="sidebar-header p-6 border-b border-white/50 bg-gradient-to-r from-indigo-500 to-purple-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent"></div>
            <div className="relative z-10 flex items-center gap-4">
              <motion.div
                animate={{ 
                  rotate: [0, 10, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 6, repeat: Infinity }}
                className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm"
              >
                <Brain className="h-7 w-7 text-white" />
              </motion.div>
              <div>
                <h2 className="text-2xl font-bold text-white font-sans">MindWell</h2>
                <p className="text-sm text-white/90 font-sans">Your Mental Wellness Companion</p>
              </div>
            </div>
          </header>

          <div className="sidebar-content overflow-y-auto py-6 bg-gradient-to-b from-white/50 to-white/30" style={{ maxHeight: 'calc(100vh - 14rem)' }}>
            <section className="sidebar-group">
              <h3 className="sidebar-group-label px-6 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider font-sans bg-white/60">
                Navigation Menu
              </h3>
              <div className="sidebar-group-content">
                <nav className="sidebar-menu">
                  {menuItems.map((item, index) => {
                    const Icon = item.icon;
                    return (
                      <motion.div 
                        key={item.title} 
                        className="sidebar-menu-item"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.08 }}
                        whileHover={{ x: 4 }}
                      >
                        <Link
                          to={item.url}
                          onClick={toggleSidebar}
                          className={`sidebar-menu-button w-full text-left flex items-center px-6 py-4 text-sm font-medium transition-all font-sans group relative ${
                            pathname === item.url
                              ? 'bg-white/80 text-gray-800 border-r-4 shadow-inner' 
                              : 'text-gray-600 hover:bg-white/80 hover:text-gray-900 hover:shadow-md'
                          }`}
                          style={{
                            borderRightColor: pathname === item.url ? 'rgb(99, 102, 241)' : 'transparent'
                          }}
                        >
                          <motion.div
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            transition={{ type: "spring", stiffness: 400 }}
                            className={`p-2 rounded-xl mr-4 bg-gradient-to-r ${item.gradient} text-white shadow-md`}
                          >
                            <Icon className="h-4 w-4" />
                          </motion.div>
                          <span className="flex-1 truncate font-semibold">{item.title}</span>
                          
                          {item.badge && (
                            <span className={`text-xs font-bold px-2 py-1 rounded-full ml-2 ${
                              item.badge === 'New' ? 'bg-green-100 text-green-700' :
                              item.badge === 'AI' ? 'bg-purple-100 text-purple-700' :
                              'bg-blue-100 text-blue-700'
                            }`}>
                              {item.badge}
                            </span>
                          )}
                          
                          {pathname === item.url && (
                            <motion.div
                              className="ml-2"
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={{ type: "spring", stiffness: 500 }}
                            >
                              <div className="h-2 w-2 rounded-full bg-indigo-500 shadow-lg"></div>
                            </motion.div>
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}
                </nav>
              </div>
            </section>

            <motion.div 
              className="px-6 py-6 border-t border-white/50 bg-white/60 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center justify-between text-sm">
                <div>
                  <p className="font-semibold text-gray-700">MindWell v2.1</p>
                  <p className="text-gray-500 text-xs">Take care of your mind 🌟</p>
                </div>
                <motion.div
                  animate={{ rotate: [0, 10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <span className="text-2xl">😊</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </>
    )}
  </AnimatePresence>
);

// Main Component
const Mentalhealthhome: React.FC = () => {
  const location = useLocation();
  const pathname = location.pathname;
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const ActiveSectionComponent = menuItems.find(item => item.url === pathname)?.component || DashboardSection;

  return (
    <ThemeProvider>
      <Layout>
        <div className="flex min-h-screen bg-gradient-to-br from-indigo-25 via-white to-purple-25">
          {/* Enhanced Hamburger Menu Button */}
          <motion.button
            className="fixed top-24 left-6 z-50 bg-white/90 backdrop-blur-sm p-4 rounded-2xl shadow-2xl border border-white/50 hover:shadow-3xl transition-all"
            onClick={toggleSidebar}
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            {isSidebarOpen ? (
              <X className="h-5 w-5 text-gray-700" />
            ) : (
              <Menu className="h-5 w-5 text-gray-700" />
            )}
          </motion.button>

          {/* Enhanced Sidebar */}
          <EnhancedSidebar 
            isOpen={isSidebarOpen} 
            toggleSidebar={toggleSidebar} 
            pathname={pathname} 
          />

          {/* Enhanced Main Content */}
          <motion.main 
            className="flex-1 overflow-auto p-8 mt-12 ml-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={pathname}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
              >
                <ActiveSectionComponent 
                  menuItems={menuItems}
                  therapyTools={enhancedTherapyTools}
                />
              </motion.div>
            </AnimatePresence>
          </motion.main>
          
          {/* AI Counseling Bot */}
          <Aicounselingbot />
        </div>
      </Layout>
    </ThemeProvider>
  );
};

export default Mentalhealthhome;