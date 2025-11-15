import { createContext, useContext, useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  MessageCircle, X, Bot, User, Send, Mic, Image, 
  Paperclip, Stethoscope, Pill, Calendar, MapPin,
  Scan, FileText, Heart, Clock, Shield
} from "lucide-react";
import axios from "axios";

// Types
interface Message {
  id: number;
  text: string;
  sender: "user" | "bot";
  timestamp: string;
  type?: "symptom" | "medicine" | "doctor" | "general" | "emergency";
  quickReplies?: string[];
}

interface ChatContextType {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  messages: Message[];
  addMessage: (text: string, sender?: "user" | "bot", type?: Message["type"], quickReplies?: string[]) => void;
  activeFeature: string;
  setActiveFeature: (feature: string) => void;
}

// Context
const ChatContext = createContext<ChatContextType | undefined>(undefined);

// API Service
const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

export const sendMessage = (message: string, image: File | null = null, type?: string) => {
  const formData = new FormData();
  formData.append("message", message);
  formData.append("type", type || "general");
  if (image) formData.append("image", image);

  return api.post("/chat", formData, {
    headers: { "Content-Type": image ? "multipart/form-data" : "application/json" }
  });
};

// Context Provider
export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeFeature, setActiveFeature] = useState("general");
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: "Hello! I'm your AI Health Assistant. I'm here to help with symptom analysis, medicine information, doctor matching, and more. How can I assist you today?", 
      sender: "bot",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickReplies: [
        "Analyze my symptoms",
        "Medicine information",
        "Find a doctor",
        "Scan prescription"
      ]
    }
  ]);

  const addMessage = (text: string, sender: "user" | "bot" = "user", type: Message["type"] = "general", quickReplies?: string[]) => {
    const newMsg: Message = {
      id: Date.now(),
      text,
      sender,
      type,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      quickReplies
    };
    setMessages(prev => [...prev, newMsg]);
  };

  return (
    <ChatContext.Provider value={{ 
      isOpen, 
      setIsOpen, 
      messages, 
      addMessage, 
      activeFeature, 
      setActiveFeature 
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
};

// Feature Cards Component
const FeatureCards = () => {
  const { setActiveFeature, addMessage } = useChat();

  const features = [
    {
      icon: Stethoscope,
      title: "Symptom Checker",
      description: "AI-powered symptom analysis",
      color: "bg-blue-500",
      prompt: "I'd like to analyze my symptoms"
    },
    {
      icon: Pill,
      title: "Medicine Info",
      description: "Drug interactions & usage",
      color: "bg-green-500",
      prompt: "Tell me about medicine information"
    },
    {
      icon: Scan,
      title: "Scan Medicine",
      description: "Scan barcodes & packaging",
      color: "bg-purple-500",
      prompt: "I want to scan a medicine"
    },
    {
      icon: FileText,
      title: "Prescription Scan",
      description: "Digitize prescriptions",
      color: "bg-orange-500",
      prompt: "Help me scan a prescription"
    },
    {
      icon: MapPin,
      title: "Find Doctors",
      description: "Nearby specialists",
      color: "bg-red-500",
      prompt: "Find me a doctor nearby"
    },
    {
      icon: Heart,
      title: "Mental Health",
      description: "24/7 emotional support",
      color: "bg-pink-500",
      prompt: "I need mental health support"
    }
  ];

  return (
    <div className="grid grid-cols-2 gap-3 p-4 bg-gray-50 border-b">
      {features.map((feature, index) => (
        <motion.button
          key={index}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => addMessage(feature.prompt, "user")}
          className={`
            p-3 rounded-xl text-white text-left
            ${feature.color} hover:opacity-90
            transition-all duration-200
            shadow-md hover:shadow-lg
          `}
        >
          <feature.icon className="w-6 h-6 mb-2" />
          <div className="text-sm font-semibold">{feature.title}</div>
          <div className="text-xs opacity-90">{feature.description}</div>
        </motion.button>
      ))}
    </div>
  );
};

// Emergency Banner Component
const EmergencyBanner = () => {
  return (
    <div className="bg-red-50 border-l-4 border-red-500 p-3 m-4 rounded-lg">
      <div className="flex items-center gap-2">
        <Shield className="w-5 h-5 text-red-500" />
        <div>
          <p className="text-sm font-semibold text-red-800">Emergency Support</p>
          <p className="text-xs text-red-600">
            In case of emergency, call local emergency services immediately.
          </p>
        </div>
      </div>
    </div>
  );
};

// Sub-components
const ChatHeader = () => {
  const { setIsOpen } = useChat();

  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
          <Bot className="w-6 h-6" />
        </div>
        <div>
          <h3 id="chatbot-title" className="font-semibold text-lg">Health Assistant</h3>
          <div className="flex items-center gap-1 text-xs opacity-90">
            <Clock className="w-3 h-3" />
            <span>24/7 AI Healthcare Companion</span>
          </div>
        </div>
      </div>
      <button
        onClick={() => setIsOpen(false)}
        className="p-2 hover:bg-white/20 rounded-full transition"
        aria-label="Close chat"
      >
        <X className="w-5 h-5" />
      </button>
    </div>
  );
};

const MessageBubble = ({ message }: { message: Message }) => {
  const isBot = message.sender === "bot";
  const { addMessage } = useChat();

  const getMessageStyle = () => {
    switch (message.type) {
      case 'emergency':
        return 'bg-red-100 border-l-4 border-red-500';
      case 'symptom':
        return 'bg-blue-50 border-l-4 border-blue-500';
      case 'medicine':
        return 'bg-green-50 border-l-4 border-green-500';
      default:
        return isBot ? 'bg-white' : 'bg-gradient-to-r from-blue-500 to-purple-500 text-white';
    }
  };

  return (
    <div className={`flex gap-2 ${isBot ? "justify-start" : "justify-end"}`}>
      {isBot && (
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex-shrink-0 flex items-center justify-center">
          <Bot className="w-5 h-5 text-white" />
        </div>
      )}
      <div className={`max-w-xs md:max-w-md`}>
        <div
          className={`
            px-4 py-3 rounded-2xl text-sm shadow-sm
            ${getMessageStyle()}
            ${!isBot ? 'text-white' : 'text-gray-800'}
          `}
        >
          <p className="whitespace-pre-wrap">{message.text}</p>
          <span className={`text-xs block mt-2 ${isBot ? "text-gray-500" : "text-white/70"}`}>
            {message.timestamp}
          </span>
        </div>
        
        {/* Quick Replies */}
        {message.quickReplies && message.quickReplies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {message.quickReplies.map((reply, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => addMessage(reply, "user")}
                className="px-3 py-1.5 bg-white border border-gray-200 rounded-full text-xs text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
              >
                {reply}
              </motion.button>
            ))}
          </div>
        )}
      </div>
      {!isBot && (
        <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex-shrink-0 flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
      )}
    </div>
  );
};

const ChatBody = () => {
  const { messages } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-50 to-blue-50">
      <EmergencyBanner />
      <div className="p-4 space-y-4">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

const ChatInput = () => {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const { addMessage, activeFeature } = useChat();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input;
    setInput("");
    addMessage(userMsg, "user");

    setLoading(true);
    try {
      const res = await sendMessage(userMsg, null, activeFeature);
      addMessage(res.data.reply, "bot", res.data.type, res.data.quickReplies);
    } catch (err) {
      addMessage(
        "I apologize, but I'm having trouble connecting right now. Please try again in a moment.", 
        "bot", 
        "general",
        ["Try again", "Switch to voice input", "Contact support"]
      );
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      addMessage("I've uploaded an image for analysis", "user");
      // Handle image analysis here
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { icon: Image, label: "Upload Image", action: () => fileInputRef.current?.click() },
    { icon: Mic, label: "Voice Input", action: () => addMessage("[Voice input activated]", "user") },
    { icon: Scan, label: "Scan", action: () => addMessage("Starting scan...", "user") },
  ];

  return (
    <div className="bg-white border-t">
      <FeatureCards />
      <div className="p-4">
        <div className="flex gap-2 mb-3">
          {quickActions.map((action, index) => (
            <motion.button
              key={index}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={action.action}
              className="flex items-center gap-2 px-3 py-2 text-xs text-gray-600 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors"
            >
              <action.icon className="w-4 h-4" />
              {action.label}
            </motion.button>
          ))}
        </div>
        
        <div className="flex gap-2 items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Describe your symptoms, ask about medicine, or type your health concern..."
            className="flex-1 px-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-500"
            aria-label="Health message input"
            disabled={loading}
          />
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleImageUpload}
            accept="image/*"
            className="hidden"
          />
          
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="p-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-full hover:from-blue-600 hover:to-purple-600 transition disabled:opacity-50 shadow-md"
            aria-label="Send message"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        
        <div className="text-xs text-gray-500 mt-2 text-center">
          Protected by healthcare privacy standards • 24/7 available
        </div>
      </div>
    </div>
  );
};

// Main Chatbot Component
const ChatbotComponent = () => {
  const { isOpen, setIsOpen } = useChat();

  return (
    <>
      {/* Floating Button */}
      <motion.button
        aria-label="Open health chatbot"
        onClick={() => setIsOpen(true)}
        className={`
          fixed bottom-6 right-6 z-50
          w-16 h-16 md:w-18 md:h-18
          bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white
          rounded-full shadow-2xl flex items-center justify-center
          focus:outline-none focus:ring-4 focus:ring-blue-500/30
          transition-all duration-200
        `}
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
        animate={{
          boxShadow: [
            "0 20px 25px -5px rgba(59, 130, 246, 0.3)",
            "0 20px 30px -5px rgba(147, 51, 234, 0.4)",
            "0 20px 25px -5px rgba(59, 130, 246, 0.3)"
          ]
        }}
        transition={{
          boxShadow: {
            duration: 2,
            repeat: Infinity,
            repeatType: "reverse"
          }
        }}
      >
        <div className="relative">
          <MessageCircle className="w-8 h-8 md:w-9 md:h-9" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full border-2 border-white"></div>
        </div>
        <span className="sr-only">Open Health Assistant</span>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className={`
              fixed bottom-24 right-6 z-50
              w-90 md:w-100 h-[600px] md:h-[700px]
              bg-white rounded-3xl shadow-2xl
              flex flex-col overflow-hidden
              border border-gray-200/50
              backdrop-blur-sm
            `}
            role="dialog"
            aria-labelledby="chatbot-title"
          >
            <ChatHeader />
            <ChatBody />
            <ChatInput />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/30 z-40 backdrop-blur-sm"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ChatbotComponent;

// Usage Example Component
export const AppWithChatbot = () => {
  return (
    <ChatProvider>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-100">
        {/* Your main website content */}
        <header className="p-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Smart Health Companion
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            AI-powered healthcare with symptom analysis, medicine scanning, doctor matching, 
            and 24/7 mental health support
          </p>
        </header>

        {/* Feature Highlights */}
        <div className="max-w-6xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: Stethoscope, title: "Symptom Analysis", desc: "AI-powered health assessment" },
            { icon: Pill, title: "Medicine Scanner", desc: "Instant drug information" },
            { icon: Heart, title: "Mental Health", desc: "24/7 emotional support" }
          ].map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <feature.icon className="w-12 h-12 text-blue-500 mb-4" />
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Floating Chat Widget */}
        <ChatbotComponent />
      </div>
    </ChatProvider>
  );
};