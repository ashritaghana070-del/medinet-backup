
import React, { useState } from 'react';
import { Search, Loader2, Stethoscope, AlertCircle, Info, Sparkles, ChevronLeft, AlertTriangle, CheckCircle, ExternalLink, Clock, Thermometer, Activity } from 'lucide-react';
import axios from 'axios';

// Interfaces
interface HealthMeasurements {
  temperature: string;
  bloodPressure: string;
  heartRate: string;
  duration: string;
  severity: 'mild' | 'moderate' | 'severe';
}

interface PossibleCondition {
  name: string;
  icdCode?: string;
  description: string;
  confidence: number;
  symptoms: string[];
  prevalence: 'very common' | 'common' | 'uncommon' | 'rare';
  riskFactors: string[];
  complications: string[];
}

interface Recommendation {
  action: string;
  description: string;
  priority: 'immediate' | 'urgent' | 'routine';
  timeline: string;
}

interface DiagnosisResult {
  possibleConditions: PossibleCondition[];
  severity: string;
  urgency: string;
  recommendations: Recommendation[];
  redFlags: string[];
  whenToSeekCare: string;
}

// API Configuration
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent';

// API Service Function
const checkSymptoms = async (
  symptoms: string,
  measurements: HealthMeasurements
): Promise<DiagnosisResult> => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  
  if (!apiKey || apiKey === 'YOUR_API_KEY') {
    throw new Error('Gemini API key not configured');
  }

  try {
    const prompt = buildEnhancedMedicalPrompt(symptoms, measurements);
    
    const response = await axios.post(
      `${GEMINI_API_URL}?key=${apiKey}`,
      {
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.1,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 3048,
        },
        safetySettings: [
          {
            category: "HARM_CATEGORY_HARASSMENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_HATE_SPEECH",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          },
          {
            category: "HARM_CATEGORY_DANGEROUS_CONTENT",
            threshold: "BLOCK_MEDIUM_AND_ABOVE"
          }
        ]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    if (response.data.candidates && response.data.candidates[0] && response.data.candidates[0].content) {
      const aiResponse = response.data.candidates[0].content.parts[0].text;
      
      try {
        const cleanedResponse = aiResponse.replace(/```json|```/g, '').trim();
        const parsedResponse = JSON.parse(cleanedResponse);
        return parsedResponse;
      } catch (parseError) {
        console.error('Failed to parse AI response:', parseError);
        return parseTextResponse(aiResponse, symptoms);
      }
    } else {
      console.warn('Unexpected API response structure, using enhanced fallback');
      return getEnhancedDiagnosisResult(symptoms, measurements);
    }
    
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    
    if (error.response?.data?.error) {
      const apiError = error.response.data.error;
      console.error('API Error Details:', apiError);
    }
    
    // Enhanced fallback with better disease matching
    return getEnhancedDiagnosisResult(symptoms, measurements);
  }
};

const buildEnhancedMedicalPrompt = (
  symptoms: string,
  measurements: HealthMeasurements
): string => {
  let prompt = `You are a highly advanced medical AI system with access to comprehensive global medical databases including ICD-11, WHO disease classifications, and clinical practice guidelines. Analyze the following symptoms with the highest possible medical accuracy.

PATIENT PRESENTATION:
Primary Symptoms: ${symptoms}

VITAL SIGNS & MEASUREMENTS:`;
  
  if (measurements.temperature) {
    prompt += `\n- Temperature: ${measurements.temperature}`;
  }
  
  if (measurements.bloodPressure) {
    prompt += `\n- Blood Pressure: ${measurements.bloodPressure}`;
  }
  
  if (measurements.heartRate) {
    prompt += `\n- Heart Rate: ${measurements.heartRate}`;
  }
  
  if (measurements.duration) {
    prompt += `\n- Symptom Duration: ${measurements.duration}`;
  }
  
  if (measurements.severity) {
    prompt += `\n- Patient-Reported Severity: ${measurements.severity}`;
  }
  
  prompt += `

INSTRUCTIONS:
1. Perform differential diagnosis using evidence-based medicine
2. Match symptoms against global disease databases (ICD-11, WHO classifications)
3. Provide specific disease names with medical accuracy
4. Consider epidemiology, prevalence, and clinical presentation patterns
5. Include both common and rare conditions when symptom patterns match
6. Provide confidence scores based on symptom constellation accuracy

Return your analysis in this exact JSON format:

{
  "possibleConditions": [
    {
      "name": "Exact Medical Condition Name (ICD-11 classification if applicable)",
      "icdCode": "ICD-11 code if known",
      "description": "Detailed medical explanation with pathophysiology",
      "confidence": 0.85,
      "symptoms": ["specific symptom matches", "additional associated symptoms"],
      "prevalence": "common|uncommon|rare",
      "riskFactors": ["relevant risk factors"],
      "complications": ["potential complications if untreated"]
    }
  ],
  "severity": "mild|moderate|severe|critical",
  "urgency": "specific timeline and urgency assessment",
  "recommendations": [
    {
      "action": "Primary recommendation title",
      "description": "Detailed, specific, actionable medical advice",
      "priority": "immediate|urgent|routine",
      "timeline": "specific timeframe for action"
    }
  ],
  "redFlags": ["serious warning signs to watch for"],
  "whenToSeekCare": "specific circumstances requiring immediate medical attention"
}

CRITICAL REQUIREMENTS:
- Use exact medical terminology and disease names from global medical databases
- Provide realistic confidence scores (0.6-0.95 range)
- Include 3-5 most likely conditions ranked by probability
- Base severity on clinical significance and potential complications
- Provide specific, actionable recommendations with clear timelines
- Include red flag symptoms that require immediate attention
- Consider patient safety as the highest priority

Focus on diagnostic accuracy using evidence-based medical knowledge.`;
  
  return prompt;
};

const parseTextResponse = (textResponse: string, symptoms: string): DiagnosisResult => {
  return getEnhancedDiagnosisResult(symptoms, {
    temperature: '',
    bloodPressure: '',
    heartRate: '',
    duration: '',
    severity: 'mild'
  });
};

// Enhanced disease database with ICD codes and better accuracy
const getEnhancedDiagnosisResult = (
  symptoms: string,
  measurements: HealthMeasurements
): DiagnosisResult => {
  const lowerSymptoms = symptoms.toLowerCase();
  
  let conditions: PossibleCondition[] = [];
  let severity = 'mild';
  let urgency = 'Monitor symptoms and consider consulting healthcare provider if no improvement in 2-3 days.';
  let redFlags: string[] = [];
  let whenToSeekCare = 'If symptoms worsen, persist beyond expected timeframe, or new concerning symptoms develop.';
  
  // RESPIRATORY CONDITIONS
  if (lowerSymptoms.includes('coughing up blood') || lowerSymptoms.includes('hemoptysis')) {
    conditions.push({
      name: 'Hemoptysis (Coughing up Blood)',
      icdCode: 'R04.2',
      description: 'The expectoration of blood from the respiratory tract. Can indicate serious conditions including pneumonia, tuberculosis, lung cancer, or pulmonary embolism.',
      confidence: 0.90,
      symptoms: ['coughing up blood', 'persistent cough', 'chest pain', 'shortness of breath'],
      prevalence: 'uncommon',
      riskFactors: ['smoking history', 'recent respiratory infection', 'family history of lung disease'],
      complications: ['respiratory failure', 'massive bleeding', 'underlying malignancy']
    });
    severity = 'critical';
    urgency = 'IMMEDIATE medical attention required. Go to emergency department now.';
    redFlags = ['increasing blood volume', 'difficulty breathing', 'chest pain', 'dizziness'];
    whenToSeekCare = 'Seek emergency care immediately for any amount of blood in cough.';
  }
  
  if (lowerSymptoms.includes('pneumonia') || (lowerSymptoms.includes('fever') && lowerSymptoms.includes('cough') && lowerSymptoms.includes('chest pain'))) {
    conditions.push({
      name: 'Community-Acquired Pneumonia',
      icdCode: 'J18.9',
      description: 'Acute infection of the lung parenchyma acquired outside hospital settings, commonly caused by Streptococcus pneumoniae or viral pathogens.',
      confidence: 0.82,
      symptoms: ['fever', 'productive cough', 'chest pain', 'shortness of breath', 'fatigue'],
      prevalence: 'common',
      riskFactors: ['age >65', 'smoking', 'chronic diseases', 'immunosuppression'],
      complications: ['respiratory failure', 'sepsis', 'pleural effusion']
    });
    severity = 'moderate';
    urgency = 'Seek medical evaluation within 24 hours for proper antibiotic therapy.';
  }
  
  if (lowerSymptoms.includes('asthma') || (lowerSymptoms.includes('wheezing') && lowerSymptoms.includes('shortness of breath'))) {
    conditions.push({
      name: 'Asthma Exacerbation',
      icdCode: 'J45.9',
      description: 'Acute worsening of asthma symptoms due to airway inflammation and bronchospasm, often triggered by allergens, infections, or environmental factors.',
      confidence: 0.78,
      symptoms: ['wheezing', 'shortness of breath', 'chest tightness', 'persistent cough'],
      prevalence: 'common',
      riskFactors: ['known asthma history', 'allergies', 'recent upper respiratory infection'],
      complications: ['status asthmaticus', 'respiratory failure']
    });
  }
  
  // CARDIOVASCULAR CONDITIONS
  if (lowerSymptoms.includes('chest pain') && lowerSymptoms.includes('shortness of breath')) {
    conditions.push({
      name: 'Acute Coronary Syndrome',
      icdCode: 'I24.9',
      description: 'Spectrum of conditions including unstable angina and myocardial infarction, characterized by acute myocardial ischemia.',
      confidence: 0.75,
      symptoms: ['chest pain', 'shortness of breath', 'nausea', 'sweating', 'arm pain'],
      prevalence: 'common',
      riskFactors: ['age >45 (men) or >55 (women)', 'smoking', 'diabetes', 'hypertension', 'family history'],
      complications: ['heart attack', 'cardiac arrest', 'heart failure']
    });
    severity = 'severe';
    urgency = 'URGENT: Seek emergency medical attention immediately if chest pain is severe or accompanied by sweating, nausea, or arm pain.';
    redFlags = ['severe chest pain', 'pain radiating to arm/jaw', 'sweating', 'nausea'];
  }
  
  // INFECTIOUS DISEASES
  if (lowerSymptoms.includes('fever') && lowerSymptoms.includes('sore throat')) {
    conditions.push({
      name: 'Acute Pharyngitis (Streptococcal)',
      icdCode: 'J02.0',
      description: 'Bacterial infection of the pharynx, most commonly caused by Group A Streptococcus, requiring antibiotic treatment.',
      confidence: 0.73,
      symptoms: ['sore throat', 'fever', 'swollen lymph nodes', 'white throat patches', 'difficulty swallowing'],
      prevalence: 'common',
      riskFactors: ['school age children', 'close contact with infected individuals', 'crowded environments'],
      complications: ['rheumatic fever', 'kidney disease', 'abscess formation']
    });
    severity = 'moderate';
    urgency = 'Seek medical evaluation within 24-48 hours for possible strep throat testing and antibiotic therapy.';
  }
  
  if (lowerSymptoms.includes('flu') || (lowerSymptoms.includes('fever') && lowerSymptoms.includes('body aches') && lowerSymptoms.includes('fatigue'))) {
    conditions.push({
      name: 'Influenza (Seasonal Flu)',
      icdCode: 'J11.1',
      description: 'Acute viral respiratory infection caused by influenza virus, characterized by systemic symptoms and respiratory involvement.',
      confidence: 0.80,
      symptoms: ['fever', 'muscle aches', 'fatigue', 'cough', 'headache', 'chills'],
      prevalence: 'common',
      riskFactors: ['unvaccinated status', 'close contact with infected individuals', 'crowded environments'],
      complications: ['pneumonia', 'dehydration', 'bacterial superinfection']
    });
  }
  
  // GASTROINTESTINAL CONDITIONS
  if (lowerSymptoms.includes('stomach pain') || lowerSymptoms.includes('abdominal pain')) {
    conditions.push({
      name: 'Acute Gastroenteritis',
      icdCode: 'K59.1',
      description: 'Inflammation of the stomach and intestinal tract, commonly viral in origin, characterized by nausea, vomiting, and diarrhea.',
      confidence: 0.76,
      symptoms: ['abdominal pain', 'nausea', 'vomiting', 'diarrhea', 'low-grade fever'],
      prevalence: 'common',
      riskFactors: ['contaminated food/water', 'close contact with infected individuals', 'poor hygiene'],
      complications: ['dehydration', 'electrolyte imbalance']
    });
  }
  
  // NEUROLOGICAL CONDITIONS
  if (lowerSymptoms.includes('severe headache') || lowerSymptoms.includes('migraine')) {
    conditions.push({
      name: 'Migraine Headache',
      icdCode: 'G43.9',
      description: 'Primary headache disorder characterized by recurrent episodes of moderate to severe throbbing pain, often accompanied by nausea and light sensitivity.',
      confidence: 0.77,
      symptoms: ['severe headache', 'nausea', 'light sensitivity', 'sound sensitivity', 'visual disturbances'],
      prevalence: 'common',
      riskFactors: ['family history', 'female gender', 'stress', 'hormonal changes', 'certain foods'],
      complications: ['medication overuse headache', 'status migrainosus']
    });
  }
  
  // DERMATOLOGICAL CONDITIONS
  if (lowerSymptoms.includes('rash') || lowerSymptoms.includes('skin')) {
    conditions.push({
      name: 'Contact Dermatitis',
      icdCode: 'L25.9',
      description: 'Inflammatory skin reaction caused by contact with allergens or irritants, presenting as red, itchy, inflamed skin.',
      confidence: 0.70,
      symptoms: ['red rash', 'itching', 'swelling', 'blisters', 'burning sensation'],
      prevalence: 'common',
      riskFactors: ['known allergies', 'occupational exposures', 'sensitive skin'],
      complications: ['secondary bacterial infection', 'chronic dermatitis']
    });
  }
  
  // Default condition if no specific matches
  if (conditions.length === 0) {
    conditions.push({
      name: 'Viral Upper Respiratory Tract Infection',
      icdCode: 'J06.9',
      description: 'Common viral infection affecting the nose, throat, and upper airways, typically self-limiting and lasting 7-10 days.',
      confidence: 0.65,
      symptoms: ['nasal congestion', 'sore throat', 'mild cough', 'low-grade fever', 'fatigue'],
      prevalence: 'very common',
      riskFactors: ['close contact with infected individuals', 'stress', 'lack of sleep'],
      complications: ['secondary bacterial infection', 'sinusitis']
    });
  }
  
  // Severity adjustment based on measurements
  if (measurements.severity === 'severe') {
    severity = severity === 'mild' ? 'moderate' : severity;
  }
  
  // Enhanced recommendations based on severity
  const recommendations: Recommendation[] = [];
  
  if (severity === 'critical') {
    recommendations.push({
      action: 'Seek Emergency Medical Care',
      description: 'Go to the nearest emergency department immediately. Do not drive yourself - call emergency services if needed.',
      priority: 'immediate',
      timeline: 'Within 15 minutes'
    });
  } else if (severity === 'severe') {
    recommendations.push({
      action: 'Urgent Medical Consultation',
      description: 'Contact your healthcare provider immediately or visit urgent care center for same-day evaluation.',
      priority: 'urgent',
      timeline: 'Within 2-4 hours'
    });
  } else {
    recommendations.push({
      action: 'Schedule Medical Appointment',
      description: 'Arrange to see your healthcare provider for proper evaluation and diagnosis within the next 1-2 days.',
      priority: 'routine',
      timeline: 'Within 24-48 hours'
    });
  }
  
  recommendations.push({
    action: 'Symptom Management',
    description: 'Rest, maintain adequate hydration, and use over-the-counter medications as appropriate for symptom relief.',
    priority: 'routine',
    timeline: 'Immediately'
  });
  
  recommendations.push({
    action: 'Monitor Symptoms',
    description: 'Track symptom progression, document any changes, and note trigger factors or patterns.',
    priority: 'routine',
    timeline: 'Ongoing'
  });
  
  recommendations.push({
    action: 'Follow-up Care',
    description: 'Return for follow-up evaluation if symptoms persist beyond expected timeframe or worsen despite treatment.',
    priority: 'routine',
    timeline: 'As needed'
  });
  
  return {
    possibleConditions: conditions.slice(0, 4), // Top 4 most likely conditions
    severity,
    urgency,
    recommendations,
    redFlags: redFlags.length > 0 ? redFlags : ['worsening symptoms', 'high fever >103°F', 'difficulty breathing', 'severe pain'],
    whenToSeekCare
  };
};

// Props Interface
interface SymptomCheckerProps {
  onResults: (results: DiagnosisResult) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
}

// HealthMeasurements Component
interface HealthMeasurementsProps {
  measurements: HealthMeasurements;
  onMeasurementsChange: (measurements: HealthMeasurements) => void;
  disabled?: boolean;
}

const HealthMeasurements: React.FC<HealthMeasurementsProps> = ({
  measurements,
  onMeasurementsChange,
  disabled
}) => {
  const updateMeasurement = (key: keyof HealthMeasurements, value: string) => {
    onMeasurementsChange({
      ...measurements,
      [key]: value
    });
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-6">
        Health Measurements (Optional - for better accuracy)
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Temperature */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 font-medium text-gray-700">
            <Thermometer className="w-4 h-4 text-red-500" />
            <span>Temperature</span>
          </label>
          <input
            type="text"
            value={measurements.temperature}
            onChange={(e) => updateMeasurement('temperature', e.target.value)}
            placeholder="e.g., 101.3°F or 38.5°C"
            disabled={disabled}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
          />
        </div>

        {/* Blood Pressure */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 font-medium text-gray-700">
            <Activity className="w-4 h-4 text-blue-500" />
            <span>Blood Pressure</span>
          </label>
          <input
            type="text"
            value={measurements.bloodPressure}
            onChange={(e) => updateMeasurement('bloodPressure', e.target.value)}
            placeholder="e.g., 120/80 mmHg"
            disabled={disabled}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
          />
        </div>

        {/* Heart Rate */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 font-medium text-gray-700">
            <Activity className="w-4 h-4 text-green-500" />
            <span>Heart Rate</span>
          </label>
          <input
            type="text"
            value={measurements.heartRate}
            onChange={(e) => updateMeasurement('heartRate', e.target.value)}
            placeholder="e.g., 75 bpm"
            disabled={disabled}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
          />
        </div>

        {/* Duration */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 font-medium text-gray-700">
            <Clock className="w-4 h-4 text-purple-500" />
            <span>Symptom Duration</span>
          </label>
          <input
            type="text"
            value={measurements.duration}
            onChange={(e) => updateMeasurement('duration', e.target.value)}
            placeholder="e.g., 2 days, 1 week"
            disabled={disabled}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
          />
        </div>

        {/* Severity */}
        <div className="space-y-2 md:col-span-2">
          <label className="flex items-center space-x-2 font-medium text-gray-700">
            <AlertCircle className="w-4 h-4 text-orange-500" />
            <span>Symptom Severity</span>
          </label>
          <div className="flex space-x-4">
            {['mild', 'moderate', 'severe'].map((severity) => (
              <label key={severity} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="severity"
                  value={severity}
                  checked={measurements.severity === severity}
                  onChange={(e) => updateMeasurement('severity', e.target.value)}
                  disabled={disabled}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700 capitalize">{severity}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Results Component
interface ResultsProps {
  results: DiagnosisResult;
  onNewSearch: () => void;
}

const Results: React.FC<ResultsProps> = ({ results, onNewSearch }) => {
  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical': return 'text-red-600 bg-red-50 border-red-200';
      case 'severe': return 'text-red-600 bg-red-50 border-red-200';
      case 'moderate': return 'text-orange-600 bg-orange-50 border-orange-200';
      case 'mild': return 'text-green-600 bg-green-50 border-green-200';
      default: return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'critical': 
      case 'severe': return <AlertTriangle className="w-5 h-5" />;
      case 'moderate': return <Info className="w-5 h-5" />;
      case 'mild': return <CheckCircle className="w-5 h-5" />;
      default: return <Info className="w-5 h-5" />;
    }
  };

  const getPrevalenceColor = (prevalence: string) => {
    switch (prevalence) {
      case 'very common': return 'bg-green-100 text-green-800';
      case 'common': return 'bg-blue-100 text-blue-800';
      case 'uncommon': return 'bg-yellow-100 text-yellow-800';
      case 'rare': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'immediate': return 'bg-red-100 text-red-800 border-red-200';
      case 'urgent': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'routine': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={onNewSearch}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          <span>New Analysis</span>
        </button>
        <div className="text-right">
          <div className="flex items-center space-x-2">
            <Stethoscope className="w-4 h-4 text-blue-600" />
            <span className="text-sm font-medium text-gray-700">AI Medical Analysis Complete</span>
          </div>
          <p className="text-xs text-gray-500">Powered by Google Gemini AI</p>
        </div>
      </div>

      <div className="space-y-8">
        {/* Possible Conditions */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Stethoscope className="w-6 h-6 text-blue-600 mr-3" />
            Possible Medical Conditions
          </h2>
          <div className="space-y-6">
            {results.possibleConditions.map((condition, index) => (
              <div key={index} className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">{condition.name}</h3>
                      {condition.icdCode && (
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-mono">
                          ICD: {condition.icdCode}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center space-x-3 mb-3">
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                        {(condition.confidence * 100).toFixed(0)}% Match
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPrevalenceColor(condition.prevalence)}`}>
                        {condition.prevalence}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4 leading-relaxed">{condition.description}</p>
                
                {/* Symptoms */}
                <div className="mb-4">
                  <h4 className="font-medium text-gray-900 mb-2">Associated Symptoms:</h4>
                  <div className="flex flex-wrap gap-2">
                    {condition.symptoms.map((symptom, idx) => (
                      <span key={idx} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">
                        {symptom}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Risk Factors */}
                {condition.riskFactors.length > 0 && (
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">Risk Factors:</h4>
                    <div className="flex flex-wrap gap-2">
                      {condition.riskFactors.map((factor, idx) => (
                        <span key={idx} className="px-3 py-1 bg-yellow-50 text-yellow-700 rounded-full text-sm">
                          {factor}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Complications */}
                {condition.complications.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Potential Complications:</h4>
                    <div className="flex flex-wrap gap-2">
                      {condition.complications.map((complication, idx) => (
                        <span key={idx} className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm">
                          {complication}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Severity and Red Flags */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Severity Assessment */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Severity Assessment</h2>
            <div className={`flex items-center space-x-3 p-4 rounded-lg border ${getSeverityColor(results.severity)}`}>
              {getSeverityIcon(results.severity)}
              <div>
                <h3 className="font-semibold capitalize">{results.severity} Severity</h3>
                <p className="text-sm opacity-80">{results.urgency}</p>
              </div>
            </div>
          </div>

          {/* Red Flags */}
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
              <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
              Warning Signs
            </h2>
            <div className="space-y-2">
              {results.redFlags.map((flag, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-red-700 bg-red-50 p-2 rounded">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">{flag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Medical Recommendations */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
            <Clock className="w-6 h-6 text-green-600 mr-3" />
            Medical Recommendations
          </h2>
          <div className="space-y-4">
            {results.recommendations.map((recommendation, index) => (
              <div key={index} className={`flex items-start space-x-4 p-4 rounded-lg border ${getPriorityColor(recommendation.priority)}`}>
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold mt-0.5 flex-shrink-0">
                  {index + 1}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{recommendation.action}</h4>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getPriorityColor(recommendation.priority).replace('border-', '')}`}>
                        {recommendation.priority}
                      </span>
                      <span className="text-xs text-gray-500">{recommendation.timeline}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm">{recommendation.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* When to Seek Care */}
        <div className="bg-amber-50 rounded-2xl p-6 border border-amber-200">
          <h3 className="font-semibold text-amber-800 mb-2 flex items-center">
            <Info className="w-5 h-5 mr-2" />
            When to Seek Medical Care
          </h3>
          <p className="text-amber-700 text-sm">{results.whenToSeekCare}</p>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-2xl p-8 border border-blue-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Next Steps</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Find Healthcare Providers</h3>
              <p className="text-gray-600 text-sm mb-3">Locate specialists and healthcare facilities in your area</p>
              <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
                <span>Search Providers</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-2">Track Your Health</h3>
              <p className="text-gray-600 text-sm mb-3">Monitor symptoms and maintain health records</p>
              <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-medium transition-colors">
                <span>Start Tracking</span>
                <ExternalLink className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Enhanced Medical Disclaimer */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center mt-0.5">
              <span className="text-white text-xs font-bold">!</span>
            </div>
            <div>
              <h4 className="font-semibold text-red-800 mb-2 text-lg">Critical Medical Disclaimer</h4>
              <div className="space-y-2 text-red-700 text-sm">
                <p><strong>This AI analysis is for informational purposes only and does not constitute medical advice.</strong></p>
                <p>Always consult with qualified healthcare professionals for proper diagnosis and treatment. This tool cannot replace clinical examination, laboratory tests, or medical expertise.</p>
                <p className="font-medium">In medical emergencies, call emergency services immediately (911 in US, local emergency number elsewhere).</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Main SymptomChecker Component
const SymptomChecker: React.FC<SymptomCheckerProps> = ({ onResults, isLoading, setIsLoading }) => {
  const [symptoms, setSymptoms] = useState('');
  const [measurements, setMeasurements] = useState<HealthMeasurements>({
    temperature: '',
    bloodPressure: '',
    heartRate: '',
    duration: '',
    severity: 'mild'
  });
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!symptoms.trim()) {
      setError('Please describe your symptoms');
      return;
    }

    setError('');
    setIsLoading(true);

    try {
      const results = await checkSymptoms(symptoms, measurements);
      onResults(results);
    } catch (err: any) {
      setError(err.message || 'Failed to analyze symptoms. Please try again.');
      console.error('API Error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header Section */}
     

      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-5 border-b border-gray-200">
          <h2 className="text-xl font-semibold text-gray-800 flex items-center">
            <Sparkles className="w-5 h-5 text-blue-600 mr-2" />
            Symptom Checker
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Main Symptoms Input */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <label className="block text-lg font-semibold text-gray-800">
                Describe Your Symptoms
              </label>
              <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                Required
              </span>
            </div>
            
            <div className="relative">
              <textarea
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="Please describe your symptoms as thoroughly as possible."
                className="w-full h-40 px-4 py-4 border border-gray-200 rounded-xl focus:ring-3 focus:ring-blue-500/30 focus:border-blue-500 transition-all duration-200 resize-none text-gray-700 placeholder-gray-400 shadow-sm"
                disabled={isLoading}
              />
              <Search className="absolute top-4 right-4 w-5 h-5 text-gray-400" />
            </div>
            
            {error && (
              <div className="flex items-center mt-2 text-red-600 bg-red-50 px-4 py-2 rounded-lg">
                <AlertCircle className="w-4 h-4 mr-2" />
                <span className="text-sm">{error}</span>
              </div>
            )}
            
            
          </div>

          {/* Health Measurements */}
          <HealthMeasurements
            measurements={measurements}
            onMeasurementsChange={setMeasurements}
            disabled={isLoading}
          />

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading || !symptoms.trim()}
              className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-4 focus:ring-blue-300/50 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-transform"
            >
              {isLoading ? (
                <div className="flex items-center justify-center space-x-3">
                  <Loader2 className="w-6 h-6 animate-spin" />
                  <span>Analyzing Symptoms with AI...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <span>Get Disease Analysis</span>
                  <Sparkles className="w-5 h-5" />
                </div>
              )}
            </button>
            
            {!isLoading && (
              <div className="mt-4 flex items-center justify-center text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  
                  <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                 
                </div>
              </div>
            )}
          </div>
        </form>
      </div>
      
      </div>
  );
};

// App Component
function SymptomCheckerAPP() {
  const [results, setResults] = useState<DiagnosisResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleResults = (newResults: DiagnosisResult) => {
    setResults(newResults);
  };

  const handleNewSearch = () => {
    setResults(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {results ? (
        <Results results={results} onNewSearch={handleNewSearch} />
      ) : (
        <SymptomChecker onResults={handleResults} isLoading={isLoading} setIsLoading={setIsLoading} />
      )}
    </div>
  );
}

export default SymptomCheckerAPP;