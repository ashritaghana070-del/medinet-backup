import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Joyride, { Step } from "react-joyride";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../ui/card";
import { Button } from "../../../ui/button";
import { Badge } from "../../../ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../../../ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../ui/select";
import { Slider } from "../../../ui/slider";
import { Label } from "../../../ui/label";
import { Switch } from "../../../ui/switch";
import {
  Mic,
  MicOff,
  Play,
  Pause,
  Settings,
  Heart,
  Brain,
  Waves,
  AlertTriangle,
  Repeat,
  Music,
  HelpCircle,
  PauseCircle,
  PlayCircle,
  Sun,
  Moon,
} from "lucide-react";

const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
const OPENROUTER_API_KEY = import.meta.env.VITE_OPENROUTER_API_KEY || "";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateAudio"; // Hypothetical TTS endpoint
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

// Interfaces
interface VoiceSettings {
  gender: "male" | "female" | "neutral";
  voice: string;
  style: "calm" | "energetic" | "nurturing" | "professional";
  speed: number;
  volume: number;
  relaxationMode: boolean;
  backgroundSound: "none" | "rain" | "white-noise" | "soft-music";
}

interface SessionData {
  mood: string;
  topics: string[];
  timestamp: string;
}

// API Response Type
interface OpenRouterResponse {
  choices: { message: { content: string } }[];
}

// Voice Options (female by default)
const voiceOptions = {
  female: ["Emma", "Sarah", "Luna", "Aria"],
  male: ["Alex", "David", "Marcus", "Oliver"],
  neutral: ["Jordan", "Taylor", "Casey", "Riley"],
};

// Tour Steps
const tourSteps: Step[] = [
  {
    target: ".start-button",
    content: "Click here to start the AI conversation without speaking.",
    disableBeacon: true,
  },
  {
    target: ".voice-controls",
    content: "Use these buttons to control listening and speaking.",
  },
  {
    target: ".settings-card",
    content: "Customize the AI's voice and settings here.",
  },
  {
    target: ".quick-actions",
    content: "Quickly trigger common actions like mood checks or breathing exercises.",
  },
];

export default function VoiceAgent() {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [currentMessage, setCurrentMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [transcript, setTranscript] = useState("");
  const [audioLevel, setAudioLevel] = useState(0);
  const [mood, setMood] = useState<string>("neutral");
  const [sessionHistory, setSessionHistory] = useState<SessionData[]>(() => {
    const saved = localStorage.getItem("sessionHistory");
    return saved ? JSON.parse(saved) : [];
  });
  const [lastAdvice, setLastAdvice] = useState<string>("");
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [runTour, setRunTour] = useState(true);

  const [voiceSettings, setVoiceSettings] = useState<VoiceSettings>(() => {
    const saved = localStorage.getItem("voiceSettings");
    return saved
      ? JSON.parse(saved)
      : {
          gender: "female", // Default to female
          voice: "Emma",
          style: "calm",
          speed: 1.0,
          volume: 0.8,
          relaxationMode: false,
          backgroundSound: "none",
        };
  });

  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const backgroundAudioRef = useRef<HTMLAudioElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const stylePitchMap = {
    calm: 0.8,
    energetic: 1.2,
    nurturing: 1.0,
    professional: 1.0,
  };

  const backgroundSounds = {
    rain: "/sounds/rain.mp3",
    "white-noise": "/sounds/white-noise.mp3",
    "soft-music": "/sounds/soft-music.mp3",
  };

  // Save settings and history to localStorage
  useEffect(() => {
    localStorage.setItem("voiceSettings", JSON.stringify(voiceSettings));
    if (voiceSettings.backgroundSound !== "none" && voiceSettings.relaxationMode) {
      playBackgroundSound();
    }
  }, [voiceSettings]);

  useEffect(() => {
    localStorage.setItem("sessionHistory", JSON.stringify(sessionHistory));
  }, [sessionHistory]);

  // Theme toggle effect
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  // Initialize Web Speech API and greet on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      console.log("DoctorAI: OPENROUTER key present?", Boolean(OPENROUTER_API_KEY));
      console.log("DoctorAI: GEMINI key present?", Boolean(GEMINI_API_KEY));
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = true;
        recognitionRef.current.interimResults = true;
        recognitionRef.current.lang = "en-US";

        recognitionRef.current.onresult = (event) => {
          const transcript = Array.from(event.results)
            .map((result) => result[0].transcript)
            .join("");
          setTranscript(transcript);
          if (event.results[event.results.length - 1].isFinal) {
            setCurrentMessage(transcript);
            analyzeSentiment(transcript);
            processVoiceCommand(transcript);
          }
        };

        recognitionRef.current.onerror = (event) => {
          setError(`Speech recognition error: ${event.error}`);
          setIsListening(false);
          setIsConnected(false);
        };

        recognitionRef.current.onend = () => {
          if (isListening) {
            recognitionRef.current?.start();
          }
        };
      } else {
        setError("Speech recognition not supported in this browser");
      }
    }

    // Greet on start with female voice
    speak("Hello! I'm your AI companion. I’m here to support you in a safe and empathetic way. How are you feeling today?");

    return () => {
      recognitionRef.current?.stop();
      stopAudioAnalysis();
      stopBackgroundSound();
    };
  }, []);

  // Setup audio level visualization
  const setupAudioAnalysis = async () => {
    try {
      streamRef.current = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioContextRef.current = new AudioContext();
      analyserRef.current = audioContextRef.current.createAnalyser();
      const source = audioContextRef.current.createMediaStreamSource(streamRef.current);
      source.connect(analyserRef.current);
      analyserRef.current.fftSize = 256;

      const dataArray = new Uint8Array(analyserRef.current.frequencyBinCount);
      const updateAudioLevel = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        const avg = dataArray.reduce((sum, val) => sum + val, 0) / dataArray.length;
        setAudioLevel(avg / 255);
        setMood(avg > 150 ? "energetic" : avg < 50 ? "sad" : "neutral");
        if (isListening) requestAnimationFrame(updateAudioLevel);
      };
      updateAudioLevel();
    } catch (err) {
      setError("Failed to access microphone");
    }
  };

  const stopAudioAnalysis = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
  };

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      setIsConnected(true);
      setError(null);
      recognitionRef.current.start();
      setupAudioAnalysis();
      if (voiceSettings.relaxationMode && voiceSettings.backgroundSound !== "none") {
        playBackgroundSound();
      }
    } else {
      setError("Speech recognition not available");
    }
  };

  const stopListening = () => {
    setIsListening(false);
    setIsConnected(false);
    recognitionRef.current?.stop();
    stopAudioAnalysis();
    stopBackgroundSound();
  };

  const playBackgroundSound = () => {
    if (backgroundAudioRef.current) {
      backgroundAudioRef.current.pause();
    }
    if (voiceSettings.backgroundSound !== "none") {
      backgroundAudioRef.current = new Audio(backgroundSounds[voiceSettings.backgroundSound]);
      backgroundAudioRef.current.loop = true;
      backgroundAudioRef.current.volume = 0.3;
      backgroundAudioRef.current.play();
    }
  };

  const stopBackgroundSound = () => {
    if (backgroundAudioRef.current) {
      backgroundAudioRef.current.pause();
      backgroundAudioRef.current = null;
    }
  };

  const speak = async (text: string) => {
    if (!GEMINI_API_KEY) {
      setError("Gemini API key missing");
      // Fallback to browser TTS
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = voiceSettings.speed;
      utterance.volume = voiceSettings.volume;
      utterance.pitch = voiceSettings.relaxationMode ? 0.8 : stylePitchMap[voiceSettings.style];

      const voices = window.speechSynthesis.getVoices();
      const selectedVoice = voices.find((v) => v.name.toLowerCase().includes(voiceSettings.voice.toLowerCase())) || voices[0];
      if (selectedVoice) {
        utterance.voice = selectedVoice;
      }

      if (mood === "sad") {
        utterance.rate *= 0.9;
      } else if (mood === "energetic") {
        utterance.rate *= 1.1;
      }

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
      setLastAdvice(text);
      return;
    }

    try {
      setIsSpeaking(true);
      const response = await fetch(GEMINI_API_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${GEMINI_API_KEY}`,
          "Content-Type": "application/json",
          "Accept": "audio/mpeg",
        },
        body: JSON.stringify({
          text,
          voice: {
            gender: voiceSettings.gender,
            style: voiceSettings.style,
            speed: voiceSettings.speed,
            volume: voiceSettings.volume,
          },
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate audio from Gemini API");
      }

      const blob = await response.blob();
      const audioUrl = URL.createObjectURL(blob);

      if (!audioRef.current) {
        audioRef.current = new Audio();
      }
      audioRef.current.src = audioUrl;
      audioRef.current.volume = voiceSettings.volume;
      audioRef.current.playbackRate = voiceSettings.speed;

      audioRef.current.onended = () => {
        setIsSpeaking(false);
        URL.revokeObjectURL(audioUrl);
      };

      await audioRef.current.play();
      setLastAdvice(text);
    } catch (err) {
      setError("Failed to speak using Gemini API");
      console.error(err);
      setIsSpeaking(false);
      // Fallback to browser TTS
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = voiceSettings.speed;
      utterance.volume = voiceSettings.volume;
      utterance.pitch = voiceSettings.relaxationMode ? 0.8 : stylePitchMap[voiceSettings.style];
      window.speechSynthesis.speak(utterance);
      setLastAdvice(text);
    }
  };

  // OpenRouter API for sentiment analysis
  const analyzeSentiment = async (text: string) => {
    if (!OPENROUTER_API_KEY) {
      setError("API key missing for sentiment analysis");
      return;
    }

    try {
      const response = await fetch(OPENROUTER_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "meta-llama/llama-3.1-8b-instruct:free",
          messages: [
            {
              role: "system",
              content: "Analyze the sentiment of the following text and return the detected mood (happy, sad, anxious, neutral). Provide a brief analysis.",
            },
            { role: "user", content: text },
          ],
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to fetch sentiment from API");
      }

      const data: OpenRouterResponse = await response.json();
      const detectedMood = data.choices[0].message.content.toLowerCase();
      setMood(detectedMood.split('.')[0].trim()); // Extract mood
      if (sessionHistory.length > 2 && sessionHistory.slice(-3).every((s) => ["sad", "anxious"].includes(s.mood))) {
        speak("I've noticed you've been feeling down lately. Would you like some coping strategies or to connect with support?");
      }
    } catch (err) {
      setError("Failed to analyze sentiment");
      console.error(err);
    }
  };

  const processVoiceCommand = (command: string) => {
    const lowerCommand = command.toLowerCase();
    let response = "";
    let topics: string[] = [];

    if (lowerCommand.includes("emergency help") || lowerCommand.includes("suicide") || lowerCommand.includes("crisis")) {
      response = "Connecting you to crisis resources. Please call 988 for immediate support.";
      speak(response);
    } else if (lowerCommand.includes("how am i feeling") || lowerCommand.includes("mood check")) {
      response = "Let's do a mood check-in! How are you feeling today?";
      speak(response);
      topics = ["mood"];
    } else if (lowerCommand.includes("breathing exercise")) {
      response = "Starting a breathing exercise. Inhale for 4 seconds, hold for 4, exhale for 6. Ready? Start now.";
      speak(response);
      topics = ["breathing"];
    } else if (lowerCommand.includes("help with anxiety")) {
      response = "For anxiety, try grounding techniques like naming 5 things you can see. How can I help more?";
      speak(response);
      topics = ["anxiety"];
    } else if (lowerCommand.includes("reflect on my day")) {
      response = "Let's reflect. What was one good thing that happened today?";
      speak(response);
      topics = ["reflection"];
    } else if (lowerCommand.includes("pause session")) {
      stopListening();
      response = "Session paused.";
      speak(response);
    } else if (lowerCommand.includes("resume session")) {
      startListening();
      response = "Session resumed.";
      speak(response);
    } else if (lowerCommand.includes("repeat last advice")) {
      if (lastAdvice) {
        speak(lastAdvice);
      } else {
        response = "No last advice to repeat.";
        speak(response);
      }
    } else if (lowerCommand.includes("summarize session")) {
      const summary = sessionHistory
        .map((s) => `On ${new Date(s.timestamp).toLocaleDateString()}, mood was ${s.mood}, discussed ${s.topics.join(", ")}`)
        .join(". ");
      response = `Session summary: ${summary || "No history yet."}`;
      speak(response);
    } else if (lowerCommand.includes("play calming music")) {
      setVoiceSettings((prev) => ({ ...prev, backgroundSound: "soft-music" }));
      playBackgroundSound();
      response = "Playing calming music.";
      speak(response);
    } else if (lowerCommand.includes("stop music")) {
      stopBackgroundSound();
      response = "Stopping music.";
      speak(response);
    } else {
      if (sessionHistory.length > 0) {
        const lastSession = sessionHistory[sessionHistory.length - 1];
        if (lastSession.topics.includes("work stress") && lowerCommand.includes("work")) {
          response = `Last time you mentioned stress at work. How has that been this week? You said: ${command}`;
        } else {
          response = `I heard you say: ${command}. How can I assist you further?`;
        }
      } else {
        response = `I heard you say: ${command}. How can I assist you further?`;
      }
      speak(response);
      topics = ["general"];
    }

    setCurrentMessage(response || `You said: ${command}`);
    setSessionHistory((prev) => [...prev, { mood, topics, timestamp: new Date().toISOString() }]);
  };

  const toggleSpeaking = () => {
    if (isSpeaking) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      speak(currentMessage || "Hello! I'm here to support you. How are you feeling today?");
    }
  };

  const handleVoiceSettingChange = (key: keyof VoiceSettings, value: any) => {
    setVoiceSettings((prev) => ({ ...prev, [key]: value }));
    // Preview voice change
    if (["gender", "voice", "style"].includes(key)) {
      speak(`Voice setting changed to ${key}: ${value}`);
    }
  };

  const deleteSessionData = () => {
    setSessionHistory([]);
    localStorage.removeItem("sessionHistory");
    speak("Session data deleted for privacy.");
  };

  const startAIConversation = () => {
    const welcomeMessage = "Hello! I'm your AI companion. Let's start a conversation. How can I assist you today?";
    speak(welcomeMessage);
    setCurrentMessage(welcomeMessage);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6 bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900 min-h-screen">
      <Joyride
        steps={tourSteps}
        run={runTour}
        continuous
        showSkipButton
        styles={{
          options: {
            primaryColor: theme === "light" ? "#2563eb" : "#60a5fa",
            backgroundColor: theme === "light" ? "#ffffff" : "#1f2937",
            textColor: theme === "light" ? "#1f2937" : "#f3f4f6",
          },
        }}
        callback={(data) => {
          if (data.status === "finished" || data.status === "skipped") {
            setRunTour(false);
          }
        }}
      />

      <div className="space-y-2 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <Mic className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            AI Voice Agent
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Your empathetic AI companion with advanced voice interaction</p>
        </div>
        <Button
          variant="outline"
          onClick={toggleTheme}
          className="rounded-full bg-transparent"
          aria-label="Toggle theme"
        >
          {theme === "light" ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
        </Button>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="backdrop-blur-md bg-red-500/30 border border-red-500 rounded-lg p-4"
        >
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-500" />
            <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Voice Interface */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="backdrop-blur-md bg-white/70 dark:bg-gray-800/70 border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-gray-900 dark:text-gray-100">
                Voice Interaction
                <Badge variant={isConnected ? "default" : "secondary"} className="bg-blue-600 dark:bg-blue-400">
                  {isConnected ? "Connected" : "Disconnected"}
                </Badge>
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Interact with your AI companion using natural voice
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <motion.div
                className="flex flex-col items-center space-y-4"
                initial={{ scale: 0.95 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative">
                  <Avatar className="h-32 w-32">
                    <AvatarImage
                      src={`/placeholder.svg?height=128&width=128&query=${voiceSettings.gender} AI assistant`}
                    />
                    <AvatarFallback className="text-2xl bg-gray-200 dark:bg-gray-700">
                      {voiceSettings.voice[0]}
                    </AvatarFallback>
                  </Avatar>
                  <AnimatePresence>
                    {isListening && (
                      <motion.div
                        className="absolute -inset-2 rounded-full border-4 border-blue-500"
                        style={{ opacity: 0.5 + audioLevel * 0.5 }}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 0.5 + audioLevel * 0.5 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                      ></motion.div>
                    )}
                    {isSpeaking && (
                      <motion.div
                        className="absolute -inset-2 rounded-full border-4 border-green-500 animate-pulse"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                      ></motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="text-center">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100">{voiceSettings.voice}</h3>
                  <p className="text-gray-600 dark:text-gray-300 capitalize">
                    {voiceSettings.gender} - {voiceSettings.style}
                  </p>
                  {voiceSettings.relaxationMode && (
                    <Badge variant="outline" className="mt-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                      <Waves className="h-3 w-3 mr-1" />
                      Relaxation Mode
                    </Badge>
                  )}
                  <Badge variant="outline" className="mt-2 ml-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
                    Mood: {mood}
                  </Badge>
                </div>
              </motion.div>

              <AnimatePresence>
                {transcript && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 bg-blue-50 dark:bg-blue-900/50 rounded-lg"
                  >
                    <p className="text-sm text-blue-900 dark:text-blue-200">Live Transcript: {transcript}</p>
                  </motion.div>
                )}
                {currentMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="p-4 bg-green-50 dark:bg-green-900/50 rounded-lg"
                  >
                    <p className="text-sm text-green-900 dark:text-green-200">Response: {currentMessage}</p>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="voice-controls flex justify-center gap-4">
                <Button
                  size="lg"
                  variant={isListening ? "destructive" : "default"}
                  onClick={isListening ? stopListening : startListening}
                  className="start-button rounded-full h-16 w-16 bg-gradient-to-r from-blue-500 to-indigo-500 dark:from-blue-400 dark:to-indigo-400 hover:from-blue-600 hover:to-indigo-600"
                  disabled={!!error}
                  aria-label={isListening ? "Stop listening" : "Start listening"}
                >
                  {isListening ? <MicOff className="h-6 w-6" /> : <Mic className="h-6 w-6" />}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={toggleSpeaking}
                  className="rounded-full h-16 w-16 bg-transparent border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                  disabled={!!error || !currentMessage}
                  aria-label={isSpeaking ? "Stop speaking" : "Start speaking"}
                >
                  {isSpeaking ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
                </Button>
                <Button
                  size="lg"
                  variant="default"
                  onClick={startAIConversation}
                  className="start-button rounded-full h-16 w-16 bg-gradient-to-r from-green-500 to-teal-500 dark:from-green-400 dark:to-teal-400 hover:from-green-600 hover:to-teal-600"
                  aria-label="Start AI conversation"
                >
                  <Play className="h-6 w-6" />
                </Button>
              </div>

              <div className="text-center text-sm text-gray-600 dark:text-gray-300">
                {isListening ? "Listening... Speak now" : "Click the microphone or start button to begin"}
              </div>
            </CardContent>
          </Card>

          <Card className="quick-actions backdrop-blur-md bg-white/70 dark:bg-gray-800/70 border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-gray-100">Quick Actions</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Trigger common voice commands
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { icon: Heart, label: "Mood Check-in", text: "How am I feeling today?", command: "how am i feeling" },
                  { icon: Waves, label: "Breathing Exercise", text: "Guide me through breathing", command: "breathing exercise" },
                  { icon: Brain, label: "Coping Strategies", text: "I need help with anxiety", command: "help with anxiety" },
                  { icon: Settings, label: "Daily Reflection", text: "Let's reflect on my day", command: "reflect on my day" },
                  { icon: Repeat, label: "Repeat Last Advice", text: "Repeat what you said", command: "repeat last advice" },
                  { icon: Music, label: "Play Calming Music", text: "Play relaxing sounds", command: "play calming music" },
                  { icon: HelpCircle, label: "Summarize Session", text: "What's my progress?", command: "summarize session" },
                  { icon: PauseCircle, label: "Pause Session", text: "Pause now", command: "pause session" },
                  { icon: PlayCircle, label: "Resume Session", text: "Resume now", command: "resume session" },
                  { icon: AlertTriangle, label: "Emergency Help", text: "I need crisis support", command: "emergency help" },
                ].map(({ icon: Icon, label, text, command }) => (
                  <motion.div
                    key={label}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      className="h-auto p-4 flex flex-col items-start bg-transparent border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800"
                      onClick={() => processVoiceCommand(command)}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Icon className="h-5 w-5 text-gray-500 dark:text-gray-400" />
                        <span className="font-medium text-gray-900 dark:text-gray-100">{label}</span>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 text-left">"{text}"</p>
                    </Button>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Settings Sidebar */}
        <div className="space-y-6">
          <Card className="settings-card backdrop-blur-md bg-white/70 dark:bg-gray-800/70 border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                <Settings className="h-5 w-5" />
                Voice Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-gray-900 dark:text-gray-100">Voice Gender</Label>
                <Select
                  value={voiceSettings.gender}
                  onValueChange={(value: "male" | "female" | "neutral") => handleVoiceSettingChange("gender", value)}
                >
                  <SelectTrigger className="bg-white dark:bg-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="neutral">Neutral</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-900 dark:text-gray-100">Voice Type</Label>
                <Select value={voiceSettings.voice} onValueChange={(value) => handleVoiceSettingChange("voice", value)}>
                  <SelectTrigger className="bg-white dark:bg-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {voiceOptions[voiceSettings.gender].map((voice) => (
                      <SelectItem key={voice} value={voice}>
                        {voice}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-900 dark:text-gray-100">Voice Style</Label>
                <Select
                  value={voiceSettings.style}
                  onValueChange={(value: "calm" | "energetic" | "nurturing" | "professional") =>
                    handleVoiceSettingChange("style", value)
                  }
                >
                  <SelectTrigger className="bg-white dark:bg-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="calm">Calm</SelectItem>
                    <SelectItem value="energetic">Energetic</SelectItem>
                    <SelectItem value="nurturing">Nurturing</SelectItem>
                    <SelectItem value="professional">Professional</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label className="text-gray-900 dark:text-gray-100">Speaking Speed: {voiceSettings.speed.toFixed(1)}x</Label>
                <Slider
                  value={[voiceSettings.speed]}
                  onValueChange={(value) => handleVoiceSettingChange("speed", value[0])}
                  min={0.5}
                  max={2.0}
                  step={0.1}
                  className="w-full"
                  aria-label="Speaking speed"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-900 dark:text-gray-100">Volume: {Math.round(voiceSettings.volume * 100)}%</Label>
                <Slider
                  value={[voiceSettings.volume]}
                  onValueChange={(value) => handleVoiceSettingChange("volume", value[0])}
                  min={0}
                  max={1}
                  step={0.1}
                  className="w-full"
                  aria-label="Volume"
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-gray-900 dark:text-gray-100">Relaxation Mode</Label>
                  <p className="text-xs text-gray-600 dark:text-gray-300">Calmer, slower speech patterns</p>
                </div>
                <Switch
                  checked={voiceSettings.relaxationMode}
                  onCheckedChange={(checked) => handleVoiceSettingChange("relaxationMode", checked)}
                  aria-label="Toggle relaxation mode"
                />
              </div>

              <div className="space-y-2">
                <Label className="text-gray-900 dark:text-gray-100">Background Sound</Label>
                <Select
                  value={voiceSettings.backgroundSound}
                  onValueChange={(value: "none" | "rain" | "white-noise" | "soft-music") =>
                    handleVoiceSettingChange("backgroundSound", value)
                  }
                >
                  <SelectTrigger className="bg-white dark:bg-gray-700">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="rain">Rain</SelectItem>
                    <SelectItem value="white-noise">White Noise</SelectItem>
                    <SelectItem value="soft-music">Soft Music</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="backdrop-blur-md bg-white/70 dark:bg-gray-800/70 border border-gray-200/50 dark:border-gray-700/50 shadow-lg">
            <CardHeader>
              <CardTitle className="text-gray-900 dark:text-gray-100">Personalization</CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Based on your mood and session data
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.div
                className="p-3 bg-blue-50 dark:bg-blue-900/50 rounded-lg"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <p className="text-sm font-medium text-blue-900 dark:text-blue-200">
                  Current Mood: {mood.charAt(0).toUpperCase() + mood.slice(1)}
                </p>
                <p className="text-xs text-blue-700 dark:text-blue-300">Voice tone adjusted for your state</p>
              </motion.div>

              <motion.div
                className="p-3 bg-green-50 dark:bg-green-900/50 rounded-lg"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <p className="text-sm font-medium text-green-900 dark:text-green-200">Recent Progress</p>
                <p className="text-xs text-green-700 dark:text-green-300">
                  {sessionHistory.length > 0 ? `Last mood: ${sessionHistory[sessionHistory.length - 1].mood}` : "No data yet"}
                </p>
              </motion.div>

              <motion.div
                className="p-3 bg-purple-50 dark:bg-purple-900/50 rounded-lg"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <p className="text-sm font-medium text-purple-900 dark:text-purple-200">Preferred Topics</p>
                <p className="text-xs text-purple-700 dark:text-purple-300">
                  {sessionHistory.flatMap((s) => s.topics).join(", ") || "Mindfulness, breathing, gratitude"}
                </p>
              </motion.div>

              <Button
                variant="destructive"
                onClick={deleteSessionData}
                className="w-full bg-gradient-to-r from-red-500 to-pink-500 dark:from-red-400 dark:to-pink-400 hover:from-red-600 hover:to-pink-600"
              >
                Delete Session Data (Privacy)
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
