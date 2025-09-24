import React, { useState } from 'react';
import { Layout } from "./Layout";

const HealthLibrary = () => {
  const [activeSection, setActiveSection] = useState('conditions');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  // Enhanced health data with more conditions and information
  const healthData = {
    conditions: [
      {
        id: 1,
        title: 'Diabetes',
        definition: 'A chronic condition that affects how your body processes blood sugar.',
        causes: ['Genetics', 'Obesity', 'Lack of physical activity', 'Age', 'High blood pressure'],
        symptoms: ['Increased thirst', 'Frequent urination', 'Fatigue', 'Blurred vision', 'Slow healing'],
        treatments: ['Insulin therapy', 'Oral medications', 'Diet and exercise', 'Blood sugar monitoring'],
        prevention: ['Maintain healthy weight', 'Regular exercise', 'Balanced diet', 'Regular check-ups'],
        severity: 'Chronic',
        riskFactors: ['Family history', 'Overweight', 'Sedentary lifestyle', 'Age over 45'],
        complications: ['Heart disease', 'Nerve damage', 'Kidney damage', 'Vision problems']
      },
      {
        id: 2,
        title: 'Hypertension',
        definition: 'High blood pressure that can lead to serious health complications.',
        causes: ['High salt intake', 'Obesity', 'Stress', 'Genetics', 'Alcohol/tobacco use'],
        symptoms: ['Often asymptomatic', 'Headaches', 'Shortness of breath', 'Nosebleeds', 'Dizziness'],
        treatments: ['Blood pressure medications', 'Diet changes', 'Stress management', 'Regular monitoring'],
        prevention: ['Reduce sodium intake', 'Regular exercise', 'Limit alcohol', 'Manage stress'],
        severity: 'Chronic',
        riskFactors: ['Age', 'Family history', 'Obesity', 'High-sodium diet'],
        complications: ['Heart attack', 'Stroke', 'Aneurysm', 'Kidney failure']
      },
      {
        id: 3,
        title: 'Asthma',
        definition: 'A condition in which airways narrow and swell, producing extra mucus.',
        causes: ['Allergens', 'Air pollution', 'Respiratory infections', 'Exercise', 'Cold air'],
        symptoms: ['Shortness of breath', 'Chest tightness', 'Wheezing', 'Coughing attacks'],
        treatments: ['Inhalers', 'Steroids', 'Long-term control medications', 'Allergy medications'],
        prevention: ['Identify triggers', 'Monitor breathing', 'Follow action plan', 'Get vaccinated'],
        severity: 'Chronic',
        riskFactors: ['Family history', 'Allergies', 'Smoking', 'Obesity'],
        complications: ['Severe attacks', 'Permanent airway changes', 'Side effects from medications']
      }
    ],
    wellness: [
      {
        id: 1,
        title: 'Daily Exercise',
        description: '30 minutes of moderate activity most days of the week',
        benefits: [
          'Improves cardiovascular health',
          'Boosts mood and energy',
          'Helps maintain healthy weight',
          'Strengthens bones and muscles',
          'Improves sleep quality'
        ],
        types: ['Walking', 'Swimming', 'Cycling', 'Yoga', 'Strength training'],
        tips: [
          'Start slow and gradually increase intensity',
          'Find activities you enjoy',
          'Include both cardio and strength training',
          'Stay hydrated',
          'Listen to your body'
        ]
      },
      {
        id: 2,
        title: 'Stress Management',
        description: 'Techniques to reduce daily stress and improve mental wellbeing',
        benefits: [
          'Lower blood pressure',
          'Improved sleep quality',
          'Better focus and concentration',
          'Enhanced immune function',
          'Reduced anxiety'
        ],
        techniques: [
          'Deep breathing exercises',
          'Meditation',
          'Progressive muscle relaxation',
          'Time management',
          'Social connection'
        ],
        tips: [
          'Practice mindfulness daily',
          'Take regular breaks',
          'Maintain work-life balance',
          'Engage in hobbies',
          'Seek professional help when needed'
        ]
      },
      {
        id: 3,
        title: 'Sleep Hygiene',
        description: 'Practices that promote consistent, uninterrupted sleep',
        benefits: [
          'Improved memory and cognition',
          'Better mood regulation',
          'Enhanced immune function',
          'Reduced risk of chronic diseases',
          'Increased energy levels'
        ],
        tips: [
          'Maintain consistent sleep schedule',
          'Create restful environment',
          'Limit screen time before bed',
          'Avoid caffeine in the afternoon',
          'Manage stress before bedtime'
        ]
      }
    ],
    nutrition: [
      {
        id: 1,
        title: 'Balanced Diet',
        description: 'Eating a variety of foods from all food groups in proper proportions',
        tips: [
          'Fill half your plate with vegetables and fruits',
          'Choose whole grains over refined grains',
          'Include lean proteins',
          'Limit processed foods',
          'Stay hydrated with water'
        ],
        foodGroups: [
          'Fruits and vegetables',
          'Whole grains',
          'Lean proteins (fish, poultry, beans)',
          'Dairy or alternatives',
          'Healthy fats'
        ],
        benefits: [
          'Maintains healthy weight',
          'Reduces disease risk',
          'Supports immune system',
          'Promotes gut health',
          'Improves energy levels'
        ]
      },
      {
        id: 2,
        title: 'Heart-Healthy Eating',
        description: 'Dietary approach to reduce risk of cardiovascular disease',
        tips: [
          'Limit saturated and trans fats',
          'Increase omega-3 fatty acids',
          'Choose low-fat dairy',
          'Reduce sodium intake',
          'Eat plenty of fiber'
        ],
        recommendedFoods: [
          'Fatty fish (salmon, mackerel)',
          'Nuts and seeds',
          'Olive oil',
          'Whole grains',
          'Colorful fruits and vegetables'
        ],
        benefits: [
          'Lowers cholesterol',
          'Reduces blood pressure',
          'Improves circulation',
          'Supports heart function',
          'Reduces inflammation'
        ]
      }
    ],
    fitness: [
      {
        id: 1,
        title: 'Strength Training',
        description: 'Exercises designed to improve muscular fitness',
        benefits: [
          'Increases muscle mass',
          'Strengthens bones',
          'Boosts metabolism',
          'Improves posture',
          'Reduces injury risk'
        ],
        exercises: [
          'Bodyweight exercises (push-ups, squats)',
          'Resistance band workouts',
          'Free weights',
          'Weight machines',
          'Functional movements'
        ],
        tips: [
          'Start with proper form',
          'Gradually increase resistance',
          'Allow recovery time',
          'Work all major muscle groups',
          'Stay consistent'
        ]
      },
      {
        id: 2,
        title: 'Cardiovascular Exercise',
        description: 'Activities that increase heart rate and improve endurance',
        benefits: [
          'Strengthens heart and lungs',
          'Burns calories',
          'Improves circulation',
          'Boosts mood',
          'Increases energy'
        ],
        types: [
          'Walking/jogging',
          'Cycling',
          'Swimming',
          'Dancing',
          'Aerobic classes'
        ],
        tips: [
          'Start with moderate intensity',
          'Aim for 150 minutes weekly',
          'Mix different activities',
          'Use proper footwear',
          'Stay hydrated'
        ]
      }
    ],
    mental: [
      {
        id: 1,
        title: 'Anxiety Management',
        description: 'Strategies to cope with and reduce anxiety symptoms',
        symptoms: [
          'Excessive worry',
          'Restlessness',
          'Difficulty concentrating',
          'Muscle tension',
          'Sleep problems'
        ],
        copingStrategies: [
          'Deep breathing exercises',
          'Progressive muscle relaxation',
          'Cognitive restructuring',
          'Mindfulness meditation',
          'Regular exercise'
        ],
        whenToSeekHelp: [
          'Symptoms persist for months',
          'Interferes with daily life',
          'Causes significant distress',
          'Leads to avoidance behaviors',
          'Physical symptoms develop'
        ]
      },
      {
        id: 2,
        title: 'Depression Awareness',
        description: 'Understanding and managing depressive symptoms',
        symptoms: [
          'Persistent sadness',
          'Loss of interest',
          'Fatigue',
          'Changes in appetite',
          'Feelings of worthlessness'
        ],
        treatments: [
          'Psychotherapy',
          'Medication',
          'Lifestyle changes',
          'Social support',
          'Mind-body techniques'
        ],
        prevention: [
          'Maintain social connections',
          'Regular physical activity',
          'Healthy sleep habits',
          'Stress management',
          'Early intervention'
        ]
      }
    ]
  };

  const toggleExpand = (id: number) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const filteredData = (data: any[]) => {
    if (!searchTerm) return data;
    return data.filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.definition && item.definition.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  const renderSection = () => {
    const sectionData = healthData[activeSection as keyof typeof healthData];
    const filteredSectionData = filteredData(sectionData);

    if (filteredSectionData.length === 0) {
      return (
        <div className="text-center py-12">
          <h3 className="text-xl font-medium text-gray-600">No results found for "{searchTerm}"</h3>
          <p className="mt-2 text-gray-500">Try a different search term or browse our categories</p>
        </div>
      );
    }

    return (
      <div className="space-y-6 mt-8">
        <h2 className="text-2xl font-bold text-blue-800 mb-6 capitalize">
          {activeSection.replace('-', ' ')} Information
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          {filteredSectionData.map(item => (
            <div 
              key={item.id} 
              className={`p-6 bg-white rounded-lg shadow-md transition-all duration-300 ${expandedCard === item.id ? 'ring-2 ring-blue-500' : ''}`}
            >
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-semibold text-blue-700">{item.title}</h3>
                <button 
                  onClick={() => toggleExpand(item.id)}
                  className="text-blue-500 hover:text-blue-700 focus:outline-none"
                >
                  {expandedCard === item.id ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  )}
                </button>
              </div>
              
              <p className="mt-2 text-gray-600">{item.definition || item.description}</p>
              
              {expandedCard === item.id && (
                <div className="mt-4 space-y-4">
                  {item.causes && (
                    <div>
                      <h4 className="font-medium text-gray-800">Causes/Risk Factors:</h4>
                      <ul className="list-disc list-inside pl-2 mt-1 text-gray-600">
                        {item.causes.map((cause: string, i: number) => (
                          <li key={i}>{cause}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {item.symptoms && (
                    <div>
                      <h4 className="font-medium text-gray-800">Symptoms:</h4>
                      <ul className="list-disc list-inside pl-2 mt-1 text-gray-600">
                        {item.symptoms.map((symptom: string, i: number) => (
                          <li key={i}>{symptom}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {item.treatments && (
                    <div>
                      <h4 className="font-medium text-gray-800">Treatments/Approaches:</h4>
                      <ul className="list-disc list-inside pl-2 mt-1 text-gray-600">
                        {item.treatments.map((treatment: string, i: number) => (
                          <li key={i}>{treatment}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {item.prevention && (
                    <div>
                      <h4 className="font-medium text-gray-800">Prevention/Management:</h4>
                      <ul className="list-disc list-inside pl-2 mt-1 text-gray-600">
                        {item.prevention.map((prevention: string, i: number) => (
                          <li key={i}>{prevention}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {item.benefits && (
                    <div>
                      <h4 className="font-medium text-gray-800">Benefits:</h4>
                      <ul className="list-disc list-inside pl-2 mt-1 text-gray-600">
                        {item.benefits.map((benefit: string, i: number) => (
                          <li key={i}>{benefit}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {item.tips && (
                    <div>
                      <h4 className="font-medium text-gray-800">Tips:</h4>
                      <ul className="list-disc list-inside pl-2 mt-1 text-gray-600">
                        {item.tips.map((tip: string, i: number) => (
                          <li key={i}>{tip}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {item.complications && (
                    <div>
                      <h4 className="font-medium text-gray-800">Potential Complications:</h4>
                      <ul className="list-disc list-inside pl-2 mt-1 text-gray-600">
                        {item.complications.map((complication: string, i: number) => (
                          <li key={i}>{complication}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 mt-6">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Health & Wellness Library</h1>
              <p className="text-xl md:text-2xl mb-8">
                Trusted medical information to help you make informed health decisions
              </p>
              
              {/* Enhanced Search Bar */}
              <div className="relative max-w-2xl mx-auto">
                <input
                  type="text"
                  placeholder="Search health topics, conditions, or wellness tips..."
                  className="w-full p-4 pl-12 rounded-lg border border-blue-300 focus:outline-none focus:ring-2 focus:ring-white focus:border-white bg-blue-500 bg-opacity-20 text-white placeholder-blue-200"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg
                  className="absolute left-4 top-4 h-5 w-5 text-blue-200"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {/* Navigation Tabs */}
          <div className="flex overflow-x-auto mb-8 bg-white rounded-lg shadow-sm">
            {['conditions', 'wellness', 'nutrition', 'fitness', 'mental'].map((section) => (
              <button
                key={section}
                className={`flex-1 min-w-max px-6 py-4 font-medium text-sm md:text-base transition-colors ${
                  activeSection === section
                    ? 'text-blue-600 border-b-2 border-blue-600 bg-blue-50'
                    : 'text-gray-500 hover:text-blue-500 hover:bg-blue-50'
                }`}
                onClick={() => setActiveSection(section)}
              >
                {section.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
              </button>
            ))}
          </div>

          {/* Content Section */}
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            {renderSection()}
          </div>

          {/* Quick Links Section */}
          <div className="mt-12 bg-blue-50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-blue-800 mb-4">Quick Health Resources</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-700 mb-2">Emergency Contacts</h4>
                <ul className="space-y-2 text-sm">
                  <li>• National Suicide Prevention: 988</li>
                  <li>• Poison Control: 1-800-222-1222</li>
                  <li>• Crisis Text Line: Text HOME to 741741</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-700 mb-2">Health Calculators</h4>
                <ul className="space-y-2 text-sm">
                  <li>• BMI Calculator</li>
                  <li>• Calorie Needs Calculator</li>
                  <li>• Heart Rate Zones</li>
                </ul>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm">
                <h4 className="font-semibold text-blue-700 mb-2">Recommended Apps</h4>
                <ul className="space-y-2 text-sm">
                  <li>• MyFitnessPal (Nutrition)</li>
                  <li>• Headspace (Meditation)</li>
                  <li>• Nike Training Club (Fitness)</li>
                </ul>
              </div>
            </div>
          </div>
        </main>
      </div>
    </Layout>
  );
};

export default HealthLibrary;