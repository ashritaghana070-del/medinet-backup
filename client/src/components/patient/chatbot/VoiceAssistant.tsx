





import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Mic, MicOff, X, Loader2, Bot, Home, User, Stethoscope, ClipboardList, Calendar, FileText, UserPlus, Lock, HelpCircle, AlertTriangle, Phone, MessageSquare, Settings, Search, HeartPulse, Pill, Hospital, BookOpen, Calculator, Baby, Utensils, Bookmark } from 'lucide-react';

interface VoiceCommand {
  command: string | string[];
  action: (query?: string) => void;
  description: string;
  icon?: React.ReactNode;
}

interface AppRoute {
  path: string;
  name: string;
  icon: React.ReactNode;
  category: string;
}

const VoiceAssistant: React.FC = () => {
  const [isListening, setIsListening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [micError, setMicError] = useState<string | null>(null);
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Application routes
  const appRoutes = useMemo<AppRoute[]>(() => [
    { path: '/', name: 'Home', icon: <Home className="h-4 w-4" />, category: 'General' },
    { path: '/login', name: 'Login', icon: <User className="h-4 w-4" />, category: 'Authentication' },
    { path: '/patient/login', name: 'Patient Login', icon: <User className="h-4 w-4" />, category: 'Authentication' },
    { path: '/doctor/login', name: 'Doctor Login', icon: <Stethoscope className="h-4 w-4" />, category: 'Authentication' },
    { path: '/admin-login', name: 'Admin Login', icon: <User className="h-4 w-4" />, category: 'Authentication' },
    { path: '/patient/register', name: 'Patient Registration', icon: <UserPlus className="h-4 w-4" />, category: 'Authentication' },
    { path: '/forgot-password', name: 'Forgot Password', icon: <Lock className="h-4 w-4" />, category: 'Authentication' },
    { path: '/services', name: 'Services', icon: <ClipboardList className="h-4 w-4" />, category: 'Services' },
    { path: '/mental-health', name: 'Mental Health', icon: <HeartPulse className="h-4 w-4" />, category: 'Services' },
    { path: '/settings', name: 'Settings', icon: <Settings className="h-4 w-4" />, category: 'User' },
    { path: '/surgery', name: 'Surgery', icon: <Hospital className="h-4 w-4" />, category: 'Services' },
    { path: '/symptom-checker', name: 'Symptom Checker', icon: <HelpCircle className="h-4 w-4" />, category: 'Tools' },
    { path: '/pregnancy-due-date-calculator', name: 'Pregnancy Calculator', icon: <Baby className="h-4 w-4" />, category: 'Tools' },
    { path: '/bmi-calculator', name: 'BMI Calculator', icon: <Calculator className="h-4 w-4" />, category: 'Tools' },
    { path: '/TestBookingpage', name: 'Lab Test Booking', icon: <FileText className="h-4 w-4" />, category: 'Services' },
    { path: '/primary-care-booking', name: 'Primary Care Booking', icon: <Calendar className="h-4 w-4" />, category: 'Services' },
    { path: '/nursing-facility', name: 'Nursing Facility', icon: <Hospital className="h-4 w-4" />, category: 'Services' },
    { path: '/pricing', name: 'Pricing', icon: <Bookmark className="h-4 w-4" />, category: 'Information' },
    { path: '/billing', name: 'Billing', icon: <FileText className="h-4 w-4" />, category: 'User' },
    { path: '/how-to-use', name: 'How To Use', icon: <HelpCircle className="h-4 w-4" />, category: 'Information' },
    { path: '/insurance-portal', name: 'Insurance Portal', icon: <FileText className="h-4 w-4" />, category: 'Services' },
    { path: '/diet-planner', name: 'Diet Planner', icon: <Utensils className="h-4 w-4" />, category: 'Tools' },
    { path: '/health-library', name: 'Health Library', icon: <BookOpen className="h-4 w-4" />, category: 'Information' },
    { path: '/emergency-services-call', name: 'Emergency Call', icon: <AlertTriangle className="h-4 w-4" />, category: 'Emergency' },
    { path: '/cancer', name: 'Cancer Care', icon: <HeartPulse className="h-4 w-4" />, category: 'Services' },
    { path: '/emergency', name: 'Emergency', icon: <AlertTriangle className="h-4 w-4" />, category: 'Emergency' },
    { path: '/contact', name: 'Contact', icon: <Phone className="h-4 w-4" />, category: 'Information' },
    { path: '/pharmacy', name: 'Pharmacy', icon: <Pill className="h-4 w-4" />, category: 'Services' },
    { path: '/hospital-network', name: 'Hospital Network', icon: <Hospital className="h-4 w-4" />, category: 'Services' },
    { path: '/health-blogs', name: 'Health Blogs', icon: <BookOpen className="h-4 w-4" />, category: 'Information' },
    { path: '/appointment-booking', name: 'Appointment Booking', icon: <Calendar className="h-4 w-4" />, category: 'Services' },
    { path: '/doctor-finder', name: 'Doctor Finder', icon: <Search className="h-4 w-4" />, category: 'Services' },
    { path: '/chatbot', name: 'Chatbot', icon: <MessageSquare className="h-4 w-4" />, category: 'Tools' },
  ], []);

  // Navigation function
  const navigate = (path: string) => {
    try {
      if (path.startsWith('http')) {
        window.open(path, '_blank', 'noopener,noreferrer');
      } else {
        window.location.href = path;
      }
      showToast({
        title: 'Navigation',
        description: `Opening ${path}`,
        variant: 'success',
      });
    } catch (error) {
      console.error('Navigation error:', error);
      showToast({
        title: 'Navigation Error',
        description: `Could not open ${path}`,
        variant: 'destructive',
      });
    }
  };

  // Toast notification with debouncing
  const showToast = ({ title, description, variant }: { title: string; description: string; variant?: string }) => {
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }

    const toastElement = document.createElement('div');
    toastElement.setAttribute('role', 'alert');
    toastElement.setAttribute('aria-live', 'assertive');
    toastElement.className = `fixed top-4 right-4 z-50 p-4 rounded-lg shadow-lg max-w-sm transition-all duration-300 ${
      variant === 'destructive' ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
    }`;
    toastElement.innerHTML = `
      <div class="font-semibold">${title}</div>
      <div class="text-sm opacity-90">${description}</div>
    `;
    document.body.appendChild(toastElement);

    toastTimeoutRef.current = setTimeout(() => {
      toastElement.style.opacity = '0';
      toastElement.style.transform = 'translateX(100%)';
      setTimeout(() => {
        if (document.body.contains(toastElement)) {
          document.body.removeChild(toastElement);
        }
      }, 300);
    }, 3000);
  };

  // Enhanced fuzzy matching
  const fuzzyMatch = (input: string, target: string): number => {
    const inputLower = input.toLowerCase().trim();
    const targetLower = target.toLowerCase().trim();
    let score = 0;

    if (inputLower === targetLower) return 100;
    if (inputLower.includes(targetLower) || targetLower.includes(inputLower)) score += 50;

    const inputWords = inputLower.split(' ').filter(word => word.length > 2);
    const targetWords = targetLower.split(' ').filter(word => word.length > 2);
    const commonWords = inputWords.filter(word => targetWords.includes(word));
    score += commonWords.length * 20;

    const lengthDiff = Math.abs(inputLower.length - targetLower.length);
    score -= lengthDiff * 2;

    if (inputWords[0] && targetWords[0] && inputWords[0] === targetWords[0]) score += 30;

    // Additional scoring for synonyms or related terms
    const synonyms: Record<string, string[]> = {
      'login': ['sign in', 'log in', 'access account'],
      'register': ['sign up', 'create account', 'join'],
      'emergency': ['urgent', 'help', 'crisis'],
    };

    Object.entries(synonyms).forEach(([key, values]) => {
      if (targetLower.includes(key) && values.some(value => inputLower.includes(value))) {
        score += 20;
      }
    });

    return Math.max(0, Math.min(100, score));
  };

  // Voice commands
  const commands = useMemo<VoiceCommand[]>(() => {
    const baseCommands: VoiceCommand[] = [
      {
        command: ['go home', 'home page', 'take me home', 'home'],
        action: () => navigate('/'),
        description: 'Navigate to home page',
        icon: <Home className="h-4 w-4" />,
      },
      {
        command: ['open dashboard', 'my dashboard', 'dashboard'],
        action: () => navigate('/dashboard'),
        description: 'Open user dashboard',
        icon: <ClipboardList className="h-4 w-4" />,
      },
      {
        command: ['help', 'what can i say', 'available commands', 'show commands'],
        action: () => {
          const groupedRoutes = appRoutes.reduce((acc, route) => {
            acc[route.category] = acc[route.category] || [];
            acc[route.category].push(route);
            return acc;
          }, {} as Record<string, AppRoute[]>);

          const helpText = `Available voice commands:\n\n${Object.entries(groupedRoutes)
            .map(
              ([category, routes]) =>
                `${category}:\n${routes
                  .map(route => `• "${route.name}" or "Open ${route.name}" - ${route.path}`)
                  .join('\n')}`
            )
            .join('\n\n')}\n\nGeneral Commands:\n• "Help" - Show this help\n• "Emergency" - Access emergency services\n• "Book appointment" - Schedule an appointment\nSay "open" or the page name directly (e.g., "Mental Health" or "open Pharmacy")`;
          setResponse(helpText);
          showToast({
            title: 'Help',
            description: 'Available commands displayed',
            variant: 'success',
          });
        },
        description: 'Show available commands',
        icon: <HelpCircle className="h-4 w-4" />,
      },
      {
        command: ['login', 'sign in', 'log in'],
        action: () => navigate('/login'),
        description: 'Go to login page',
        icon: <User className="h-4 w-4" />,
      },
      {
        command: ['register', 'sign up', 'create account'],
        action: () => navigate('/patient/register'),
        description: 'Go to registration page',
        icon: <UserPlus className="h-4 w-4" />,
      },
      {
        command: ['emergency', 'emergency help', 'i need help', 'urgent', 'call emergency'],
        action: () => {
          const emergencyAlert = window.confirm(
            '🚨 EMERGENCY DETECTED 🚨\n\nThis will redirect you to emergency services.\n\nClick OK to continue or Cancel to stay on current page.'
          );
          if (emergencyAlert) {
            try {
              navigate('/emergency');
            } catch {
              window.open('tel:911', '_self', 'noopener,noreferrer');
            }
          }
          setResponse('🚨 Emergency services activated');
          showToast({
            title: 'Emergency',
            description: 'Accessing emergency services',
            variant: 'success',
          });
        },
        description: 'Emergency assistance',
        icon: <AlertTriangle className="h-4 w-4" />,
      },
      {
        command: ['book appointment', 'schedule appointment', 'new appointment'],
        action: () => navigate('/appointment-booking'),
        description: 'Book a new appointment',
        icon: <Calendar className="h-4 w-4" />,
      },
      {
        command: ['find doctor', 'search doctor', 'doctor finder'],
        action: () => navigate('/doctor-finder'),
        description: 'Find a doctor',
        icon: <Search className="h-4 w-4" />,
      },
    ];

    const routeCommands = appRoutes.map(route => ({
      command: [
        `open ${route.name.toLowerCase()}`,
        `go to ${route.name.toLowerCase()}`,
        `show ${route.name.toLowerCase()}`,
        route.name.toLowerCase(),
        ...route.name
          .toLowerCase()
          .split(' ')
          .filter(word => word.length > 3),
      ],
      action: () => {
        navigate(route.path);
        setResponse(`Opening ${route.name}`);
      },
      description: `Navigate to ${route.name}`,
      icon: route.icon,
    }));

    return [...baseCommands, ...routeCommands];
  }, [appRoutes]);

  // Initialize speech recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setIsSupported(false);
      console.warn('Speech recognition not supported in this browser');
      showToast({
        title: 'Not Supported',
        description: 'Voice recognition is not supported in this browser. Please use Chrome, Edge, or Safari.',
        variant: 'destructive',
      });
      return;
    }

    setIsSupported(true);
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = true; // Enable interim results for better UX
    recognition.lang = navigator.language || 'en-US'; // Use browser language
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      console.log('Speech recognition started');
      setResponse('Listening... Speak now');
      setMicError(null);
      showToast({
        title: 'Voice Assistant',
        description: 'Listening for your command',
        variant: 'success',
      });
    };

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      const result = event.results[0][0];
      const newTranscript = result.transcript.toLowerCase().trim();
      setTranscript(newTranscript);
      if (event.results[0].isFinal) {
        processVoiceCommand(newTranscript);
      }
    };

    recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
      console.error('Speech recognition error:', event.error);
      setIsListening(false);
      let errorMessage = 'Error processing voice input';
      switch (event.error) {
        case 'no-speech':
          errorMessage = 'No speech detected. Please try again.';
          break;
        case 'audio-capture':
          errorMessage = 'Microphone not accessible. Please check permissions.';
          setMicError('Please ensure your microphone is connected and permissions are granted.');
          break;
        case 'not-allowed':
          errorMessage = 'Microphone access denied. Please allow microphone access in browser settings.';
          setMicError('Navigate to your browser settings to enable microphone access.');
          break;
        case 'network':
          errorMessage = 'Network error. Please check your connection and try again.';
          break;
        default:
          errorMessage = `Recognition error: ${event.error}`;
      }
      setResponse(errorMessage);
      showToast({
        title: 'Voice Recognition Error',
        description: errorMessage,
        variant: 'destructive',
      });
    };

    recognition.onend = () => {
      console.log('Speech recognition ended');
      setIsListening(false);
      if (!transcript && !response) {
        setResponse('Recognition stopped. Press the microphone to try again.');
      }
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, [transcript, response]);

  const toggleListening = async () => {
    if (!isSupported) {
      showToast({
        title: 'Not Supported',
        description: 'Voice recognition is not supported in this browser. Please use Chrome, Edge, or Safari.',
        variant: 'destructive',
      });
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      setResponse('Voice recognition stopped');
      showToast({
        title: 'Voice Assistant',
        description: 'Stopped listening',
        variant: 'success',
      });
    } else {
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        setIsListening(true);
        setTranscript('');
        setResponse('Starting voice recognition...');
        setMicError(null);
        recognitionRef.current?.start();
      } catch (err) {
        console.error('Microphone access error:', err);
        const errorMessage = 'Microphone access denied. Please allow microphone access in your browser settings.';
        setMicError('Navigate to your browser settings to enable microphone access.');
        setResponse(errorMessage);
        showToast({
          title: 'Microphone Access Required',
          description: errorMessage,
          variant: 'destructive',
        });
      }
    }
  };

  const processVoiceCommand = (command: string) => {
    setIsProcessing(true);
    const normalizedCmd = command.toLowerCase().trim();
    console.log('Processing command:', normalizedCmd);

    const matchedCommand = commands.find(cmd => {
      const cmdPatterns = Array.isArray(cmd.command) ? cmd.command : [cmd.command];
      return cmdPatterns.some(pattern => normalizedCmd === pattern.toLowerCase().trim());
    });

    if (matchedCommand) {
      try {
        matchedCommand.action();
        const cmdText = Array.isArray(matchedCommand.command) ? matchedCommand.command[0] : matchedCommand.command;
        setResponse(`✅ Executed: "${cmdText}"`);
        showToast({
          title: 'Command Executed',
          description: `Successfully executed: ${cmdText}`,
          variant: 'success',
        });
      } catch (error) {
        console.error('Command execution error:', error);
        setResponse('❌ Error executing command');
        showToast({
          title: 'Execution Error',
          description: 'There was an error executing the command',
          variant: 'destructive',
        });
      }
      setIsProcessing(false);
      return;
    }

    const scoredRoutes = appRoutes
      .map(route => ({
        route,
        score: fuzzyMatch(normalizedCmd, route.name),
      }))
      .filter(({ score }) => score > 40) // Higher threshold for better matches
      .sort((a, b) => b.score - a.score);

    if (scoredRoutes.length > 0) {
      const bestMatch = scoredRoutes[0].route;
      try {
        navigate(bestMatch.path);
        setResponse(`✅ Opening ${bestMatch.name}`);
        showToast({
          title: 'Navigation',
          description: `Opening ${bestMatch.name}`,
          variant: 'success',
        });
      } catch (error) {
        console.error('Navigation error:', error);
        setResponse(`❌ Could not navigate to ${bestMatch.name}`);
        showToast({
          title: 'Navigation Error',
          description: `Could not open ${bestMatch.name}`,
          variant: 'destructive',
        });
      }
      setIsProcessing(false);
      return;
    }

    const suggestions = appRoutes
      .map(route => ({
        name: route.name,
        score: fuzzyMatch(normalizedCmd, route.name),
      }))
      .filter(({ score }) => score > 15)
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ name }) => `"${name}"`);

    const suggestionText = suggestions.length > 0 ? `Try these: ${suggestions.join(', ')}` : 'Say "help" for available commands.';
    setResponse(`❌ Command "${command}" not recognized. ${suggestionText}`);
    showToast({
      title: 'Command Not Recognized',
      description: suggestionText,
      variant: 'destructive',
    });
    setIsProcessing(false);
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed left-4 bottom-4 z-40 rounded-full h-14 w-14 shadow-lg transition-all hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300 ${
          isSupported ? 'bg-gradient-to-r from-blue-600 to-indigo-500 hover:from-blue-700 hover:to-indigo-600 text-white' : 'bg-gray-400 text-white cursor-not-allowed'
        }`}
        disabled={!isSupported}
        aria-label={isSupported ? 'Open voice assistant' : 'Voice commands not supported'}
        title={isSupported ? 'Open voice assistant' : 'Voice commands not supported in this browser'}
      >
        {isSupported ? <Mic className="h-6 w-6 mx-auto" /> : <MicOff className="h-6 w-6 mx-auto" />}
        {isListening && (
          <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 border-2 border-white animate-pulse"></span>
        )}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="voice-assistant-title"
        >
          <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-4 duration-200">
            <div className="w-full rounded-2xl overflow-hidden shadow-xl border bg-white">
              <div className="bg-gradient-to-r from-blue-600 to-indigo-500 p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-white" />
                  <h3 id="voice-assistant-title" className="text-white font-medium">
                    Wellify Voice Assistant
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    if (isListening) {
                      recognitionRef.current?.stop();
                      setIsListening(false);
                    }
                  }}
                  className="text-white hover:bg-white/10 rounded-full p-1 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                  aria-label="Close voice assistant"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6">
                <div className="h-48 bg-gray-50 rounded-lg mb-4 p-4 overflow-y-auto">
                  {micError && (
                    <div className="mb-4 animate-in fade-in slide-in-from-bottom-2">
                      <p className="text-sm text-red-500 mb-1">Microphone Issue:</p>
                      <p className="text-red-600 bg-red-50 p-2 rounded">{micError}</p>
                    </div>
                  )}
                  {transcript && (
                    <div className="mb-4 animate-in fade-in slide-in-from-bottom-2">
                      <p className="text-sm text-gray-500 mb-1">You said:</p>
                      <p className="text-gray-800 font-medium bg-blue-50 p-2 rounded">"{transcript}"</p>
                    </div>
                  )}
                  {response && (
                    <div className="animate-in fade-in slide-in-from-bottom-2">
                      <p className="text-sm text-gray-500 mb-1">Wellify AI:</p>
                      <div className="text-blue-600 bg-blue-50 p-2 rounded whitespace-pre-line">{response}</div>
                    </div>
                  )}
                  {!micError && !transcript && !response && (
                    <div className="text-gray-500 h-full flex flex-col items-center justify-center text-center">
                      <Mic className="h-8 w-8 mb-2 opacity-50" />
                      <p className="font-medium mb-2">Ready to listen!</p>
                      <p className="text-sm">Press the microphone button and speak your command</p>
                      <div className="text-xs mt-3 space-y-1">
                        <p>Try saying:</p>
                        <p>"Help" • "Go home" • "Open mental health"</p>
                        <p>"Book appointment" • "Emergency"</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={toggleListening}
                    className={`rounded-full h-16 w-16 transition-all focus:outline-none focus:ring-4 ${
                      isListening
                        ? 'bg-red-500 hover:bg-red-600 animate-pulse focus:ring-red-300'
                        : 'bg-gradient-to-r from-blue-600 to-indigo-500 hover:from-blue-700 hover:to-indigo-600 focus:ring-blue-300'
                    }`}
                    disabled={isProcessing || !isSupported}
                    aria-label={isListening ? 'Stop listening' : 'Start listening'}
                    title={isListening ? 'Stop listening' : 'Start listening'}
                  >
                    {isProcessing ? (
                      <Loader2 className="h-6 w-6 text-white animate-spin mx-auto" />
                    ) : isListening ? (
                      <MicOff className="h-6 w-6 text-white mx-auto" />
                    ) : (
                      <Mic className="h-6 w-6 text-white mx-auto" />
                    )}
                  </button>
                </div>

                {isListening && (
                  <p className="text-center text-sm text-gray-500 mt-2">🎤 Listening... Speak clearly</p>
                )}
                {micError && (
                  <p className="text-center text-sm text-red-500 mt-2">
                    <a
                      href="https://support.google.com/chrome/answer/2693767"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      Learn how to enable microphone
                    </a>
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VoiceAssistant;