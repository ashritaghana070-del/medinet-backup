import React from "react";
import { Button } from "../../../ui/button";
import { Progress } from "@radix-ui/react-progress";
import { useToast } from "../../../hooks/use-toast";
import { Brain, Calendar, MessageCircle, TrendingUp, Clock, Heart, Zap, Moon, Sun, ChevronRight, ArrowLeft, Activity, BarChart3 } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useMoodStore } from "./mental-mood-store";
import { useTheme } from "./Mood-themeContext";
import { MoodEntry, moodEmojis } from "./mental-types";
import { format, parseISO, differenceInDays, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";

const Dashboard: React.FC = () => {
  const { moodEntries, addMoodEntry } = useMoodStore();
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

  const handleQuickMood = (moodValue: number) => {
    const moodData = moodEmojis.find((m) => m.value === moodValue);
    if (!moodData) return;

    const newEntry: MoodEntry = {
      id: crypto.randomUUID(),
      mood: moodData.value,
      tags: [],
      notes: "",
      date: new Date().toISOString(),
      emoji: moodData.emoji,
      label: moodData.label,
      energyLevel: Math.floor(Math.random() * 5) + 1,
    };

    addMoodEntry(newEntry);
    toast({
      title: "Quick Mood Logged!",
      description: `Logged ${moodData.label} mood.`,
      duration: 3000,
    });
  };

  // Get mood color based on value
  const getMoodColor = (value: number) => {
    if (value <= 1) return "bg-red-500";
    if (value <= 2) return "bg-orange-500";
    if (value <= 3) return "bg-yellow-500";
    if (value <= 4) return "bg-lime-500";
    return "bg-green-500";
  };

  // Get mood color for progress bars
  const getProgressColor = (value: number) => {
    if (value <= 20) return "bg-red-500";
    if (value <= 40) return "bg-orange-500";
    if (value <= 60) return "bg-yellow-500";
    if (value <= 80) return "bg-lime-500";
    return "bg-green-500";
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="p-6 max-w-6xl mx-auto space-y-8"
    >
      {/* Header with Back Button */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              variant="outline"
              size="icon"
              onClick={() => navigate(-1)}
              className="border-gray-300 dark:border-gray-600"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </motion.div>
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <motion.div
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 5 }}
              >
                <Brain className="h-8 w-8 text-blue-500" />
              </motion.div>
              Mental Wellness Dashboard
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              Your mental health overview for {format(today, "EEEE, MMMM d")}
            </p>
          </div>
        </div>
        <motion.div
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="border-gray-300 dark:border-gray-600"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
        </motion.div>
      </div>

      {/* Quick Stats */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div 
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-blue-100 dark:bg-blue-900/20 rounded-full -translate-y-8 translate-x-8"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Today's Mood</h3>
              <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Heart className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              </div>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-bold">{todayMoodEntry ? todayMoodEntry.emoji : "—"}</span>
              <span className="text-xl font-semibold">{todayMood}</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
              {moodChange !== 0 ? (
                <span className={moodChange > 0 ? "text-green-600" : "text-red-600"}>
                  {moodChange > 0 ? "↗" : "↘"} {Math.abs(moodChange)} point{moodChange !== 1 ? "s" : ""} from yesterday
                </span>
              ) : "No change from yesterday"}
            </p>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full -translate-y-8 translate-x-8"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Weekly Progress</h3>
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <div className="text-2xl font-bold">{weeklyProgress}%</div>
            <div className="mt-2">
              <Progress value={weeklyProgress} className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <motion.div 
                  className={`h-full ${getProgressColor(weeklyProgress)} transition-all duration-500`}
                  initial={{ width: 0 }}
                  animate={{ width: `${weeklyProgress}%` }}
                  transition={{ duration: 1, delay: 0.5 }}
                />
              </Progress>
            </div>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-purple-100 dark:bg-purple-900/20 rounded-full -translate-y-8 translate-x-8"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Tracking Streak</h3>
              <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Calendar className="h-4 w-4 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <div className="text-2xl font-bold">{streakDays}</div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Days logged consecutively</p>
          </div>
        </motion.div>

        <motion.div 
          variants={itemVariants}
          className="bg-white dark:bg-gray-800 p-5 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-20 h-20 bg-amber-100 dark:bg-amber-900/20 rounded-full -translate-y-8 translate-x-8"></div>
          <div className="relative z-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">Total Entries</h3>
              <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                <Clock className="h-4 w-4 text-amber-600 dark:amber-400" />
              </div>
            </div>
            <div className="text-2xl font-bold">{moodEntries.length}</div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">Mood entries recorded</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Quick Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Quick Actions */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1, repeat: Infinity, repeatDelay: 5 }}
                >
                  <Zap className="h-5 w-5 text-amber-500" />
                </motion.div>
                Quick Mood Check
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">How are you feeling right now?</p>
              <div className="flex justify-between gap-2 mb-6">
                {moodEmojis.map((mood) => (
                  <motion.button
                    key={mood.value}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleQuickMood(mood.value)}
                    className="flex flex-col items-center p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                  >
                    <span className="text-2xl">{mood.emoji}</span>
                    <span className="text-xs mt-1">{mood.label}</span>
                  </motion.button>
                ))}
              </div>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button asChild className="w-full">
                  <Link to="/mood-tracker" className="flex items-center justify-center">
                    Detailed Mood Entry <ChevronRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-green-500" />
                Today's Suggestions
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Personalized activities for you</p>
              <div className="space-y-3">
                {[
                  { text: "5-minute breathing exercise", time: "5 min", bg: "bg-blue-50 dark:bg-blue-900/20", icon: <Activity className="h-4 w-4 text-blue-500" /> },
                  { text: "Gratitude journaling", time: "10 min", bg: "bg-green-50 dark:bg-green-900/20", icon: <MessageCircle className="h-4 w-4 text-green-500" /> },
                  { text: "Mindful walking", time: "15 min", bg: "bg-purple-50 dark:bg-purple-900/20", icon: <BarChart3 className="h-4 w-4 text-purple-500" /> },
                ].map((rec, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`flex items-center justify-between p-3 ${rec.bg} rounded-lg`}
                  >
                    <div className="flex items-center gap-2">
                      {rec.icon}
                      <span className="text-sm font-medium">{rec.text}</span>
                    </div>
                    <span className="text-xs py-1 px-2 bg-gray-200 dark:bg-gray-700 rounded-md">{rec.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Weekly Mood Chart Placeholder */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-indigo-500" />
              Weekly Mood Trend
            </h2>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">Your mood patterns over the past week</p>
            <div className="h-40 flex items-end justify-between gap-2 p-4 bg-gray-50 dark:bg-gray-900/30 rounded-lg">
              {[30, 50, 70, 90, 60, 40, 80].map((height, index) => (
                <motion.div
                  key={index}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                  className="w-8 bg-indigo-500 rounded-t-lg relative"
                >
                  <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs">
                    {["M", "T", "W", "T", "F", "S", "S"][index]}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Right Column - Recent Activity */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700"
        >
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Clock className="h-5 w-5 text-gray-500" />
            Recent Mood Entries
          </h2>
          <div className="space-y-4">
            {moodEntries.slice(0, 5).map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="p-3 border border-gray-100 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{entry.emoji}</span>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{entry.label}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {format(parseISO(entry.date), "MMM d, h:mm a")}
                    </p>
                  </div>
                  <div className={`h-3 w-3 rounded-full ${getMoodColor(entry.mood)}`}></div>
                </div>
                {entry.notes && (
                  <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 truncate">{entry.notes}</p>
                )}
                {entry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {entry.tags.slice(0, 3).map(tag => (
                      <span key={tag} className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                        {tag}
                      </span>
                    ))}
                    {entry.tags.length > 3 && (
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                        +{entry.tags.length - 3}
                      </span>
                    )}
                  </div>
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
                <div className="text-gray-400 dark:text-gray-500 text-4xl mb-3">😴</div>
                <p className="text-gray-500 dark:text-gray-400">No mood entries yet</p>
                <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Start tracking to see your history here</p>
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="mt-4">
                  <Button asChild>
                    <Link to="/mood-tracker">Track Your First Mood</Link>
                  </Button>
                </motion.div>
              </motion.div>
            )}
            {moodEntries.length > 5 && (
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button variant="outline" className="w-full mt-4" asChild>
                  <Link to="/mood-history">View All Entries</Link>
                </Button>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </motion.div>
    
  );
};

export default Dashboard;