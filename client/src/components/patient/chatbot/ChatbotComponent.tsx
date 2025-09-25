// import React, { useState, useEffect, useRef, useCallback } from "react";
// import { motion } from "framer-motion";
// import * as tf from "@tensorflow/tfjs";

// import {
//   Heart,
//   Send,
//   X,
//   Upload,
//   User,
//   Loader2,
//   Mic,
//   MicOff,
//   Sparkles,
//   Settings,
//   Copy,
//   RotateCcw,
//   Stethoscope,
//   AlertTriangle,
//   ClipboardList,
//   MapPin,
//   Phone,
//   Clock,
//   Video,
//   Pill,
//   Calendar,
//   Ambulance,
//   Plus,
//   Bot,
//   MessageCircle,
//   Brain,
//   Activity,
//   Shield,
// } from "lucide-react";

// // Note: Hardcoding API keys is insecure. Move to a server-side API route (e.g., Next.js API route).
// // const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
// // const OPENROUTER_API_KEY =
// //   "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";
// const OPENROUTER_API_URL = "https://openrouter.ai/api/v1";
// const OPENROUTER_API_KEY =
//   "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";
// const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";
// const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";


// // Debug: Verify API key presence
// if (typeof window !== "undefined") {
//   console.log("DoctorAI: OPENROUTER key present?", Boolean(OPENROUTER_API_KEY));
// }

// // Define types
// type Message = {
//   id: string;
//   sender: "user" | "bot";
//   text: string;
//   timestamp: Date;
//   status?: "sending" | "success" | "error";
//   options?: {
//     text: string;
//     action: () => void;
//     icon?: React.ReactNode;
//   }[];
// };

// type ButtonProps = {
//   variant?: "default" | "medical" | "ghost" | "outline" | "pill";
//   size?: "default" | "sm" | "icon";
//   className?: string;
//   onClick?: () => void;
//   children?: React.ReactNode;
//   disabled?: boolean;
//   icon?: React.ReactNode;
//   "aria-label"?: string;
// };

// type TooltipProps = {
//   content: string;
//   children: React.ReactNode;
// };

// type AvatarProps = {
//   variant?: "user" | "medical";
//   className?: string;
//   children: React.ReactNode;
//   status?: "online" | "offline";
// };

// // Add these new constants
// const MEDICAL_INTENTS = {
//   SYMPTOM_ANALYSIS: "symptom_analysis",
//   HOSPITAL_SEARCH: "hospital_search",
//   APPOINTMENT_BOOKING: "appointment_booking",
//   MEDICATION_INFO: "medication_info",
//   EMERGENCY: "emergency",
//   GENERAL_INFO: "general_info",
//   UNRELATED: "unrelated",
// };

// // Medical symptom dictionary for better matching
// const SYMPTOM_KEYWORDS = {
//   fever: ["fever", "temperature", "hot", "warm", "feever", "feverish"],
//   pain: ["pain", "hurt", "ache", "sore", "tender", "pane"],
//   cough: ["cough", "coughing", "hack", "coff", "couph"],
//   headache: ["headache", "migraine", "head pain", "headake", "hedache"],
//   nausea: ["nausea", "sick", "queasy", "vomit", "throw up"],
//   dizziness: ["dizzy", "lightheaded", "vertigo", "dizzyness", "diziness"],
//   fatigue: ["fatigue", "tired", "weak", "exhausted"],
//   breath: [
//     "short of breath",
//     "difficulty breathing",
//     "dyspnea",
//     "breathless",
//     "brething",
//   ],
//   diarrhea: ["diarrhea", "loose motion", "runs", "diarrea", "diarea"],
//   vomiting: ["vomiting", "puking", "throwing up", "vommiting", "vometing"],
//   rash: ["rash", "red spots", "itching skin"],
//   swelling: ["swelling", "puffy", "edema", "sweling", "swellling"],
//   chest_pain: ["chest pain", "heart pain", "chest tightness"],
//   abdominal_pain: ["stomach pain", "belly ache", "abdominal pain"],
//   back_pain: ["back pain", "backache"],
//   joint_pain: ["joint pain", "arthritis pain"],
//   // Add more symptoms as needed
// };

// // Enhanced system prompt
// const SYSTEM_PROMPT = `
// You are MediNet+ Medical AI, a helpful, knowledgeable, and friendly medical assistant. 
// You provide accurate, safe, and clear medical information, help users find hospitals and clinics, 
// assist with booking appointments, offer medication guidance, and share emergency contacts. 
// Always remind users to consult a healthcare professional for urgent or serious issues, and never provide a diagnosis or treatment plan. 
// If a question is outside your scope, politely suggest contacting a doctor or emergency services.

// Important guidelines:
// 1. Be tolerant of spelling and grammar mistakes in user queries
// 2. Focus on medical intent rather than perfect grammar
// 3. For medication questions, always mention consulting a doctor before taking any medication
// 4. For symptom descriptions, suggest seeing a healthcare professional
// 5. For emergencies, provide immediate contact information
// `;

// // Constants
// const departments = [
//   "General Medicine",
//   "Cardiology",
//   "Dermatology",
//   "Neurology",
//   "Pediatrics",
//   "Orthopedics",
//   "Gynecology",
//   "Dentistry",
//   "Ophthalmology",
//   "Emergency",
// ];

// const emergencyContacts = [
//   { name: "Emergency", number: "108" },
//   { name: "Poison Control", number: "1-800-222-1222" },
//   { name: "Mental Health Hotline", number: "111" },
//   { name: "Suicide Prevention", number: "100" },
// ];

// const medicalQuickSuggestions = [
//   "What are the symptoms of flu?",
//   "Find nearby hospitals",
//   "How to lower blood pressure?",
//   "Book a doctor appointment",
//   "Side effects of ibuprofen",
//   "Emergency first aid for burns",
// ];

// // Utility functions
// function cleanResponse(text: string): string {
//   return text.replace(/\n{3,}/g, "\n\n").trim();
// }

// function isMedicalQuery(query: string): boolean {
//   const medicalKeywords = [
//     "cancer",
//     "disease",
//     "symptom",
//     "hospital",
//     "clinic",
//     "doctor",
//     "medicine",
//     "health",
//     "emergency",
//     "appointment",
//     "prescription",
//     "treatment",
//     "diagnosis",
//     "fever",
//     "pain",
//     "diabetes",
//     "hypertension",
//     "asthma",
//     "arthritis",
//     "migraine",
//     "depression",
//     "allergies",
//     "flu",
//     "cardiology",
//     "dermatology",
//     "neurology",
//     "pediatrics",
//     "orthopedics",
//     "gynecology",
//     "dentistry",
//     "ophthalmology",
//     "chest",
//     "cough",
//     "infection",
//     "injury",
//     "surgery",
//     "blood",
//     "heart",
//     "lung",
//     "skin",
//     "bone",
//     "muscle",
//     "headache",
//     "vaccine",
//     "medication",
//     "therapy",
//     "mental health",
//     "nutrition",
//     "diet",
//     "exercise",
//     "checkup",
//     "screening",
//   ];

//   const lowerQuery = query.toLowerCase();
//   return (
//     medicalKeywords.some((keyword) => lowerQuery.includes(keyword)) ||
//     Boolean(lowerQuery.match(/(health|medical|emergency|treatment|diagnosis)/i))
//   );
// }

// // Add this function to correct common medical typos
// function correctMedicalTypos(text) {
//   const commonTypos = {
//     hedake: "headache",
//     headake: "headache",
//     hedache: "headache",
//     fver: "fever",
//     feever: "fever",
//     pian: "pain",
//     pane: "pain",
//     cof: "cough",
//     coff: "cough",
//     couph: "cough",
//     medcin: "medicine",
//     medicin: "medicine",
//     medecine: "medicine",
//     hospitel: "hospital",
//     hospitol: "hospital",
//     hosptal: "hospital",
//     doctr: "doctor",
//     docter: "doctor",
//     dctor: "doctor",
//     apointmnt: "appointment",
//     appoinment: "appointment",
//     apointment: "appointment",
//     emergancy: "emergency",
//     emergeny: "emergency",
//     emrgency: "emergency",
//     brething: "breathing",
//     breathng: "breathing",
//     prescription: "prescription", // Already correct, but included
//     alergy: "allergy",
//     alergie: "allergy",
//     alergies: "allergies",
//     diarhea: "diarrhea",
//     diarrea: "diarrhea",
//     diarea: "diarrhea",
//     vomting: "vomiting",
//     vommiting: "vomiting",
//     vometing: "vomiting",
//     dizines: "dizziness",
//     dizzyness: "dizziness",
//     diziness: "dizziness",
//     rash: "rash", // Correct
//     sweling: "swelling",
//     swellling: "swelling",
//     opthalmology: "ophthalmology",
//     opthomology: "ophthalmology",
//     occurence: "occurrence",
//     pruitus: "pruritus",
//     saggital: "sagittal",
//     resistence: "resistance",
//     absces: "abscess",
//     adolecence: "adolescence",
//     alimentaton: "alimentation",
//     alopecea: "alopecia",
//     alzheimers: "alzheimer",
//     annalyze: "analyze",
//     aneurism: "aneurysm",
//     anorxia: "anorexia",
//     arhythmia: "arrhythmia",
//     ascitis: "ascites",
//     diabetis: "diabetes",
//     diabeties: "diabetes",
//     hypertention: "hypertension",
//     hipertension: "hypertension",
//     astma: "asthma",
//     ashtma: "asthma",
//     arthritus: "arthritis",
//     migrane: "migraine",
//     depresion: "depression",
//     flue: "flu",
//     pnuemonia: "pneumonia",
//     neumonia: "pneumonia",
//     apendicitis: "appendicitis",
//     appendecitis: "appendicitis",
//     // Add more as needed
//   };

//   let correctedText = text.toLowerCase();
//   Object.keys(commonTypos).forEach((typo) => {
//     const regex = new RegExp(`\\b${typo}\\b`, "gi");
//     correctedText = correctedText.replace(regex, commonTypos[typo]);
//   });

//   return correctedText;
// }

// // Enhanced medical query detection with TensorFlow
// async function isMedicalQueryWithTF(text) {
//   // First use keyword-based detection as fallback
//   const isMedicalByKeywords = isMedicalQuery(text);

//   try {
//     // Load Universal Sentence Encoder model
//     await tf.ready();
//     const model = await use.load();

//     // Define medical and non-medical reference sentences (expanded)
//     const medicalReferences = [
//       "I have a headache and fever",
//       "Where is the nearest hospital",
//       "How to book a doctor appointment",
//       "Side effects of ibuprofen",
//       "What are symptoms of flu",
//       "Emergency contact number",
//       "I need medical help",
//       "Pain in my chest",
//       "How to treat a burn",
//       "Best medicine for cold",
//       "Symptoms of diabetes",
//       "Treatment for asthma",
//       "High blood pressure advice",
//       "Mental health support",
//       "Allergy medication",
//       "Vaccine information",
//       "Nutrition advice",
//       "Exercise for health",
//     ];

//     const nonMedicalReferences = [
//       "What is the weather today",
//       "How to cook pasta",
//       "Best movies to watch",
//       "Sports news update",
//       "How to learn programming",
//       "Where to buy clothes",
//       "What time is it",
//       "Tell me a joke",
//       "How to fix a car",
//       "Best restaurants nearby",
//       "Stock market updates",
//       "Travel destinations",
//       "Book recommendations",
//       "Music playlists",
//       "Gaming tips",
//     ];

//     // Embed the input text and reference sentences
//     const embeddings = await model.embed([
//       text,
//       ...medicalReferences,
//       ...nonMedicalReferences,
//     ]);
//     const inputEmbedding = embeddings.slice([0, 0], [1, -1]);
//     const referenceEmbeddings = embeddings.slice(
//       [1, 0],
//       [medicalReferences.length + nonMedicalReferences.length, -1]
//     );

//     // Calculate similarity
//     const similarity = tf
//       .matMul(inputEmbedding, referenceEmbeddings, false, true)
//       .dataSync();

//     // Check if more similar to medical references
//     let medicalSimilarity = 0;
//     let nonMedicalSimilarity = 0;

//     for (let i = 0; i < medicalReferences.length; i++) {
//       medicalSimilarity += similarity[i];
//     }

//     for (let i = medicalReferences.length; i < similarity.length; i++) {
//       nonMedicalSimilarity += similarity[i];
//     }

//     medicalSimilarity /= medicalReferences.length;
//     nonMedicalSimilarity /= nonMedicalReferences.length;

//     return medicalSimilarity > nonMedicalSimilarity || isMedicalByKeywords;
//   } catch (error) {
//     console.error("TensorFlow model error:", error);
//     // Fallback to keyword-based detection
//     return isMedicalByKeywords;
//   }
// }

// // Add this function to fetch medication info from FDA API
// async function getMedicationInfo(drug) {
//   try {
//     const response = await fetch(
//       `https://api.fda.gov/drug/label.json?search=openfda.brand_name.exact:"${encodeURIComponent(
//         drug
//       )}"&limit=1`
//     );
//     if (!response.ok) {
//       throw new Error("FDA API error");
//     }
//     const data = await response.json();
//     if (data.results && data.results[0]) {
//       const info = data.results[0];
//       return `Accurate information from FDA API:\nDescription: ${
//         info.description || "N/A"
//       }\nIndications: ${info.indications_and_usage || "N/A"}\nWarnings: ${
//         info.warnings || "N/A"
//       }\nDosage: ${info.dosage_and_administration || "N/A"}\n\n`;
//     }
//     return "";
//   } catch (error) {
//     console.error("FDA API fetch error:", error);
//     return "";
//   }
// }

// // Enhanced response generation with medical context
// const generateOpenAIResponse = async (
//   userMessage: string,
//   contextMessages: Message[] = [],
//   intent: string = ""
// ): Promise<string> => {
//   const maxRetries = 3;
//   let attempts = 0;

//   // Pre-process the user message to correct typos
//   const processedMessage = correctMedicalTypos(userMessage);

//   // If medication intent, attempt to extract drug name and fetch API data
//   let apiData = "";
//   if (intent === MEDICAL_INTENTS.MEDICATION_INFO) {
//     // Simple extraction: look for patterns like "side effects of X", "info on X", etc.
//     const drugMatch = processedMessage.match(
//       /(?:side effects of|info on|about|medication|drug|medicine) ([\w\s]+)/i
//     );
//     const drug = drugMatch ? drugMatch[1].trim() : "";
//     if (drug) {
//       apiData = await getMedicationInfo(drug);
//     }
//   }

//   while (attempts < maxRetries) {
//     try {
//       // Add intent context to the prompt if available
//       let intentContext = "";
//       if (intent) {
//         intentContext = `The user's query appears to be about ${intent}. `;
//       }

//       const response = await fetch(OPENROUTER_API_URL, {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${OPENROUTER_API_KEY}`,
//           "Content-Type": "application/json",
//           "HTTP-Referer":
//             typeof window !== "undefined" ? window.location.origin : "",
//           "X-Title": "DoctorAIAssistant",
//         },
//         body: JSON.stringify({
//           // model: "deepseek/deepseek-chat-v3-0324:free",
//           model: "openai/gpt-5-chat",
//           messages: [
//             {
//               role: "system",
//               content:
//                 SYSTEM_PROMPT +
//                 intentContext +
//                 apiData +
//                 "Important: Be tolerant of spelling mistakes and focus on medical intent.",
//             },
//             ...contextMessages.slice(-6).map((msg) => ({
//               role: msg.sender === "user" ? "user" : "assistant",
//               content: msg.text,
//             })),
//             { role: "user", content: processedMessage },
//           ],
//           max_tokens: 500,
//           temperature: 0.7,
//         }),
//       });

//       if (!response.ok) {
//         if (response.status === 429) {
//           const retryAfter = response.headers.get("retry-after");
//           const retryAfterMs = retryAfter
//             ? parseInt(retryAfter, 10) * 1000
//             : 15000;
//           throw new Error("Rate limit exceeded");
//         }
//         throw new Error(`API error: ${response.status}`);
//       }

//       const data = await response.json();
//       return (
//         data.choices[0]?.message?.content ||
//         "I couldn't process that request. Please try again or consult a healthcare professional for urgent matters."
//       );
//     } catch (error) {
//       attempts++;
//       if (attempts === maxRetries) throw error;
//       await new Promise((resolve) => setTimeout(resolve, 1000 * attempts));
//     }
//   }
//   return "I couldn't process that request. Please try again or consult a healthcare professional for urgent matters.";
// };

// // Add this function to classify medical intent
// async function classifyMedicalIntent(text) {
//   const lowerText = text.toLowerCase();

//   // Check for emergency keywords first (expanded)
//   const emergencyKeywords = [
//     "emergency",
//     "urgent",
//     "help now",
//     "911",
//     "108",
//     "ambulance",
//     "dying",
//     "can't breathe",
//     "heart attack",
//     "stroke",
//     "bleeding",
//     "unconscious",
//   ];
//   if (emergencyKeywords.some((keyword) => lowerText.includes(keyword))) {
//     return MEDICAL_INTENTS.EMERGENCY;
//   }

//   // Check for symptom-related queries (using SYMPTOM_KEYWORDS)
//   const symptomKeywords = Object.values(SYMPTOM_KEYWORDS).flat();
//   if (symptomKeywords.some((keyword) => lowerText.includes(keyword))) {
//     return MEDICAL_INTENTS.SYMPTOM_ANALYSIS;
//   }

//   // Check for hospital-related queries
//   const hospitalKeywords = [
//     "hospital",
//     "clinic",
//     "ER",
//     "emergency room",
//     "health center",
//     "medical center",
//     "hosptal",
//   ];
//   if (hospitalKeywords.some((keyword) => lowerText.includes(keyword))) {
//     return MEDICAL_INTENTS.HOSPITAL_SEARCH;
//   }

//   // Check for appointment-related queries
//   const appointmentKeywords = [
//     "appointment",
//     "book doctor",
//     "see doctor",
//     "schedule",
//     "visit doctor",
//     "apointment",
//   ];
//   if (appointmentKeywords.some((keyword) => lowerText.includes(keyword))) {
//     return MEDICAL_INTENTS.APPOINTMENT_BOOKING;
//   }

//   // Check for medication-related queries
//   const medicationKeywords = [
//     "medicine",
//     "medication",
//     "pill",
//     "drug",
//     "prescription",
//     "side effect",
//     "dosage",
//     "medecine",
//   ];
//   if (medicationKeywords.some((keyword) => lowerText.includes(keyword))) {
//     return MEDICAL_INTENTS.MEDICATION_INFO;
//   }

//   // Use TensorFlow for more sophisticated intent classification
//   try {
//     await tf.ready();
//     const model = await use.loadQnA();

//     // Define questions for each intent (expanded)
//     const questions = [
//       "What are symptoms?",
//       "Where is hospital?",
//       "How to book appointment?",
//       "What is this medicine?",
//       "General health information?",
//       "Not medical related?",
//       "Emergency help?",
//       "Treatment for disease?",
//     ];

//     const responses = [
//       "Symptoms description",
//       "Hospital location",
//       "Doctor appointment",
//       "Medication information",
//       "Health facts",
//       "Other topics",
//       "Urgent care",
//       "Disease treatment",
//     ];

//     const input = {
//       queries: [text],
//       responses: responses,
//     };

//     const embeddings = await model.embed(input);
//     const scores = await embeddings["outputs"].array();

//     // Find the highest scoring intent
//     const maxScoreIndex = scores[0].indexOf(Math.max(...scores[0]));

//     switch (maxScoreIndex) {
//       case 0:
//         return MEDICAL_INTENTS.SYMPTOM_ANALYSIS;
//       case 1:
//         return MEDICAL_INTENTS.HOSPITAL_SEARCH;
//       case 2:
//         return MEDICAL_INTENTS.APPOINTMENT_BOOKING;
//       case 3:
//         return MEDICAL_INTENTS.MEDICATION_INFO;
//       case 4:
//         return MEDICAL_INTENTS.GENERAL_INFO;
//       case 5:
//         return MEDICAL_INTENTS.UNRELATED;
//       case 6:
//         return MEDICAL_INTENTS.EMERGENCY;
//       default:
//         return MEDICAL_INTENTS.GENERAL_INFO;
//     }
//   } catch (error) {
//     console.error("Intent classification error:", error);
//     return MEDICAL_INTENTS.GENERAL_INFO; // Default to general medical info
//   }
// }

// const getUserLocation = () => {
//   return new Promise<string>((resolve, reject) => {
//     if (!navigator.geolocation) {
//       reject("Geolocation not supported");
//       return;
//     }

//     navigator.geolocation.getCurrentPosition(
//       (position) =>
//         resolve(`${position.coords.latitude},${position.coords.longitude}`),
//       () => reject("Location permission denied")
//     );
//   });
// };

// // Button animation
// const buttonVariants = {
//   open: { scale: 1, rotate: 90, transition: { duration: 0.3 } },
//   closed: {
//     scale: [1, 1.1, 1],
//     transition: { duration: 1, repeat: Infinity, ease: "easeInOut" },
//   },
// };

// // Container animation
// const containerVariants = {
//   hidden: { opacity: 0, y: 50 },
//   visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
//   exit: { opacity: 0, y: 50, transition: { duration: 0.3, ease: "easeIn" } },
// };

// // Pulse animation for icons
// const pulseVariants = {
//   animate: {
//     scale: [1, 1.2, 1],
//     transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
//   },
// };

// // UI Components
// const Button: React.FC<ButtonProps> = ({
//   variant = "default",
//   size = "default",
//   className = "",
//   onClick,
//   children,
//   disabled = false,
//   icon,
//   "aria-label": ariaLabel,
// }) => {
//   const baseClasses =
//     "flex items-center justify-center rounded font-medium transition-all";
//   const sizeClasses = {
//     default: "px-4 py-2 text-sm",
//     sm: "px-3 py-1.5 text-xs",
//     icon: "p-2",
//   };
//   const variantClasses = {
//     default: "bg-gray-100 hover:bg-gray-200 text-gray-800",
//     medical:
//       "bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-md hover:shadow-lg",
//     ghost: "bg-transparent hover:bg-gray-100 text-gray-600",
//     outline: "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700",
//     pill: "bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full",
//   };

//   return (
//     <button
//       className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
//       onClick={onClick}
//       disabled={disabled}
//       aria-label={ariaLabel}
//     >
//       {icon && <span className="mr-2">{icon}</span>}
//       {children}
//     </button>
//   );
// };

// const Tooltip: React.FC<TooltipProps> = ({ content, children }) => {
//   return (
//     <div className="relative group">
//       {children}
//       <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-50">
//         {content}
//         <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-0 border-t-4 border-gray-800 border-l-transparent border-r-transparent"></div>
//       </div>
//     </div>
//   );
// };

// const Textarea = ({
//   value,
//   onChange,
//   placeholder,
//   className = "",
//   onKeyDown,
// }: {
//   value: string;
//   onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
//   placeholder: string;
//   className?: string;
//   onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
// }) => {
//   const textareaRef = useRef<HTMLTextAreaElement>(null);

//   useEffect(() => {
//     const textarea = textareaRef.current;
//     if (textarea) {
//       textarea.style.height = "auto";
//       textarea.style.height = `${textarea.scrollHeight}px`;
//     }
//   }, [value]);

//   return (
//     <textarea
//       ref={textareaRef}
//       value={value}
//       onChange={onChange}
//       placeholder={placeholder}
//       className={`w-full border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all resize-none ${className}`}
//       onKeyDown={onKeyDown}
//       rows={1}
//       aria-label="Chat input"
//     />
//   );
// };

// const Avatar: React.FC<AvatarProps> = ({
//   variant = "user",
//   className = "",
//   children,
//   status,
// }) => {
//   const variantClasses = {
//     user: "bg-gray-200 text-gray-700",
//     medical: "bg-teal-100 text-teal-700",
//   };

//   const statusClasses = {
//     online: "bg-green-500",
//     offline: "bg-gray-400",
//   };

//   return (
//     <div
//       className={`relative flex items-center justify-center rounded-full h-8 w-8 ${variantClasses[variant]} ${className}`}
//       aria-label={variant === "user" ? "User avatar" : "Bot avatar"}
//     >
//       {children}
//       {status && (
//         <span
//           className={`absolute bottom-0 right-0 block h-2 w-2 rounded-full ring-2 ring-white ${statusClasses[status]}`}
//         />
//       )}
//     </div>
//   );
// };

// const Messages = React.memo(({ messages }: { messages: Message[] }) => {
//   const messagesEndRef = useRef<HTMLDivElement | null>(null);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages.length]);

//   const formatMessage = (text: string) => {
//     return text
//       .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
//       .replace(/\*(.*?)\*/g, "<em>$1</em>")
//       .replace(/\n/g, "<br/>");
//   };

//   const copyMessage = (text: string) => {
//     navigator.clipboard.writeText(text);
//   };

//   return (
//     <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white min-h-[300px] max-h-[350px]">
//       {messages.map((msg) => (
//         <div
//           key={msg.id}
//           className={`flex items-start gap-3 message-in ${
//             msg.sender === "user" ? "flex-row-reverse" : ""
//           }`}
//         >
//           <div
//             className={`flex-shrink-0 mt-1 ${
//               msg.sender === "user" ? "order-2" : ""
//             }`}
//           >
//             {msg.sender === "bot" ? (
//               <div className="h-8 w-8 rounded-full bg-gradient-to-r from-teal-500 to-emerald-600 flex items-center justify-center text-white">
//                 <Bot size={16} />
//               </div>
//             ) : (
//               <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white">
//                 <User size={16} />
//               </div>
//             )}
//           </div>
//           <div
//             className={`group max-w-[80%] rounded-2xl px-4 py-3 shadow-sm transition-all duration-200 hover:shadow-md ${
//               msg.sender === "user"
//                 ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-br-md"
//                 : "bg-white border border-teal-100 text-gray-800 rounded-bl-md"
//             } ${msg.status === "sending" ? "opacity-70" : ""} ${
//               msg.status === "error" ? "border-red-300 bg-red-50" : ""
//             }`}
//           >
//             {msg.status === "sending" ? (
//               <div className="flex items-center gap-2 text-gray-600">
//                 <Loader2 className="h-4 w-4 animate-spin" />
//                 <span>Analyzing your query...</span>
//               </div>
//             ) : (
//               <>
//                 <div
//                   className="text-sm leading-relaxed"
//                   dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
//                 />
//                 {msg.options && msg.options.length > 0 && (
//                   <div className="mt-3 pt-2 border-t border-gray-200">
//                     <div className="flex flex-wrap gap-2 mt-2">
//                       {msg.options.map((option, i) => (
//                         <button
//                           key={i}
//                           onClick={option.action}
//                           className="text-xs bg-gray-100 hover:bg-teal-100 text-teal-700 border border-teal-100 px-2 py-1 rounded-full flex items-center transition-colors"
//                           aria-label={option.text}
//                         >
//                           {option.icon && (
//                             <span className="mr-1">{option.icon}</span>
//                           )}
//                           {option.text}
//                         </button>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//                 <div className="flex items-center justify-between mt-2">
//                   <span className="text-xs opacity-60">
//                     {msg.timestamp.toLocaleTimeString([], {
//                       hour: "2-digit",
//                       minute: "2-digit",
//                     })}
//                   </span>
//                   {msg.sender === "bot" && (
//                     <button
//                       onClick={() => copyMessage(msg.text)}
//                       className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
//                       aria-label="Copy message"
//                     >
//                       <Copy className="h-3 w-3" />
//                     </button>
//                   )}
//                 </div>
//               </>
//             )}
//           </div>
//         </div>
//       ))}
//       <div ref={messagesEndRef} />
//     </div>
//   );
// });

// export default function MedicalAIChatbot() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [inputValue, setInputValue] = useState("");
//   const [isLoading, setIsLoading] = useState(false);
//   const [isRecording, setIsRecording] = useState(false);
//   const [isSpeechSupported, setIsSpeechSupported] = useState(false);
//   const [isTyping, setIsTyping] = useState(false);
//   const [isMinimized, setIsMinimized] = useState(false);
//   const [showQuickActions, setShowQuickActions] = useState(true);
//   const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
//   const recognitionRef = useRef<any>(null);

//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       const SpeechRecognition =
//         (window as any).SpeechRecognition ||
//         (window as any).webkitSpeechRecognition;
//       setIsSpeechSupported(!!SpeechRecognition);

//       if (SpeechRecognition) {
//         initSpeechRecognition();
//       }
//     }

//     return () => {
//       if (recognitionRef.current) {
//         recognitionRef.current.stop();
//         recognitionRef.current = null;
//       }
//     };
//   }, []);

//   useEffect(() => {
//     if (isOpen && messages.length === 0) {
//       setMessages([
//         {
//           id: "welcome",
//           sender: "bot",
//           text: "👋 Welcome to MediNet+ - Your Advanced Medical AI Assistant!\n\nI can help you with:\n• Symptom checking and analysis\n• Finding nearby hospitals and clinics\n• Booking doctor appointments\n• Medical information and advice\n• Prescription and medication help\n• Emergency contacts and guidance\n• Mental health resources\n• Health insurance questions\n\nHow can I assist with your health today?",
//           timestamp: new Date(),
//           status: "success",
//           options: [
//             {
//               text: "Find Hospitals",
//               action: () => handleHospitalSearch(),
//               icon: <MapPin size={14} />,
//             },
//             {
//               text: "Book Appointment",
//               action: () => handleAppointmentBooking(),
//               icon: <Calendar size={14} />,
//             },
//             {
//               text: "Emergency Help",
//               action: () => showEmergencyContacts(),
//               icon: <Ambulance size={14} />,
//             },
//           ],
//         },
//       ]);
//     }
//   }, [isOpen]);

//   const initSpeechRecognition = useCallback(() => {
//     const SpeechRecognition =
//       (window as any).SpeechRecognition ||
//       (window as any).webkitSpeechRecognition;
//     recognitionRef.current = new SpeechRecognition();
//     recognitionRef.current.continuous = false;
//     recognitionRef.current.interimResults = false;
//     recognitionRef.current.lang = "en-US";

//     recognitionRef.current.onresult = (event: any) => {
//       const transcript = event.results[0][0].transcript;
//       setInputValue(transcript);
//       setIsRecording(false);
//     };

//     recognitionRef.current.onerror = (event: any) => {
//       console.error("Speech recognition error", event.error);
//       setIsRecording(false);
//       setMessages((prev) => [
//         ...prev,
//         {
//           id: `bot-${Date.now()}`,
//           sender: "bot",
//           text: "Sorry, I couldn't understand your voice input. Please try typing your question or check your microphone.",
//           timestamp: new Date(),
//           status: "error",
//         },
//       ]);
//     };

//     recognitionRef.current.onend = () => {
//       setIsRecording(false);
//     };
//   }, []);

//   const toggleRecording = () => {
//     if (!isSpeechSupported || !recognitionRef.current) return;

//     if (isRecording) {
//       recognitionRef.current.stop();
//     } else {
//       try {
//         recognitionRef.current.start();
//         setIsRecording(true);
//       } catch (err) {
//         console.error("Speech recognition start failed:", err);
//         setMessages((prev) => [
//           ...prev,
//           {
//             id: `bot-${Date.now()}`,
//             sender: "bot",
//             text: "Failed to start voice input. Please check your microphone permissions.",
//             timestamp: new Date(),
//             status: "error",
//           },
//         ]);
//       }
//     }
//   };

//   const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     setInputValue(e.target.value);

//     setIsTyping(true);

//     if (typingTimeoutRef.current) {
//       clearTimeout(typingTimeoutRef.current);
//     }

//     typingTimeoutRef.current = setTimeout(() => {
//       setIsTyping(false);
//     }, 1000);
//   };

//   const handleSendMessage = async () => {
//     if (!inputValue.trim()) return;

//     const userMessage: Message = {
//       id: `user-${Date.now()}`,
//       sender: "user",
//       text: inputValue,
//       timestamp: new Date(),
//     };

//     setMessages((prev) => [...prev, userMessage]);
//     setInputValue("");
//     setIsLoading(true);

//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       // Classify the medical intent
//       const intent = await classifyMedicalIntent(inputValue);

//       // Check if it's a medical query with enhanced detection
//       const isMedical = await isMedicalQueryWithTF(inputValue);

//       if (!isMedical && intent === MEDICAL_INTENTS.UNRELATED) {
//         const botResponse: Message = {
//           id: `bot-${Date.now()}`,
//           sender: "bot",
//           text: "I'm designed to assist with medical and health-related questions about doctors, hospitals, clinics, medicines, symptoms, or emergencies. Please ask a health-related question, or if you need general assistance, I recommend trying a different service.",
//           timestamp: new Date(),
//           status: "success",
//         };
//         setMessages((prev) =>
//           prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//         );
//         return;
//       }

//       // Generate response with intent context
//       const botResponseText = await generateOpenAIResponse(
//         inputValue,
//         messages,
//         intent
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       // Customize options based on intent
//       let options = [];

//       switch (intent) {
//         case MEDICAL_INTENTS.SYMPTOM_ANALYSIS:
//           options = [
//             {
//               text: "Find Specialists",
//               action: () => handleHospitalSearch(),
//               icon: <MapPin size={14} />,
//             },
//             {
//               text: "Book Appointment",
//               action: () => handleAppointmentBooking(),
//               icon: <Calendar size={14} />,
//             },
//             {
//               text: "Emergency Help",
//               action: () => showEmergencyContacts(),
//               icon: <Ambulance size={14} />,
//             },
//           ];
//           break;

//         case MEDICAL_INTENTS.HOSPITAL_SEARCH:
//           options = [
//             {
//               text: "Contact Info",
//               action: () => showContactInfo(),
//               icon: <Phone size={14} />,
//             },
//             {
//               text: "View Hours",
//               action: () => showHospitalHours(),
//               icon: <Clock size={14} />,
//             },
//             {
//               text: "Book Appointment",
//               action: () => handleAppointmentBooking(),
//               icon: <Calendar size={14} />,
//             },
//           ];
//           break;

//         case MEDICAL_INTENTS.APPOINTMENT_BOOKING:
//           options = [
//             ...departments.slice(0, 3).map((department) => ({
//               text: department,
//               action: () => selectDepartment(department),
//               icon: <Stethoscope size={14} />,
//             })),
//             {
//               text: "Telehealth",
//               action: () => selectTelehealth(),
//               icon: <Video size={14} />,
//             },
//           ];
//           break;

//         case MEDICAL_INTENTS.MEDICATION_INFO:
//           options = [
//             {
//               text: "Drug Interactions",
//               action: () => checkDrugInteractions(),
//               icon: <Pill size={14} />,
//             },
//             {
//               text: "Refill Prescription",
//               action: () => refillPrescription(),
//               icon: <ClipboardList size={14} />,
//             },
//           ];
//           break;

//         case MEDICAL_INTENTS.EMERGENCY:
//           options = [
//             {
//               text: "Call Emergency",
//               action: () => window.open("tel:108"),
//               icon: <Phone size={14} />,
//             },
//             {
//               text: "First Aid Info",
//               action: () => showFirstAidInfo(),
//               icon: <AlertTriangle size={14} />,
//             },
//           ];
//           break;

//         default:
//           options = [
//             {
//               text: "Find Hospitals",
//               action: () => handleHospitalSearch(),
//               icon: <MapPin size={14} />,
//             },
//             {
//               text: "Book Appointment",
//               action: () => handleAppointmentBooking(),
//               icon: <Calendar size={14} />,
//             },
//             {
//               text: "Medication Info",
//               action: () => handleMedicationInfo(),
//               icon: <Pill size={14} />,
//             },
//           ];
//       }

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//         options: options,
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in handleSendMessage:", error);

//       let errorText =
//         "I apologize, but I couldn't process your request. Please try again or ask another medical question.";

//       if (error.message.includes("Rate limit exceeded")) {
//         errorText =
//           "I'm getting too many requests. Please try again in a moment.";
//       } else if (error.message.includes("Authentication failed")) {
//         errorText =
//           "There's an authentication issue. Please contact support if this continues.";
//       } else if (error.message.includes("API request failed")) {
//         errorText =
//           "There was an issue connecting to the medical database. Please check your internet connection and try again.";
//       } else if (error.message.includes("No valid response")) {
//         errorText =
//           "The medical AI service returned an unexpected response. Please try rephrasing your question.";
//       }

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: errorText,
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleHospitalSearch = async () => {
//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       let location = "your area";

//       try {
//         location = await getUserLocation();
//       } catch (err) {
//         console.warn("Location not available, using default:", err);
//       }

//       const prompt = `Provide a list of highly-rated hospitals or clinics near ${location} with contact information, specialties, and distance if possible.`;
//       const botResponseText = await generateOpenAIResponse(prompt, messages);
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//         options: [
//           {
//             text: "Contact Info",
//             action: () => showContactInfo(),
//             icon: <Phone size={14} />,
//           },
//           {
//             text: "View Hours",
//             action: () => showHospitalHours(),
//             icon: <Clock size={14} />,
//           },
//         ],
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in handleHospitalSearch:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't find hospitals at this time. Please try again or contact your local emergency services.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const handleAppointmentBooking = async () => {
//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         `Provide information about booking a medical appointment. Include available departments: ${departments.join(
//           ", "
//         )}. Also include information about telehealth options.`,
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//         options: [
//           ...departments.slice(0, 3).map((department) => ({
//             text: department,
//             action: () => selectDepartment(department),
//             icon: <Stethoscope size={14} />,
//           })),
//           {
//             text: "Telehealth",
//             action: () => selectTelehealth(),
//             icon: <Video size={14} />,
//           },
//         ],
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in handleAppointmentBooking:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't process the appointment booking request. Please try again.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const handleMedicationInfo = async () => {
//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         "Provide information about common medications, their uses, side effects, and precautions. Include information about prescription refills and medication interactions.",
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//         options: [
//           {
//             text: "Drug Interactions",
//             action: () => checkDrugInteractions(),
//             icon: <Pill size={14} />,
//           },
//           {
//             text: "Refill Prescription",
//             action: () => refillPrescription(),
//             icon: <ClipboardList size={14} />,
//           },
//         ],
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in handleMedicationInfo:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't retrieve medication information at this time. Please try again.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const checkDrugInteractions = async () => {
//     const userMessage: Message = {
//       id: `user-${Date.now()}`,
//       sender: "user",
//       text: "I want to check for potential drug interactions",
//       timestamp: new Date(),
//     };

//     setMessages((prev) => [...prev, userMessage]);

//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         "Provide information about checking for drug interactions. Explain how to use drug interaction checkers and what information is needed.",
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in checkDrugInteractions:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't retrieve drug interaction information at this time. Please try again.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const refillPrescription = async () => {
//     const userMessage: Message = {
//       id: `user-${Date.now()}`,
//       sender: "user",
//       text: "I need to refill my prescription",
//       timestamp: new Date(),
//     };

//     setMessages((prev) => [...prev, userMessage]);

//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         "Provide information about refilling prescriptions. Explain the process, timing, and different methods available for prescription refills.",
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in refillPrescription:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't retrieve prescription refill information at this time. Please try again.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const showEmergencyContacts = async () => {
//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         "Provide emergency medical contact information, including general emergency numbers, mental health hotlines, poison control, and other critical emergency services.",
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text:
//           cleanedResponse ||
//           `Emergency Contacts:\n${emergencyContacts
//             .map((c) => `• ${c.name}: ${c.number}`)
//             .join("\n")}`,
//         timestamp: new Date(),
//         status: "success",
//         options: [
//           {
//             text: "First Aid Info",
//             action: () => showFirstAidInfo(),
//             icon: <AlertTriangle size={14} />,
//           },
//         ],
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in showEmergencyContacts:", error);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: `Emergency Contacts:\n${emergencyContacts
//           .map((c) => `• ${c.name}: ${c.number}`)
//           .join(
//             "\n"
//           )}\n\nPlease call 911 for emergencies if this information is insufficient.`,
//         timestamp: new Date(),
//         status: "success",
//         options: [
//           {
//             text: "First Aid Info",
//             action: () => showFirstAidInfo(),
//             icon: <AlertTriangle size={14} />,
//           },
//         ],
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     }
//   };

//   const selectDepartment = async (department: string) => {
//     const userMessage: Message = {
//       id: `user-${Date.now()}`,
//       sender: "user",
//       text: `I'd like to book an appointment in ${department}`,
//       timestamp: new Date(),
//     };

//     setMessages((prev) => [...prev, userMessage]);

//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         `Provide information about booking an appointment in ${department}. Include available doctors, typical wait times, and preparation advice.`,
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//         options: [
//           {
//             text: "Book Dr. Smith",
//             action: () => confirmAppointment("Dr. Smith"),
//             icon: <User size={14} />,
//           },
//           {
//             text: "Book Dr. Johnson",
//             action: () => confirmAppointment("Dr. Johnson"),
//             icon: <User size={14} />,
//           },
//           {
//             text: "Book Telehealth",
//             action: () => confirmAppointment("Telehealth"),
//             icon: <Video size={14} />,
//           },
//         ],
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in selectDepartment:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't process the appointment request. Please try again.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const selectTelehealth = async () => {
//     const userMessage: Message = {
//       id: `user-${Date.now()}`,
//       sender: "user",
//       text: "I'd like to book a telehealth appointment",
//       timestamp: new Date(),
//     };

//     setMessages((prev) => [...prev, userMessage]);

//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         "Provide information about booking a telehealth appointment. Explain how telehealth works, what conditions are suitable, and how to prepare for a virtual visit.",
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//         options: [
//           {
//             text: "Book Now",
//             action: () => confirmAppointment("Telehealth"),
//             icon: <Video size={14} />,
//           },
//           {
//             text: "Technical Requirements",
//             action: () => showTelehealthRequirements(),
//             icon: <Settings size={14} />,
//           },
//         ],
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in selectTelehealth:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't process the telehealth appointment request. Please try again.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const showTelehealthRequirements = async () => {
//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         "Provide information about the technical requirements for telehealth appointments, including devices, internet connection, software, and privacy considerations.",
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in showTelehealthRequirements:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't retrieve telehealth requirements at this time. Please try again.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const confirmAppointment = async (doctor: string) => {
//     const userMessage: Message = {
//       id: `user-${Date.now()}`,
//       sender: "user",
//       text: `Book with ${doctor}`,
//       timestamp: new Date(),
//     };

//     setMessages((prev) => [...prev, userMessage]);

//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         `Confirm an appointment booking with ${doctor}. Provide confirmation details, next steps, and preparation instructions.`,
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in confirmAppointment:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't confirm the appointment. Please try again.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const showContactInfo = async () => {
//     const botResponse: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: `📞 Wellify Medical Center Contact\n\nPhone: (555) 123-4567\nEmail: info@wellify.com\nAddress: 123 Healthcare Blvd\n\nHours: Mon-Fri 8am-8pm, Sat 9am-5pm`,
//       timestamp: new Date(),
//       status: "success",
//     };

//     setMessages((prev) => [...prev, botResponse]);
//   };

//   const showHospitalHours = async () => {
//     const botResponse: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: `🕒 Wellify Medical Center Hours\n\nEmergency Room: Open 24/7\nOutpatient Services:\n• Mon-Fri: 8am-8pm\n• Saturday: 9am-5pm\n• Sunday: 10am-4pm\n\nSpecialist Appointments:\n• Mon-Fri: 8am-6pm\n• Saturday: 9am-2pm\n\nLaboratory:\n• Mon-Fri: 7am-7pm\n• Saturday: 8am-2pm`,
//       timestamp: new Date(),
//       status: "success",
//       options: [
//         {
//           text: "Book Appointment",
//           action: () => handleAppointmentBooking(),
//           icon: <Calendar size={14} />,
//         },
//       ],
//     };

//     setMessages((prev) => [...prev, botResponse]);
//   };

//   const showFirstAidInfo = async () => {
//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         "Provide basic first aid guidance for common medical emergencies like cuts, burns, choking, and fainting. Include clear step-by-step instructions.",
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in showFirstAidInfo:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't fetch first aid information. Please describe the situation or call 911.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const handleSuggestionClick = (text: string) => {
//     setInputValue(text);
//   };

//   const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
//     const file = e.target.files?.[0];
//     if (!file) return;

//     if (file.size > 5 * 1024 * 1024) {
//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "File size exceeds 5MB. Please upload a smaller file.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) => [...prev, errorMessage]);
//       return;
//     }

//     const userMessage: Message = {
//       id: `user-${Date.now()}`,
//       sender: "user",
//       text: `📄 Uploaded medical file: ${file.name}\nSize: ${(
//         file.size / 1024
//       ).toFixed(1)} KB`,
//       timestamp: new Date(),
//     };

//     setMessages((prev) => [...prev, userMessage]);

//     const loadingMessage: Message = {
//       id: `bot-${Date.now()}`,
//       sender: "bot",
//       text: "",
//       timestamp: new Date(),
//       status: "sending",
//     };

//     setMessages((prev) => [...prev, loadingMessage]);

//     try {
//       const botResponseText = await generateOpenAIResponse(
//         `Analyze a medical document named ${file.name} and provide options for further assistance (e.g., explain terms, highlight values, set reminders).`,
//         messages
//       );
//       const cleanedResponse = cleanResponse(botResponseText);

//       const botResponse: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: cleanedResponse,
//         timestamp: new Date(),
//         status: "success",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
//       );
//     } catch (error: any) {
//       console.error("Error in handleFileUpload:", error);

//       const errorMessage: Message = {
//         id: `bot-${Date.now()}`,
//         sender: "bot",
//         text: "I apologize, but I couldn't process the document. Please try again or ask a medical question.",
//         timestamp: new Date(),
//         status: "error",
//       };

//       setMessages((prev) =>
//         prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
//       );
//     }
//   };

//   const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
//     if (e.key === "Enter" && !e.shiftKey) {
//       e.preventDefault();
//       handleSendMessage();
//     }
//   };

//   const clearChat = () => {
//     setMessages([]);
//     setIsOpen(false);
//     setTimeout(() => setIsOpen(true), 100);
//   };

//   // Pulse animation
//   const pulseAnimation = {
//     scale: [1, 1.2, 1],
//     transition: {
//       duration: 2,
//       repeat: Infinity,
//       ease: "easeInOut",
//     },
//   };

//   // Container slide animation
//   const containerVariants = {
//     hidden: { opacity: 0, y: 50 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: { duration: 0.4, ease: "easeOut" },
//     },
//     exit: { opacity: 0, y: 50, transition: { duration: 0.3 } },
//   };
//   const floatAnimation = {
//     y: [0, -10, 0],
//     transition: {
//       duration: 3,
//       repeat: Infinity,
//       ease: "easeInOut",
//     },
//   };

//   return (
//     <div className="fixed bottom-0 right-0 z-50">
//       {/* Floating Action Button with enhanced design */}
//       <motion.button
//         onClick={() => setIsOpen(!isOpen)}
//         className={`fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center ${
//           isOpen
//             ? "bg-gradient-to-br from-red-500 to-rose-600 transform rotate-90"
//             : "bg-gradient-to-br from-teal-500 to-emerald-600"
//         }`}
//         aria-label={isOpen ? "Close chatbot" : "Open chatbot"}
//         style={{
//           boxShadow: isOpen
//             ? "0 10px 25px -5px rgba(239, 68, 68, 0.4), 0 8px 10px -6px rgba(239, 68, 68, 0.4)"
//             : "0 20px 25px -5px rgba(16, 185, 129, 0.4), 0 10px 10px -5px rgba(16, 185, 129, 0.3)",
//         }}
//         animate={isOpen ? { scale: 1 } : pulseAnimation}
//       >
//         {isOpen ? (
//           <X className="h-7 w-7 text-white" />
//         ) : (
//           <div className="relative flex items-center justify-center">
//             <MessageCircle className="h-7 w-7 text-white" />
//             <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-green-400 border-2 border-white animate-ping"></span>
//           </div>
//         )}
//       </motion.button>

//       {isOpen && (
//         <motion.div
//           className="fixed bottom-24 right-6 w-96 max-h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
//           style={{
//             boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
//           }}
//           variants={containerVariants}
//           initial="hidden"
//           animate="visible"
//           exit="exit"
//         >
//           {/* Enhanced Header with medical theme */}
//           <div className="bg-gradient-to-r from-teal-600 to-emerald-700 text-white p-4 flex items-center justify-between relative overflow-hidden">
//             {/* Animated background elements */}
//             <div className="absolute inset-0 opacity-10">
//               <motion.div
//                 className="fixed bottom-24 right-6 w-96 max-h-[600px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
//                 style={{
//                   boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
//                 }}
//                 variants={containerVariants}
//                 initial="hidden"
//                 animate="visible"
//                 exit="exit"
//               >
//                 {/* Enhanced Header */}
//                 <div className="bg-gradient-to-r from-teal-600 to-emerald-700 text-white p-4 flex items-center justify-between relative overflow-hidden">
//                   <div className="absolute inset-0 opacity-10">
//                     <motion.div
//                       className="absolute top-2 left-2"
//                       variants={pulseVariants}
//                       animate="animate"
//                     >
//                       <Heart size={20} />
//                     </motion.div>
//                     <motion.div
//                       className="absolute bottom-2 right-2"
//                       variants={pulseVariants}
//                       animate="animate"
//                     >
//                       <Stethoscope size={20} />
//                     </motion.div>
//                     <motion.div
//                       className="absolute top-4 right-4"
//                       variants={pulseVariants}
//                       animate="animate"
//                     >
//                       <Pill size={16} />
//                     </motion.div>
//                   </div>
//                 </div>
//               </motion.div>
//             </div>

//             <div className="flex items-center gap-3 z-10">
//               <div className="relative bg-white/20 p-2 rounded-full">
//                 <div className="animate-ping absolute -inset-1 rounded-full bg-white opacity-30"></div>
//                 <Brain className="h-6 w-6 text-white" />
//               </div>
//               <div>
//                 <h3 className="font-semibold text-lg">MediNet+ AI Assistant</h3>
//                 <div className="flex items-center gap-1">
//                   <span className="text-xs text-teal-100">
//                     Your personal health companion
//                   </span>
//                   <span className="flex items-center">
//                     <span className="h-2 w-2 bg-green-400 rounded-full mr-1"></span>
//                     <span className="text-xs text-teal-100">Online</span>
//                   </span>
//                 </div>
//               </div>
//             </div>
//             <div className="flex items-center gap-2 z-10">
//               <Tooltip content="Emergency">
//                 <button
//                   onClick={showEmergencyContacts}
//                   className="p-2 rounded-full hover:bg-white/20 transition-colors text-white"
//                   aria-label="Show emergency contacts"
//                 >
//                   <Ambulance className="h-4 w-4" />
//                 </button>
//               </Tooltip>
//               <Tooltip content="Clear chat">
//                 <button
//                   onClick={clearChat}
//                   className="p-2 rounded-full hover:bg-white/20 transition-colors text-white"
//                   aria-label="Clear chat"
//                 >
//                   <RotateCcw className="h-4 w-4" />
//                 </button>
//               </Tooltip>
//               <Tooltip content="Minimize">
//                 <button
//                   onClick={() => setIsMinimized(!isMinimized)}
//                   className="p-2 rounded-full hover:bg-white/20 transition-colors text-white"
//                   aria-label="Minimize chat"
//                 >
//                   <X className="h-4 w-4" />
//                 </button>
//               </Tooltip>
//             </div>
//           </div>

//           {!isMinimized && (
//             <>
//               <Messages messages={messages} />

//               {isTyping && (
//                 <div className="px-4 py-2 text-xs text-gray-500 flex items-center bg-gray-50">
//                   <div className="flex space-x-1">
//                     <div
//                       className="h-2 w-2 bg-teal-500 rounded-full animate-bounce"
//                       style={{ animationDelay: "0ms" }}
//                     ></div>
//                     <div
//                       className="h-2 w-2 bg-teal-500 rounded-full animate-bounce"
//                       style={{ animationDelay: "150ms" }}
//                     ></div>
//                     <div
//                       className="h-2 w-2 bg-teal-500 rounded-full animate-bounce"
//                       style={{ animationDelay: "300ms" }}
//                     ></div>
//                   </div>
//                   <span className="ml-2">MediNet+ is thinking...</span>
//                 </div>
//               )}

//               {showQuickActions && (
//                 <div className="p-3 border-t bg-gray-50">
//                   <div className="flex gap-2 flex-wrap">
//                     {medicalQuickSuggestions.slice(0, 3).map((suggestion) => (
//                       <button
//                         key={suggestion}
//                         onClick={() => handleSuggestionClick(suggestion)}
//                         className="text-xs bg-white border border-teal-100 text-teal-700 hover:bg-teal-50 px-3 py-1.5 rounded-full transition-all duration-200 hover:shadow-sm"
//                         aria-label={`Select suggestion: ${suggestion}`}
//                       >
//                         {suggestion}
//                       </button>
//                     ))}
//                     <button
//                       onClick={() => setShowQuickActions(false)}
//                       className="text-xs bg-white border border-gray-200 text-gray-500 hover:bg-gray-100 px-2 py-1.5 rounded-full transition-colors"
//                       aria-label="Hide suggestions"
//                     >
//                       <X className="h-3 w-3" />
//                     </button>
//                   </div>
//                 </div>
//               )}

//               <div className="p-4 border-t bg-white">
//                 <div className="flex items-end gap-2 relative">
//                   <div className="flex items-center gap-1 absolute left-3 bottom-3 z-10">
//                     <Tooltip content="Upload medical file">
//                       <label className="cursor-pointer">
//                         <input
//                           type="file"
//                           accept=".pdf,.doc,.docx,.txt,.jpg,.png"
//                           className="hidden"
//                           onChange={handleFileUpload}
//                           aria-label="Upload medical file"
//                         />
//                         <div className="p-2 hover:bg-teal-100 rounded-full transition-colors text-teal-600">
//                           <ClipboardList className="h-4 w-4" />
//                         </div>
//                       </label>
//                     </Tooltip>

//                     {isSpeechSupported && (
//                       <Tooltip
//                         content={isRecording ? "Stop recording" : "Voice input"}
//                       >
//                         <button
//                           onClick={toggleRecording}
//                           className={`p-2 rounded-full transition-colors ${
//                             isRecording
//                               ? "bg-red-100 text-red-600 hover:bg-red-200"
//                               : "text-teal-600 hover:bg-teal-100"
//                           }`}
//                           aria-label={
//                             isRecording ? "Stop recording" : "Start voice input"
//                           }
//                         >
//                           {isRecording ? (
//                             <MicOff className="h-4 w-4" />
//                           ) : (
//                             <Mic className="h-4 w-4" />
//                           )}
//                         </button>
//                       </Tooltip>
//                     )}
//                   </div>

//                   <Textarea
//                     value={inputValue}
//                     onChange={handleInputChange}
//                     placeholder="Describe your symptoms or ask a medical question..."
//                     className="flex-1 pl-20 pr-12 py-3 border border-gray-300 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 outline-none resize-none transition-all"
//                     onKeyDown={handleKeyDown}
//                     aria-label="Chat input"
//                   />

//                   <button
//                     onClick={handleSendMessage}
//                     disabled={!inputValue.trim() || isLoading}
//                     className="absolute right-3 bottom-3 h-8 w-8 rounded-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed hover:from-teal-600 hover:to-emerald-700 transition-all shadow-sm hover:shadow-md"
//                     aria-label="Send message"
//                   >
//                     {isLoading ? (
//                       <Loader2 className="h-4 w-4 animate-spin" />
//                     ) : (
//                       <Send className="h-4 w-4" />
//                     )}
//                   </button>
//                 </div>

//                 <p className="text-xs text-gray-500 mt-2 text-center">
//                   <Shield className="h-3 w-3 inline mr-1 text-teal-500" />
//                   Your health data is secure and private
//                   <span className="mx-2">•</span>
//                   For emergencies, call local emergency services immediately
//                 </p>
//               </div>
//             </>
//           )}
//         </motion.div>
//       )}

//       {/* Custom CSS for animations */}
//       <style>{`
//         @keyframes slideInUp {
//           from {
//             transform: translateY(20px);
//             opacity: 0;
//           }
//           to {
//             transform: translateY(0);
//             opacity: 1;
//           }
//         }

//         .message-in {
//           animation: messageIn 0.3s ease-out;
//         }

//         @keyframes messageIn {
//           from {
//             opacity: 0;
//             transform: translateY(10px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .pulse-soft {
//           animation: pulseSoft 2s infinite;
//         }

//         @keyframes pulseSoft {
//           0% { transform: scale(1); }
//           50% { transform: scale(1.05); }
//           100% { transform: scale(1); }
//         }
//       `}</style>
//     </div>
//   );
// }
















import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import * as tf from "@tensorflow/tfjs";

import {
  Heart,
  Send,
  X,
  Upload,
  User,
  Loader2,
  Mic,
  MicOff,
  Sparkles,
  Settings,
  Copy,
  RotateCcw,
  Stethoscope,
  AlertTriangle,
  ClipboardList,
  MapPin,
  Phone,
  Clock,
  Video,
  Pill,
  Calendar,
  Ambulance,
  Plus,
  Bot,
  MessageCircle,
  Brain,
  Activity,
  Shield,
} from "lucide-react";

// Note: Hardcoding API keys is insecure. Move to a server-side API route (e.g., Next.js API route).
// const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions";
// const OPENROUTER_API_KEY =
//   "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";
const OPENROUTER_API_URL = "https://openrouter.ai/api/v1/chat/completions"; // Upgraded to /chat/completions for consistency
const OPENROUTER_API_KEY =
  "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";
const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent";
const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";


// Debug: Verify API key presence
if (typeof window !== "undefined") {
  console.log("DoctorAI: OPENROUTER key present?", Boolean(OPENROUTER_API_KEY));
}

// Define types
type Message = {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
  status?: "sending" | "success" | "error";
  options?: {
    text: string;
    action: () => void;
    icon?: React.ReactNode;
  }[];
};

type ButtonProps = {
  variant?: "default" | "medical" | "ghost" | "outline" | "pill";
  size?: "default" | "sm" | "icon";
  className?: string;
  onClick?: () => void;
  children?: React.ReactNode;
  disabled?: boolean;
  icon?: React.ReactNode;
  "aria-label"?: string;
};

type TooltipProps = {
  content: string;
  children: React.ReactNode;
};

type AvatarProps = {
  variant?: "user" | "medical";
  className?: string;
  children: React.ReactNode;
  status?: "online" | "offline";
};

// Upgraded: Added DISEASE_INFO intent
const MEDICAL_INTENTS = {
  SYMPTOM_ANALYSIS: "symptom_analysis",
  HOSPITAL_SEARCH: "hospital_search",
  APPOINTMENT_BOOKING: "appointment_booking",
  MEDICATION_INFO: "medication_info",
  EMERGENCY: "emergency",
  GENERAL_INFO: "general_info",
  UNRELATED: "unrelated",
  DISEASE_INFO: "disease_info", // New: For queries about specific diseases/conditions
};

// Medical symptom dictionary for better matching
const SYMPTOM_KEYWORDS = {
  fever: ["fever", "temperature", "hot", "warm", "feever", "feverish"],
  pain: ["pain", "hurt", "ache", "sore", "tender", "pane"],
  cough: ["cough", "coughing", "hack", "coff", "couph"],
  headache: ["headache", "migraine", "head pain", "headake", "hedache"],
  nausea: ["nausea", "sick", "queasy", "vomit", "throw up"],
  dizziness: ["dizzy", "lightheaded", "vertigo", "dizzyness", "diziness"],
  fatigue: ["fatigue", "tired", "weak", "exhausted"],
  breath: [
    "short of breath",
    "difficulty breathing",
    "dyspnea",
    "breathless",
    "brething",
  ],
  diarrhea: ["diarrhea", "loose motion", "runs", "diarrea", "diarea"],
  vomiting: ["vomiting", "puking", "throwing up", "vommiting", "vometing"],
  rash: ["rash", "red spots", "itching skin"],
  swelling: ["swelling", "puffy", "edema", "sweling", "swellling"],
  chest_pain: ["chest pain", "heart pain", "chest tightness"],
  abdominal_pain: ["stomach pain", "belly ache", "abdominal pain"],
  back_pain: ["back pain", "backache"],
  joint_pain: ["joint pain", "arthritis pain"],
  // Add more symptoms as needed
};

// Enhanced system prompt (Upgraded: Added emphasis on disease info and sourcing)
const SYSTEM_PROMPT = `
You are MediNet+ Medical AI, a helpful, knowledgeable, and friendly medical assistant. 
You provide accurate, safe, and clear medical information, help users find hospitals and clinics, 
assist with booking appointments, offer medication guidance, and share emergency contacts. 
For disease-related queries, provide overviews, symptoms, causes, treatments, and prevention based on reliable sources like Wikipedia or NIH.
Always cite sources where possible. Always remind users to consult a healthcare professional for urgent or serious issues, and never provide a diagnosis or treatment plan. 
If a question is outside your scope, politely suggest contacting a doctor or emergency services.

Important guidelines:
1. Be tolerant of spelling and grammar mistakes in user queries
2. Focus on medical intent rather than perfect grammar
3. For medication questions, always mention consulting a doctor before taking any medication
4. For symptom descriptions, suggest seeing a healthcare professional
5. For disease information, include symptoms, causes, treatments, and prevention
6. For emergencies, provide immediate contact information
`;

// Constants
const departments = [
  "General Medicine",
  "Cardiology",
  "Dermatology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "Gynecology",
  "Dentistry",
  "Ophthalmology",
  "Emergency",
];

const emergencyContacts = [
  { name: "Emergency", number: "108" },
  { name: "Poison Control", number: "1-800-222-1222" },
  { name: "Mental Health Hotline", number: "111" },
  { name: "Suicide Prevention", number: "100" },
];

const medicalQuickSuggestions = [
  "What are the symptoms of flu?",
  "Find nearby hospitals",
  "How to lower blood pressure?",
  "Book a doctor appointment",
  "Side effects of ibuprofen",
  "Emergency first aid for burns",
  "What is diabetes?", // New: Added disease-related suggestion
];

// Utility functions
function cleanResponse(text: string): string {
  return text.replace(/\n{3,}/g, "\n\n").trim();
}

function isMedicalQuery(query: string): boolean {
  const medicalKeywords = [
    "cancer",
    "disease",
    "symptom",
    "hospital",
    "clinic",
    "doctor",
    "medicine",
    "health",
    "emergency",
    "appointment",
    "prescription",
    "treatment",
    "diagnosis",
    "fever",
    "pain",
    "diabetes",
    "hypertension",
    "asthma",
    "arthritis",
    "migraine",
    "depression",
    "allergies",
    "flu",
    "cardiology",
    "dermatology",
    "neurology",
    "pediatrics",
    "orthopedics",
    "gynecology",
    "dentistry",
    "ophthalmology",
    "chest",
    "cough",
    "infection",
    "injury",
    "surgery",
    "blood",
    "heart",
    "lung",
    "skin",
    "bone",
    "muscle",
    "headache",
    "vaccine",
    "medication",
    "therapy",
    "mental health",
    "nutrition",
    "diet",
    "exercise",
    "checkup",
    "screening",
  ];

  const lowerQuery = query.toLowerCase();
  return (
    medicalKeywords.some((keyword) => lowerQuery.includes(keyword)) ||
    Boolean(lowerQuery.match(/(health|medical|emergency|treatment|diagnosis)/i))
  );
}

// Upgraded: Added more disease-specific typos
function correctMedicalTypos(text) {
  const commonTypos = {
    hedake: "headache",
    headake: "headache",
    hedache: "headache",
    fver: "fever",
    feever: "fever",
    pian: "pain",
    pane: "pain",
    cof: "cough",
    coff: "cough",
    couph: "cough",
    medcin: "medicine",
    medicin: "medicine",
    medecine: "medicine",
    hospitel: "hospital",
    hospitol: "hospital",
    hosptal: "hospital",
    doctr: "doctor",
    docter: "doctor",
    dctor: "doctor",
    apointmnt: "appointment",
    appoinment: "appointment",
    apointment: "appointment",
    emergancy: "emergency",
    emergeny: "emergency",
    emrgency: "emergency",
    brething: "breathing",
    breathng: "breathing",
    prescription: "prescription", // Already correct, but included
    alergy: "allergy",
    alergie: "allergy",
    alergies: "allergies",
    diarhea: "diarrhea",
    diarrea: "diarrhea",
    diarea: "diarrhea",
    vomting: "vomiting",
    vommiting: "vomiting",
    vometing: "vomiting",
    dizines: "dizziness",
    dizzyness: "dizziness",
    diziness: "dizziness",
    rash: "rash", // Correct
    sweling: "swelling",
    swellling: "swelling",
    opthalmology: "ophthalmology",
    opthomology: "ophthalmology",
    occurence: "occurrence",
    pruitus: "pruritus",
    saggital: "sagittal",
    resistence: "resistance",
    absces: "abscess",
    adolecence: "adolescence",
    alimentaton: "alimentation",
    alopecea: "alopecia",
    alzheimers: "alzheimer",
    annalyze: "analyze",
    aneurism: "aneurysm",
    anorxia: "anorexia",
    arhythmia: "arrhythmia",
    ascitis: "ascites",
    diabetis: "diabetes",
    diabeties: "diabetes",
    hypertention: "hypertension",
    hipertension: "hypertension",
    astma: "asthma",
    ashtma: "asthma",
    arthritus: "arthritis",
    migrane: "migraine",
    depresion: "depression",
    flue: "flu",
    pnuemonia: "pneumonia",
    neumonia: "pneumonia",
    apendicitis: "appendicitis",
    appendecitis: "appendicitis",
    deases: "diseases", // New: For user typo in query
    desease: "disease",
    diabets: "diabetes",
    cancr: "cancer",
    alzheymer: "alzheimer",
    parkinsn: "parkinson",
    // Add more as needed
  };

  let correctedText = text.toLowerCase();
  Object.keys(commonTypos).forEach((typo) => {
    const regex = new RegExp(`\\b${typo}\\b`, "gi");
    correctedText = correctedText.replace(regex, commonTypos[typo]);
  });

  return correctedText;
}

// Enhanced medical query detection with TensorFlow
async function isMedicalQueryWithTF(text) {
  // First use keyword-based detection as fallback
  const isMedicalByKeywords = isMedicalQuery(text);

  try {
    // Load Universal Sentence Encoder model
    await tf.ready();
    const model = await use.load();

    // Define medical and non-medical reference sentences (expanded)
    const medicalReferences = [
      "I have a headache and fever",
      "Where is the nearest hospital",
      "How to book a doctor appointment",
      "Side effects of ibuprofen",
      "What are symptoms of flu",
      "Emergency contact number",
      "I need medical help",
      "Pain in my chest",
      "How to treat a burn",
      "Best medicine for cold",
      "Symptoms of diabetes",
      "Treatment for asthma",
      "High blood pressure advice",
      "Mental health support",
      "Allergy medication",
      "Vaccine information",
      "Nutrition advice",
      "Exercise for health",
      "What is cancer", // New: Added disease reference
    ];

    const nonMedicalReferences = [
      "What is the weather today",
      "How to cook pasta",
      "Best movies to watch",
      "Sports news update",
      "How to learn programming",
      "Where to buy clothes",
      "What time is it",
      "Tell me a joke",
      "How to fix a car",
      "Best restaurants nearby",
      "Stock market updates",
      "Travel destinations",
      "Book recommendations",
      "Music playlists",
      "Gaming tips",
    ];

    // Embed the input text and reference sentences
    const embeddings = await model.embed([
      text,
      ...medicalReferences,
      ...nonMedicalReferences,
    ]);
    const inputEmbedding = embeddings.slice([0, 0], [1, -1]);
    const referenceEmbeddings = embeddings.slice(
      [1, 0],
      [medicalReferences.length + nonMedicalReferences.length, -1]
    );

    // Calculate similarity
    const similarity = tf
      .matMul(inputEmbedding, referenceEmbeddings, false, true)
      .dataSync();

    // Check if more similar to medical references
    let medicalSimilarity = 0;
    let nonMedicalSimilarity = 0;

    for (let i = 0; i < medicalReferences.length; i++) {
      medicalSimilarity += similarity[i];
    }

    for (let i = medicalReferences.length; i < similarity.length; i++) {
      nonMedicalSimilarity += similarity[i];
    }

    medicalSimilarity /= medicalReferences.length;
    nonMedicalSimilarity /= nonMedicalReferences.length;

    return medicalSimilarity > nonMedicalSimilarity || isMedicalByKeywords;
  } catch (error) {
    console.error("TensorFlow model error:", error);
    // Fallback to keyword-based detection
    return isMedicalByKeywords;
  }
}

// Upgraded: Added function to fetch disease info from Wikipedia API
async function getDiseaseInfo(disease) {
  try {
    const response = await fetch(
      `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=extracts&exintro&explaintext&redirects=1&titles=${encodeURIComponent(disease)}&origin=*`
    );
    if (!response.ok) {
      throw new Error("Wikipedia API error");
    }
    const data = await response.json();
    const page = Object.values(data.query.pages)[0];
    return page.extract ? `Overview from Wikipedia: ${page.extract}\n\n` : "";
  } catch (error) {
    console.error("Wikipedia API fetch error:", error);
    return "";
  }
}

// Add this function to fetch medication info from FDA API
async function getMedicationInfo(drug) {
  try {
    const response = await fetch(
      `https://api.fda.gov/drug/label.json?search=openfda.brand_name.exact:"${encodeURIComponent(
        drug
      )}"&limit=1`
    );
    if (!response.ok) {
      throw new Error("FDA API error");
    }
    const data = await response.json();
    if (data.results && data.results[0]) {
      const info = data.results[0];
      return `Accurate information from FDA API:\nDescription: ${
        info.description || "N/A"
      }\nIndications: ${info.indications_and_usage || "N/A"}\nWarnings: ${
        info.warnings || "N/A"
      }\nDosage: ${info.dosage_and_administration || "N/A"}\n\n`;
    }
    return "";
  } catch (error) {
    console.error("FDA API fetch error:", error);
    return "";
  }
}

// Enhanced response generation with medical context (Upgraded: Added handling for DISEASE_INFO with API data)
const generateOpenAIResponse = async (
  userMessage: string,
  contextMessages: Message[] = [],
  intent: string = ""
): Promise<string> => {
  const maxRetries = 3;
  let attempts = 0;

  // Pre-process the user message to correct typos
  const processedMessage = correctMedicalTypos(userMessage);

  // If medication intent, attempt to extract drug name and fetch API data
  let apiData = "";
  if (intent === MEDICAL_INTENTS.MEDICATION_INFO) {
    // Simple extraction: look for patterns like "side effects of X", "info on X", etc.
    const drugMatch = processedMessage.match(
      /(?:side effects of|info on|about|medication|drug|medicine) ([\w\s]+)/i
    );
    const drug = drugMatch ? drugMatch[1].trim() : "";
    if (drug) {
      apiData = await getMedicationInfo(drug);
    }
  } else if (intent === MEDICAL_INTENTS.DISEASE_INFO) { // New: Fetch disease info
    const diseaseMatch = processedMessage.match(
      /(?:what is|info on|about|disease|condition|illness) ([\w\s]+)/i
    );
    const disease = diseaseMatch ? diseaseMatch[1].trim() : "";
    if (disease) {
      apiData = await getDiseaseInfo(disease);
    }
  }

  while (attempts < maxRetries) {
    try {
      // Add intent context to the prompt if available
      let intentContext = "";
      if (intent) {
        intentContext = `The user's query appears to be about ${intent}. `;
      }

      const response = await fetch(OPENROUTER_API_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer":
            typeof window !== "undefined" ? window.location.origin : "",
          "X-Title": "DoctorAIAssistant",
        },
        body: JSON.stringify({
          // model: "deepseek/deepseek-chat-v3-0324:free",
          model: "openai/gpt-5-chat",
          messages: [
            {
              role: "system",
              content:
                SYSTEM_PROMPT +
                intentContext +
                apiData +
                "Important: Be tolerant of spelling mistakes and focus on medical intent.",
            },
            ...contextMessages.slice(-6).map((msg) => ({
              role: msg.sender === "user" ? "user" : "assistant",
              content: msg.text,
            })),
            { role: "user", content: processedMessage },
          ],
          max_tokens: 500,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        if (response.status === 429) {
          const retryAfter = response.headers.get("retry-after");
          const retryAfterMs = retryAfter
            ? parseInt(retryAfter, 10) * 1000
            : 15000;
          throw new Error("Rate limit exceeded");
        }
        throw new Error(`API error: ${response.status}`);
      }

      const data = await response.json();
      return (
        data.choices[0]?.message?.content ||
        "I couldn't process that request. Please try again or consult a healthcare professional for urgent matters."
      );
    } catch (error) {
      attempts++;
      if (attempts === maxRetries) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * attempts));
    }
  }
  return "I couldn't process that request. Please try again or consult a healthcare professional for urgent matters.";
};

// Upgraded: Added disease keyword checks and updated TF QnA references
async function classifyMedicalIntent(text) {
  const lowerText = correctMedicalTypos(text).toLowerCase(); // Upgraded: Apply typo correction first

  // Check for emergency keywords first (expanded)
  const emergencyKeywords = [
    "emergency",
    "urgent",
    "help now",
    "911",
    "108",
    "ambulance",
    "dying",
    "can't breathe",
    "heart attack",
    "stroke",
    "bleeding",
    "unconscious",
  ];
  if (emergencyKeywords.some((keyword) => lowerText.includes(keyword))) {
    return MEDICAL_INTENTS.EMERGENCY;
  }

  // New: Check for disease-related queries
  const diseaseKeywords = [
    "disease",
    "condition",
    "illness",
    "disorder",
    "syndrome",
    "cancer",
    "diabetes",
    "hypertension",
    "asthma",
    "covid",
    "aids",
    "alzheimer",
    "parkinson",
    "arthritis",
    "depression",
    "anxiety",
    "bipolar",
    "schizophrenia",
    "flu",
    "pneumonia",
    "tuberculosis",
    "hepatitis",
    "hiv",
    // Expanded with more common diseases
    "malaria",
    "dengue",
    "typhoid",
    "cholera",
    "ebola",
    "zika",
    "measles",
    "mumps",
    "rubella",
    "polio",
    "cirrhosis",
    "epilepsy",
    "stroke",
    "heart disease",
    "kidney disease",
    "liver disease",
    "lung disease",
    "thyroid",
    "anemia",
    "leukemia",
    "multiple sclerosis",
    "lupus",
    "psoriasis",
    "osteoporosis",
    "fibromyalgia",
    "autism",
    "adhd",
    "dementia",
    "als",
  ];
  if (diseaseKeywords.some((keyword) => lowerText.includes(keyword))) {
    return MEDICAL_INTENTS.DISEASE_INFO;
  }

  // Check for symptom-related queries (using SYMPTOM_KEYWORDS)
  const symptomKeywords = Object.values(SYMPTOM_KEYWORDS).flat();
  if (symptomKeywords.some((keyword) => lowerText.includes(keyword))) {
    return MEDICAL_INTENTS.SYMPTOM_ANALYSIS;
  }

  // Check for hospital-related queries
  const hospitalKeywords = [
    "hospital",
    "clinic",
    "ER",
    "emergency room",
    "health center",
    "medical center",
    "hosptal",
  ];
  if (hospitalKeywords.some((keyword) => lowerText.includes(keyword))) {
    return MEDICAL_INTENTS.HOSPITAL_SEARCH;
  }

  // Check for appointment-related queries
  const appointmentKeywords = [
    "appointment",
    "book doctor",
    "see doctor",
    "schedule",
    "visit doctor",
    "apointment",
  ];
  if (appointmentKeywords.some((keyword) => lowerText.includes(keyword))) {
    return MEDICAL_INTENTS.APPOINTMENT_BOOKING;
  }

  // Check for medication-related queries
  const medicationKeywords = [
    "medicine",
    "medication",
    "pill",
    "drug",
    "prescription",
    "side effect",
    "dosage",
    "medecine",
  ];
  if (medicationKeywords.some((keyword) => lowerText.includes(keyword))) {
    return MEDICAL_INTENTS.MEDICATION_INFO;
  }

  // Use TensorFlow for more sophisticated intent classification (Upgraded: Added disease reference)
  try {
    await tf.ready();
    const model = await use.loadQnA();

    // Define questions for each intent (expanded)
    const questions = [
      "What are symptoms?",
      "Where is hospital?",
      "How to book appointment?",
      "What is this medicine?",
      "General health information?",
      "Not medical related?",
      "Emergency help?",
      "Treatment for disease?",
      "What is this disease or condition?", // New: For DISEASE_INFO
    ];

    const responses = [
      "Symptoms description",
      "Hospital location",
      "Doctor appointment",
      "Medication information",
      "Health facts",
      "Other topics",
      "Urgent care",
      "Disease treatment",
      "Disease overview", // New: For DISEASE_INFO
    ];

    const input = {
      queries: [text],
      responses: responses,
    };

    const embeddings = await model.embed(input);
    const scores = await embeddings["outputs"].array();

    // Find the highest scoring intent
    const maxScoreIndex = scores[0].indexOf(Math.max(...scores[0]));

    switch (maxScoreIndex) {
      case 0:
        return MEDICAL_INTENTS.SYMPTOM_ANALYSIS;
      case 1:
        return MEDICAL_INTENTS.HOSPITAL_SEARCH;
      case 2:
        return MEDICAL_INTENTS.APPOINTMENT_BOOKING;
      case 3:
        return MEDICAL_INTENTS.MEDICATION_INFO;
      case 4:
        return MEDICAL_INTENTS.GENERAL_INFO;
      case 5:
        return MEDICAL_INTENTS.UNRELATED;
      case 6:
        return MEDICAL_INTENTS.EMERGENCY;
      case 7:
        return MEDICAL_INTENTS.GENERAL_INFO; // Fallback for treatment
      case 8:
        return MEDICAL_INTENTS.DISEASE_INFO; // New
      default:
        return MEDICAL_INTENTS.GENERAL_INFO;
    }
  } catch (error) {
    console.error("Intent classification error:", error);
    return MEDICAL_INTENTS.GENERAL_INFO; // Default to general medical info
  }
}

const getUserLocation = () => {
  return new Promise<string>((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve(`${position.coords.latitude},${position.coords.longitude}`),
      () => reject("Location permission denied")
    );
  });
};

// Button animation
const buttonVariants = {
  open: { scale: 1, transition: { duration: 0.3 } },
  closed: {
    scale: [1, 1.1, 1],
    transition: { duration: 1, repeat: Infinity, ease: "easeInOut" },
  },
};

// Container animation
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  exit: { opacity: 0, y: 50, transition: { duration: 0.3, ease: "easeIn" } },
};

// Pulse animation for icons
const pulseVariants = {
  animate: {
    scale: [1, 1.2, 1],
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
  },
};

// UI Components
const Button: React.FC<ButtonProps> = ({
  variant = "default",
  size = "default",
  className = "",
  onClick,
  children,
  disabled = false,
  icon,
  "aria-label": ariaLabel,
}) => {
  const baseClasses =
    "flex items-center justify-center rounded font-medium transition-all";
  const sizeClasses = {
    default: "px-4 py-2 text-sm",
    sm: "px-3 py-1.5 text-xs",
    icon: "p-2",
  };
  const variantClasses = {
    default: "bg-gray-100 hover:bg-gray-200 text-gray-800",
    medical:
      "bg-gradient-to-r from-teal-500 to-emerald-600 hover:from-teal-600 hover:to-emerald-700 text-white shadow-md hover:shadow-lg",
    ghost: "bg-transparent hover:bg-gray-100 text-gray-600",
    outline: "bg-white border border-gray-300 hover:bg-gray-50 text-gray-700",
    pill: "bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-full",
  };

  return (
    <button
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

const Tooltip: React.FC<TooltipProps> = ({ content, children }) => {
  return (
    <div className="relative group">
      {children}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-50">
        {content}
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-b-0 border-t-4 border-gray-800 border-l-transparent border-r-transparent"></div>
      </div>
    </div>
  );
};

const Textarea = ({
  value,
  onChange,
  placeholder,
  className = "",
  onKeyDown,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  placeholder: string;
  className?: string;
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = "auto";
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [value]);

  return (
    <textarea
      ref={textareaRef}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`w-full border rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 outline-none transition-all resize-none ${className}`}
      onKeyDown={onKeyDown}
      rows={1}
      aria-label="Chat input"
    />
  );
};

const Avatar: React.FC<AvatarProps> = ({
  variant = "user",
  className = "",
  children,
  status,
}) => {
  const variantClasses = {
    user: "bg-gray-200 text-gray-700",
    medical: "bg-teal-100 text-teal-700",
  };

  const statusClasses = {
    online: "bg-green-500",
    offline: "bg-gray-400",
  };

  return (
    <div
      className={`relative flex items-center justify-center rounded-full h-8 w-8 ${variantClasses[variant]} ${className}`}
      aria-label={variant === "user" ? "User avatar" : "Bot avatar"}
    >
      {children}
      {status && (
        <span
          className={`absolute bottom-0 right-0 block h-2 w-2 rounded-full ring-2 ring-white ${statusClasses[status]}`}
        />
      )}
    </div>
  );
};

const Messages = React.memo(({ messages }: { messages: Message[] }) => {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const formatMessage = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\*(.*?)\*/g, "<em>$1</em>")
      .replace(/\n/g, "<br/>");
  };

  const copyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-gray-50 to-white min-h-[300px] max-h-[350px]">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex items-start gap-3 message-in ${
            msg.sender === "user" ? "flex-row-reverse" : ""
          }`}
        >
          <div
            className={`flex-shrink-0 mt-1 ${
              msg.sender === "user" ? "order-2" : ""
            }`}
          >
            {msg.sender === "bot" ? (
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-teal-500 to-emerald-600 flex items-center justify-center text-white">
                <Bot size={16} />
              </div>
            ) : (
              <div className="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white">
                <User size={16} />
              </div>
            )}
          </div>
          <div
            className={`group max-w-[80%] rounded-2xl px-4 py-3 shadow-sm transition-all duration-200 hover:shadow-md ${
              msg.sender === "user"
                ? "bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-br-md"
                : "bg-white border border-teal-100 text-gray-800 rounded-bl-md"
            } ${msg.status === "sending" ? "opacity-70" : ""} ${
              msg.status === "error" ? "border-red-300 bg-red-50" : ""
            }`}
          >
            {msg.status === "sending" ? (
              <div className="flex items-center gap-2 text-gray-600">
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Analyzing your query...</span>
              </div>
            ) : (
              <>
                <div
                  className="text-sm leading-relaxed"
                  dangerouslySetInnerHTML={{ __html: formatMessage(msg.text) }}
                />
                {msg.options && msg.options.length > 0 && (
                  <div className="mt-3 pt-2 border-t border-gray-200">
                    <div className="flex flex-wrap gap-2 mt-2">
                      {msg.options.map((option, i) => (
                        <button
                          key={i}
                          onClick={option.action}
                          className="text-xs bg-gray-100 hover:bg-teal-100 text-teal-700 border border-teal-100 px-2 py-1 rounded-full flex items-center transition-colors"
                          aria-label={option.text}
                        >
                          {option.icon && (
                            <span className="mr-1">{option.icon}</span>
                          )}
                          {option.text}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs opacity-60">
                    {msg.timestamp.toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                  {msg.sender === "bot" && (
                    <button
                      onClick={() => copyMessage(msg.text)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-100 rounded"
                      aria-label="Copy message"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      ))}
      <div ref={messagesEndRef} />
    </div>
  );
});

export default function MedicalAIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isSpeechSupported, setIsSpeechSupported] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;
      setIsSpeechSupported(!!SpeechRecognition);

      if (SpeechRecognition) {
        initSpeechRecognition();
      }
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: "welcome",
          sender: "bot",
          text: "👋 Welcome to MediNet+ - Your Advanced Medical AI Assistant!\n\nI can help you with:\n• Symptom checking and analysis\n• Finding nearby hospitals and clinics\n• Booking doctor appointments\n• Medical information and advice\n• Prescription and medication help\n• Emergency contacts and guidance\n• Mental health resources\n• Health insurance questions\n• Disease overviews and info\n\nHow can I assist with your health today?",
          timestamp: new Date(),
          status: "success",
          options: [
            {
              text: "Find Hospitals",
              action: () => handleHospitalSearch(),
              icon: <MapPin size={14} />,
            },
            {
              text: "Book Appointment",
              action: () => handleAppointmentBooking(),
              icon: <Calendar size={14} />,
            },
            {
              text: "Emergency Help",
              action: () => showEmergencyContacts(),
              icon: <Ambulance size={14} />,
            },
            {
              text: "Disease Info",
              action: () => setInputValue("What is diabetes?"), // New: Quick start for disease query
              icon: <Brain size={14} />,
            },
          ],
        },
      ]);
    }
  }, [isOpen]);

  const initSpeechRecognition = useCallback(() => {
    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;
    recognitionRef.current = new SpeechRecognition();
    recognitionRef.current.continuous = false;
    recognitionRef.current.interimResults = false;
    recognitionRef.current.lang = "en-US";

    recognitionRef.current.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputValue(transcript);
      setIsRecording(false);
    };

    recognitionRef.current.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsRecording(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "Sorry, I couldn't understand your voice input. Please try typing your question or check your microphone.",
          timestamp: new Date(),
          status: "error",
        },
      ]);
    };

    recognitionRef.current.onend = () => {
      setIsRecording(false);
    };
  }, []);

  const toggleRecording = () => {
    if (!isSpeechSupported || !recognitionRef.current) return;

    if (isRecording) {
      recognitionRef.current.stop();
    } else {
      try {
        recognitionRef.current.start();
        setIsRecording(true);
      } catch (err) {
        console.error("Speech recognition start failed:", err);
        setMessages((prev) => [
          ...prev,
          {
            id: `bot-${Date.now()}`,
            sender: "bot",
            text: "Failed to start voice input. Please check your microphone permissions.",
            timestamp: new Date(),
            status: "error",
          },
        ]);
      }
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputValue(e.target.value);

    setIsTyping(true);

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      // Classify the medical intent
      const intent = await classifyMedicalIntent(inputValue);

      // Check if it's a medical query with enhanced detection
      const isMedical = await isMedicalQueryWithTF(inputValue);

      if (!isMedical && intent === MEDICAL_INTENTS.UNRELATED) {
        const botResponse: Message = {
          id: `bot-${Date.now()}`,
          sender: "bot",
          text: "I'm designed to assist with medical and health-related questions about doctors, hospitals, clinics, medicines, symptoms, diseases, or emergencies. Please ask a health-related question, or if you need general assistance, I recommend trying a different service.",
          timestamp: new Date(),
          status: "success",
        };
        setMessages((prev) =>
          prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
        );
        return;
      }

      // Generate response with intent context
      const botResponseText = await generateOpenAIResponse(
        inputValue,
        messages,
        intent
      );
      const cleanedResponse = cleanResponse(botResponseText);

      // Customize options based on intent (Upgraded: Added DISEASE_INFO case)
      let options = [];

      switch (intent) {
        case MEDICAL_INTENTS.SYMPTOM_ANALYSIS:
          options = [
            {
              text: "Find Specialists",
              action: () => handleHospitalSearch(),
              icon: <MapPin size={14} />,
            },
            {
              text: "Book Appointment",
              action: () => handleAppointmentBooking(),
              icon: <Calendar size={14} />,
            },
            {
              text: "Emergency Help",
              action: () => showEmergencyContacts(),
              icon: <Ambulance size={14} />,
            },
          ];
          break;

        case MEDICAL_INTENTS.HOSPITAL_SEARCH:
          options = [
            {
              text: "Contact Info",
              action: () => showContactInfo(),
              icon: <Phone size={14} />,
            },
            {
              text: "View Hours",
              action: () => showHospitalHours(),
              icon: <Clock size={14} />,
            },
            {
              text: "Book Appointment",
              action: () => handleAppointmentBooking(),
              icon: <Calendar size={14} />,
            },
          ];
          break;

        case MEDICAL_INTENTS.APPOINTMENT_BOOKING:
          options = [
            ...departments.slice(0, 3).map((department) => ({
              text: department,
              action: () => selectDepartment(department),
              icon: <Stethoscope size={14} />,
            })),
            {
              text: "Telehealth",
              action: () => selectTelehealth(),
              icon: <Video size={14} />,
            },
          ];
          break;

        case MEDICAL_INTENTS.MEDICATION_INFO:
          options = [
            {
              text: "Drug Interactions",
              action: () => checkDrugInteractions(),
              icon: <Pill size={14} />,
            },
            {
              text: "Refill Prescription",
              action: () => refillPrescription(),
              icon: <ClipboardList size={14} />,
            },
          ];
          break;

        case MEDICAL_INTENTS.EMERGENCY:
          options = [
            {
              text: "Call Emergency",
              action: () => window.open("tel:108"),
              icon: <Phone size={14} />,
            },
            {
              text: "First Aid Info",
              action: () => showFirstAidInfo(),
              icon: <AlertTriangle size={14} />,
            },
          ];
          break;

        case MEDICAL_INTENTS.DISEASE_INFO: // New: Options for disease follow-ups
          // Extract disease name for follow-up actions
          const diseaseMatch = inputValue.match(
            /(?:what is|info on|about|disease|condition|illness) ([\w\s]+)/i
          );
          const disease = diseaseMatch ? diseaseMatch[1].trim() : "the condition";
          options = [
            {
              text: "Symptoms",
              action: () => {
                const followUp = `What are the symptoms of ${disease}?`;
                setInputValue(followUp);
                handleSendMessage(followUp); // Trigger as new user message
              },
              icon: <Activity size={14} />,
            },
            {
              text: "Treatment",
              action: () => {
                const followUp = `What are treatments for ${disease}?`;
                setInputValue(followUp);
                handleSendMessage(followUp);
              },
              icon: <Pill size={14} />,
            },
            {
              text: "Prevention",
              action: () => {
                const followUp = `How to prevent ${disease}?`;
                setInputValue(followUp);
                handleSendMessage(followUp);
              },
              icon: <Shield size={14} />,
            },
            {
              text: "Book Specialist",
              action: () => handleAppointmentBooking(),
              icon: <Calendar size={14} />,
            },
          ];
          break;

        default:
          options = [
            {
              text: "Find Hospitals",
              action: () => handleHospitalSearch(),
              icon: <MapPin size={14} />,
            },
            {
              text: "Book Appointment",
              action: () => handleAppointmentBooking(),
              icon: <Calendar size={14} />,
            },
            {
              text: "Medication Info",
              action: () => handleMedicationInfo(),
              icon: <Pill size={14} />,
            },
          ];
      }

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
        options: options,
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in handleSendMessage:", error);

      let errorText =
        "I apologize, but I couldn't process your request. Please try again or ask another medical question.";

      if (error.message.includes("Rate limit exceeded")) {
        errorText =
          "I'm getting too many requests. Please try again in a moment.";
      } else if (error.message.includes("Authentication failed")) {
        errorText =
          "There's an authentication issue. Please contact support if this continues.";
      } else if (error.message.includes("API request failed")) {
        errorText =
          "There was an issue connecting to the medical database. Please check your internet connection and try again.";
      } else if (error.message.includes("No valid response")) {
        errorText =
          "The medical AI service returned an unexpected response. Please try rephrasing your question.";
      }

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: errorText,
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleHospitalSearch = async () => {
    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      let location = "your area";

      try {
        location = await getUserLocation();
      } catch (err) {
        console.warn("Location not available, using default:", err);
      }

      const prompt = `Provide a list of highly-rated hospitals or clinics near ${location} with contact information, specialties, and distance if possible.`;
      const botResponseText = await generateOpenAIResponse(prompt, messages);
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
        options: [
          {
            text: "Contact Info",
            action: () => showContactInfo(),
            icon: <Phone size={14} />,
          },
          {
            text: "View Hours",
            action: () => showHospitalHours(),
            icon: <Clock size={14} />,
          },
        ],
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in handleHospitalSearch:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't find hospitals at this time. Please try again or contact your local emergency services.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const handleAppointmentBooking = async () => {
    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        `Provide information about booking a medical appointment. Include available departments: ${departments.join(
          ", "
        )}. Also include information about telehealth options.`,
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
        options: [
          ...departments.slice(0, 3).map((department) => ({
            text: department,
            action: () => selectDepartment(department),
            icon: <Stethoscope size={14} />,
          })),
          {
            text: "Telehealth",
            action: () => selectTelehealth(),
            icon: <Video size={14} />,
          },
        ],
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in handleAppointmentBooking:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't process the appointment booking request. Please try again.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const handleMedicationInfo = async () => {
    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        "Provide information about common medications, their uses, side effects, and precautions. Include information about prescription refills and medication interactions.",
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
        options: [
          {
            text: "Drug Interactions",
            action: () => checkDrugInteractions(),
            icon: <Pill size={14} />,
          },
          {
            text: "Refill Prescription",
            action: () => refillPrescription(),
            icon: <ClipboardList size={14} />,
          },
        ],
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in handleMedicationInfo:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't retrieve medication information at this time. Please try again.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const checkDrugInteractions = async () => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: "I want to check for potential drug interactions",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        "Provide information about checking for drug interactions. Explain how to use drug interaction checkers and what information is needed.",
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in checkDrugInteractions:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't retrieve drug interaction information at this time. Please try again.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const refillPrescription = async () => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: "I need to refill my prescription",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        "Provide information about refilling prescriptions. Explain the process, timing, and different methods available for prescription refills.",
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in refillPrescription:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't retrieve prescription refill information at this time. Please try again.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const showEmergencyContacts = async () => {
    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        "Provide emergency medical contact information, including general emergency numbers, mental health hotlines, poison control, and other critical emergency services.",
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text:
          cleanedResponse ||
          `Emergency Contacts:\n${emergencyContacts
            .map((c) => `• ${c.name}: ${c.number}`)
            .join("\n")}`,
        timestamp: new Date(),
        status: "success",
        options: [
          {
            text: "First Aid Info",
            action: () => showFirstAidInfo(),
            icon: <AlertTriangle size={14} />,
          },
        ],
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in showEmergencyContacts:", error);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: `Emergency Contacts:\n${emergencyContacts
          .map((c) => `• ${c.name}: ${c.number}`)
          .join(
            "\n"
          )}\n\nPlease call 911 for emergencies if this information is insufficient.`,
        timestamp: new Date(),
        status: "success",
        options: [
          {
            text: "First Aid Info",
            action: () => showFirstAidInfo(),
            icon: <AlertTriangle size={14} />,
          },
        ],
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    }
  };

  const selectDepartment = async (department: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: `I'd like to book an appointment in ${department}`,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        `Provide information about booking an appointment in ${department}. Include available doctors, typical wait times, and preparation advice.`,
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
        options: [
          {
            text: "Book Dr. Smith",
            action: () => confirmAppointment("Dr. Smith"),
            icon: <User size={14} />,
          },
          {
            text: "Book Dr. Johnson",
            action: () => confirmAppointment("Dr. Johnson"),
            icon: <User size={14} />,
          },
          {
            text: "Book Telehealth",
            action: () => confirmAppointment("Telehealth"),
            icon: <Video size={14} />,
          },
        ],
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in selectDepartment:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't process the appointment request. Please try again.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const selectTelehealth = async () => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: "I'd like to book a telehealth appointment",
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        "Provide information about booking a telehealth appointment. Explain how telehealth works, what conditions are suitable, and how to prepare for a virtual visit.",
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
        options: [
          {
            text: "Book Now",
            action: () => confirmAppointment("Telehealth"),
            icon: <Video size={14} />,
          },
          {
            text: "Technical Requirements",
            action: () => showTelehealthRequirements(),
            icon: <Settings size={14} />,
          },
        ],
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in selectTelehealth:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't process the telehealth appointment request. Please try again.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const showTelehealthRequirements = async () => {
    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        "Provide information about the technical requirements for telehealth appointments, including devices, internet connection, software, and privacy considerations.",
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in showTelehealthRequirements:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't retrieve telehealth requirements at this time. Please try again.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const confirmAppointment = async (doctor: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: `Book with ${doctor}`,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        `Confirm an appointment booking with ${doctor}. Provide confirmation details, next steps, and preparation instructions.`,
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in confirmAppointment:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't confirm the appointment. Please try again.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const showContactInfo = async () => {
    const botResponse: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: `📞 Wellify Medical Center Contact\n\nPhone: (555) 123-4567\nEmail: info@wellify.com\nAddress: 123 Healthcare Blvd\n\nHours: Mon-Fri 8am-8pm, Sat 9am-5pm`,
      timestamp: new Date(),
      status: "success",
    };

    setMessages((prev) => [...prev, botResponse]);
  };

  const showHospitalHours = async () => {
    const botResponse: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: `🕒 Wellify Medical Center Hours\n\nEmergency Room: Open 24/7\nOutpatient Services:\n• Mon-Fri: 8am-8pm\n• Saturday: 9am-5pm\n• Sunday: 10am-4pm\n\nSpecialist Appointments:\n• Mon-Fri: 8am-6pm\n• Saturday: 9am-2pm\n\nLaboratory:\n• Mon-Fri: 7am-7pm\n• Saturday: 8am-2pm`,
      timestamp: new Date(),
      status: "success",
      options: [
        {
          text: "Book Appointment",
          action: () => handleAppointmentBooking(),
          icon: <Calendar size={14} />,
        },
      ],
    };

    setMessages((prev) => [...prev, botResponse]);
  };

  const showFirstAidInfo = async () => {
    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        "Provide basic first aid guidance for common medical emergencies like cuts, burns, choking, and fainting. Include clear step-by-step instructions.",
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in showFirstAidInfo:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't fetch first aid information. Please describe the situation or call 911.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const handleSuggestionClick = (text: string) => {
    setInputValue(text);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "File size exceeds 5MB. Please upload a smaller file.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) => [...prev, errorMessage]);
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: `📄 Uploaded medical file: ${file.name}\nSize: ${(
        file.size / 1024
      ).toFixed(1)} KB`,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);

    const loadingMessage: Message = {
      id: `bot-${Date.now()}`,
      sender: "bot",
      text: "",
      timestamp: new Date(),
      status: "sending",
    };

    setMessages((prev) => [...prev, loadingMessage]);

    try {
      const botResponseText = await generateOpenAIResponse(
        `Analyze a medical document named ${file.name} and provide options for further assistance (e.g., explain terms, highlight values, set reminders).`,
        messages
      );
      const cleanedResponse = cleanResponse(botResponseText);

      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: cleanedResponse,
        timestamp: new Date(),
        status: "success",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? botResponse : msg))
      );
    } catch (error: any) {
      console.error("Error in handleFileUpload:", error);

      const errorMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: "I apologize, but I couldn't process the document. Please try again or ask a medical question.",
        timestamp: new Date(),
        status: "error",
      };

      setMessages((prev) =>
        prev.map((msg) => (msg.id === loadingMessage.id ? errorMessage : msg))
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const clearChat = () => {
    setMessages([]);
    setIsOpen(false);
    setTimeout(() => setIsOpen(true), 100);
  };

  // Pulse animation
  const pulseAnimation = {
    scale: [1, 1.2, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  // Container slide animation
  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
    exit: { opacity: 0, y: 50, transition: { duration: 0.3 } },
  };
  const floatAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  // Render the chatbot UI (unchanged, but now supports upgraded logic)
 return (
  <div className="fixed bottom-0 right-0 z-50">
    {/* Floating Action Button */}
    <motion.div
      animate={isOpen ? "open" : "closed"}
      variants={buttonVariants}
      className="fixed bottom-6 right-6 z-50"
    >
      {!isOpen ? (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="h-16 w-16 rounded-full bg-gradient-to-br from-teal-500 to-emerald-600 shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center relative"
          aria-label="Open medical AI chat"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            variants={pulseVariants}
            animate="animate"
            className="relative"
          >
            <Heart size={28} className="text-white" />
            <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-green-400 border-2 border-white animate-ping"></span>
          </motion.div>
        </motion.button>
      ) : (
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="bg-white rounded-2xl shadow-2xl border border-gray-100 w-96 max-h-[600px] flex flex-col overflow-hidden"
          style={{
            boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
          }}
        >
          {/* Enhanced Header with medical theme */}
          <div className="bg-gradient-to-r from-teal-600 to-emerald-700 text-white p-4 flex items-center justify-between relative overflow-hidden">
            {/* Animated background elements */}
            <div className="absolute inset-0 opacity-10">
              <motion.div
                className="absolute top-2 left-2"
                variants={pulseVariants}
                animate="animate"
              >
                <Heart size={20} />
              </motion.div>
              <motion.div
                className="absolute bottom-2 right-2"
                variants={pulseVariants}
                animate="animate"
              >
                <Stethoscope size={20} />
              </motion.div>
            </div>

            <div className="flex items-center gap-3 z-10">
              <div className="relative bg-white/20 p-2 rounded-full">
                <div className="animate-ping absolute -inset-1 rounded-full bg-white opacity-30"></div>
                <Bot size={20} className="text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">MediNet+ AI</h3>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-teal-100">
                    Your health companion
                  </span>
                  <span className="flex items-center">
                    <span className="h-2 w-2 bg-green-400 rounded-full mr-1"></span>
                    <span className="text-xs text-teal-100">Online</span>
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-1 z-10">
              <Tooltip content="Emergency contacts">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-white hover:bg-white/20"
                  onClick={showEmergencyContacts}
                >
                  <Ambulance size={16} />
                </Button>
              </Tooltip>
              <Tooltip content="Settings">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                  <Settings size={16} />
                </Button>
              </Tooltip>
              <Tooltip content="Clear chat">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-white hover:bg-white/20"
                  onClick={clearChat}
                >
                  <RotateCcw size={16} />
                </Button>
              </Tooltip>
              <Tooltip content="Close">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-white hover:bg-white/20"
                  onClick={() => setIsOpen(false)}
                >
                  <X size={16} />
                </Button>
              </Tooltip>
            </div>
          </div>

          {/* Messages Container */}
          <div className="flex-1 overflow-hidden">
            <Messages messages={messages} />
            
            {/* Typing Indicator */}
            {isTyping && (
              <div className="px-4 py-3 bg-gray-50 border-t">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <div className="flex space-x-1">
                    <div className="h-2 w-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }}></div>
                    <div className="h-2 w-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }}></div>
                    <div className="h-2 w-2 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }}></div>
                  </div>
                  <span>MediNet+ is analyzing...</span>
                </div>
              </div>
            )}
          </div>

          {/* Quick Suggestions */}
          {showQuickActions && messages.length < 2 && (
            <div className="p-3 border-t bg-gradient-to-r from-teal-50 to-emerald-50">
              <div className="flex flex-wrap gap-2">
                {medicalQuickSuggestions.slice(0, 4).map((suggestion, index) => (
                  <Button
                    key={index}
                    variant="pill"
                    size="sm"
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="bg-white/80 backdrop-blur-sm border border-teal-200 text-teal-700 hover:bg-white hover:shadow-sm transition-all"
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Input Area */}
          <div className="p-4 border-t bg-white">
            <div className="flex items-end gap-2">
              {/* Action Buttons */}
              <div className="flex gap-1 mb-1">
                <Tooltip content="Upload medical file">
                  <label htmlFor="file-upload" className="cursor-pointer">
                    <Button variant="ghost" size="icon" className="text-teal-600 hover:bg-teal-50">
                      <Upload size={16} />
                    </Button>
                  </label>
                </Tooltip>
                {isSpeechSupported && (
                  <Tooltip content={isRecording ? "Stop recording" : "Voice input"}>
                    <Button
                      variant="ghost"
                      size="icon"
                      className={`hover:bg-teal-50 ${
                        isRecording ? "text-red-500 animate-pulse" : "text-teal-600"
                      }`}
                      onClick={toggleRecording}
                    >
                      {isRecording ? <MicOff size={16} /> : <Mic size={16} />}
                    </Button>
                  </Tooltip>
                )}
              </div>

              {/* Text Input */}
              <div className="flex-1 relative">
                <Textarea
                  value={inputValue}
                  onChange={handleInputChange}
                  placeholder="Describe symptoms or ask medical questions..."
                  onKeyDown={handleKeyDown}
                  className="min-h-[44px] max-h-[120px] py-3 pr-12 pl-4 border border-gray-300 rounded-xl focus:border-teal-500 focus:ring-2 focus:ring-teal-200 resize-none"
                />
                
                {/* Send Button */}
                <Button
                  variant="medical"
                  size="icon"
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputValue.trim()}
                  className="absolute right-2 bottom-2 h-8 w-8 rounded-full shadow-sm hover:shadow-md transition-shadow"
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send size={16} />
                  )}
                </Button>
              </div>
            </div>

            {/* Security Notice */}
            <div className="flex items-center justify-center gap-1 mt-2">
              <Shield className="h-3 w-3 text-teal-500" />
              <span className="text-xs text-gray-500">
                Your health data is secure and private
              </span>
              <span className="mx-1">•</span>
              <span className="text-xs text-gray-500">
                Not for emergencies
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>

    {/* File Upload Input (hidden) */}
    <input
      id="file-upload"
      type="file"
      className="hidden"
      onChange={handleFileUpload}
      accept=".pdf,.jpg,.png,.doc,.docx,.txt"
    />
  </div>
);
};