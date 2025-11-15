import React, { useState } from 'react';
import { Layout } from "./Layout";
import { Search, Heart, Activity, Apple, Brain, Dumbbell, Star, Bookmark, Share2, Clock, Users, ChevronDown, ChevronUp, Zap, Shield, AlertTriangle, TrendingUp, Eye, Calendar } from 'lucide-react';

const HealthLibrary = () => {
  const [activeSection, setActiveSection] = useState('conditions');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedCard, setExpandedCard] = useState<number | null>(null);
  const [savedItems, setSavedItems] = useState<number[]>([]);

  // Comprehensive health data with extensive information
  const healthData = {
    conditions: [
      {
        id: 1,
        title: 'Diabetes Mellitus',
        definition: 'A chronic metabolic disorder characterized by high blood sugar levels over a prolonged period.',
        causes: [
          'Type 1: Autoimmune destruction of pancreatic beta cells',
          'Type 2: Insulin resistance and progressive insulin deficiency',
          'Genetic predisposition',
          'Obesity and sedentary lifestyle',
          'Poor dietary habits high in processed foods'
        ],
        symptoms: [
          'Polyuria (excessive urination)',
          'Polydipsia (excessive thirst)',
          'Unexplained weight loss',
          'Fatigue and weakness',
          'Blurred vision',
          'Slow wound healing',
          'Frequent infections'
        ],
        treatments: [
          'Insulin therapy (Type 1)',
          'Oral hypoglycemic agents (Metformin, Sulfonylureas)',
          'GLP-1 receptor agonists',
          'Lifestyle modifications (diet and exercise)',
          'Continuous glucose monitoring',
          'Bariatric surgery for eligible patients'
        ],
        prevention: [
          'Maintain healthy body weight (BMI 18.5-24.9)',
          'Regular physical activity (150 mins/week)',
          'Balanced diet rich in fiber and whole grains',
          'Limit sugar-sweetened beverages',
          'Regular health screenings after age 45'
        ],
        severity: 'Chronic',
        riskFactors: [
          'Family history of diabetes',
          'Overweight or obesity',
          'Physical inactivity',
          'History of gestational diabetes',
          'Polycystic ovary syndrome',
          'High blood pressure'
        ],
        complications: [
          'Cardiovascular disease (heart attack, stroke)',
          'Diabetic neuropathy (nerve damage)',
          'Diabetic retinopathy (vision loss)',
          'Chronic kidney disease',
          'Foot ulcers and amputations',
          'Dental problems'
        ],
        icon: '🩸',
        color: 'from-red-500 to-rose-500',
        prevalence: '463 million people worldwide',
        trending: true,
        stats: {
          globalCases: '463M',
          annualDeaths: '4.2M',
          riskAge: '45+ years',
          preventionRate: '80%'
        }
      },
      {
        id: 2,
        title: 'Hypertension (High Blood Pressure)',
        definition: 'A condition where the force of blood against artery walls is consistently too high.',
        causes: [
          'Primary: Genetic and lifestyle factors (90-95% of cases)',
          'Secondary: Kidney disease, thyroid problems, sleep apnea',
          'High sodium intake',
          'Chronic stress',
          'Alcohol and tobacco use',
          'Lack of physical activity'
        ],
        symptoms: [
          'Often asymptomatic (silent killer)',
          'Severe headaches',
          'Nosebleeds',
          'Shortness of breath',
          'Visual changes',
          'Chest pain in advanced cases'
        ],
        treatments: [
          'ACE inhibitors (Lisinopril, Enalapril)',
          'Calcium channel blockers (Amlodipine)',
          'Diuretics (Hydrochlorothiazide)',
          'Beta-blockers (Metoprolol)',
          'Lifestyle modifications (DASH diet)',
          'Stress management techniques'
        ],
        prevention: [
          'Maintain healthy weight',
          'Reduce sodium intake (<2300mg/day)',
          'Regular aerobic exercise',
          'Limit alcohol consumption',
          'Manage stress through meditation/yoga',
          'Regular blood pressure monitoring'
        ],
        severity: 'Chronic',
        riskFactors: [
          'Age (risk increases after 45)',
          'Family history',
          'African descent',
          'High-sodium diet',
          'Sedentary lifestyle',
          'Chronic kidney disease'
        ],
        complications: [
          'Heart attack and heart failure',
          'Stroke and transient ischemic attack',
          'Aneurysm formation',
          'Kidney failure',
          'Vision loss',
          'Metabolic syndrome'
        ],
        icon: '💓',
        color: 'from-blue-500 to-cyan-500',
        prevalence: '1.28 billion adults worldwide',
        trending: true,
        stats: {
          globalCases: '1.28B',
          controlledCases: '42%',
          riskAge: '18+ years',
          preventionRate: '75%'
        }
      },
      {
        id: 3,
        title: 'Asthma',
        definition: 'A chronic inflammatory disease of the airways characterized by variable and recurring symptoms.',
        causes: [
          'Genetic predisposition',
          'Environmental allergens (pollen, dust mites)',
          'Respiratory infections',
          'Air pollution and irritants',
          'Exercise-induced bronchoconstriction',
          'Occupational exposures'
        ],
        symptoms: [
          'Wheezing and whistling sound when breathing',
          'Shortness of breath',
          'Chest tightness or pain',
          'Coughing, especially at night',
          'Difficulty sleeping due to breathing problems',
          'Rapid breathing'
        ],
        treatments: [
          'Inhaled corticosteroids (preventive)',
          'Short-acting beta agonists (rescue)',
          'Leukotriene modifiers (Montelukast)',
          'Biologic therapies for severe cases',
          'Allergy immunotherapy',
          'Bronchial thermoplasty'
        ],
        prevention: [
          'Identify and avoid triggers',
          'Use air purifiers and dust mite covers',
          'Regular medication adherence',
          'Annual flu vaccination',
          'Create asthma action plan',
          'Monitor peak flow regularly'
        ],
        severity: 'Chronic',
        riskFactors: [
          'Family history of asthma or allergies',
          'Childhood respiratory infections',
          'Exposure to tobacco smoke',
          'Obesity',
          'Occupational exposures',
          'Urban environment with high pollution'
        ],
        complications: [
          'Severe asthma attacks requiring hospitalization',
          'Permanent airway remodeling',
          'Sleep disturbances and fatigue',
          'Reduced ability to exercise',
          'Side effects from long-term medication use',
          'Anxiety and depression'
        ],
        icon: '🫁',
        color: 'from-green-500 to-emerald-500',
        prevalence: '262 million people affected globally',
        trending: false,
        stats: {
          globalCases: '262M',
          childCases: '6.2M',
          annualDeaths: '461,000',
          controlRate: '50%'
        }
      },
      {
        id: 4,
        title: 'Coronary Artery Disease',
        definition: 'The buildup of plaque in the coronary arteries that supply blood to the heart muscle.',
        causes: [
          'Atherosclerosis (plaque buildup)',
          'High cholesterol levels',
          'High blood pressure',
          'Smoking and tobacco use',
          'Diabetes mellitus',
          'Sedentary lifestyle'
        ],
        symptoms: [
          'Chest pain or discomfort (angina)',
          'Shortness of breath',
          'Fatigue with exertion',
          'Heart palpitations',
          'Pain radiating to arms, neck, or jaw',
          'Nausea or dizziness'
        ],
        treatments: [
          'Lifestyle modifications (diet, exercise)',
          'Cholesterol-lowering medications (statins)',
          'Antiplatelet therapy (Aspirin)',
          'Beta-blockers and ACE inhibitors',
          'Coronary angioplasty and stenting',
          'Coronary artery bypass surgery'
        ],
        prevention: [
          'Maintain healthy cholesterol levels',
          'Control blood pressure',
          'Avoid tobacco products',
          'Regular physical activity',
          'Healthy diet (Mediterranean diet)',
          'Manage stress and maintain healthy weight'
        ],
        severity: 'Chronic',
        riskFactors: [
          'Age (men >45, women >55)',
          'Family history of heart disease',
          'High LDL cholesterol',
          'Smoking history',
          'Diabetes',
          'Obesity and metabolic syndrome'
        ],
        complications: [
          'Heart attack (myocardial infarction)',
          'Heart failure',
          'Arrhythmias',
          'Sudden cardiac death',
          'Stroke',
          'Peripheral artery disease'
        ],
        icon: '❤️',
        color: 'from-rose-500 to-pink-500',
        prevalence: '110 million people worldwide',
        trending: true,
        stats: {
          globalCases: '110M',
          annualDeaths: '9.4M',
          riskAge: '45+ years',
          preventionRate: '80%'
        }
      }
    ],
    wellness: [
      {
        id: 1,
        title: 'Daily Exercise Routine',
        description: 'Comprehensive physical activity plan for overall health and wellness',
        benefits: [
          'Improves cardiovascular health and circulation',
          'Boosts mood through endorphin release',
          'Helps maintain healthy body weight',
          'Strengthens bones and prevents osteoporosis',
          'Improves sleep quality and duration',
          'Enhances cognitive function and memory',
          'Reduces risk of chronic diseases',
          'Improves balance and coordination'
        ],
        types: [
          'Aerobic: Running, swimming, cycling',
          'Strength training: Weight lifting, resistance bands',
          'Flexibility: Yoga, stretching, Pilates',
          'Balance: Tai chi, balance exercises',
          'High-intensity interval training (HIIT)'
        ],
        tips: [
          'Start with 10-15 minutes and gradually increase',
          'Mix different types of exercise throughout week',
          'Include warm-up and cool-down periods',
          'Stay hydrated before, during, and after',
          'Listen to your body and avoid overtraining',
          'Set realistic goals and track progress',
          'Find activities you enjoy for sustainability'
        ],
        icon: '🏃',
        color: 'from-orange-500 to-amber-500',
        duration: '150-300 mins weekly',
        difficulty: 'Beginner to Advanced',
        schedule: [
          'Monday: Cardio (30 mins)',
          'Tuesday: Strength training (45 mins)',
          'Wednesday: Active recovery (yoga/walking)',
          'Thursday: HIIT (20 mins)',
          'Friday: Strength training (45 mins)',
          'Saturday: Outdoor activity (60 mins)',
          'Sunday: Rest or light stretching'
        ]
      },
      {
        id: 2,
        title: 'Comprehensive Stress Management',
        description: 'Holistic approach to managing stress and promoting mental wellbeing',
        benefits: [
          'Lowers cortisol levels and blood pressure',
          'Improves sleep quality and immune function',
          'Enhances focus and productivity',
          'Reduces anxiety and depression symptoms',
          'Improves relationships and social connections',
          'Increases resilience to life challenges',
          'Promotes better decision-making'
        ],
        techniques: [
          'Mindfulness meditation (10-20 mins daily)',
          'Deep breathing exercises (4-7-8 technique)',
          'Progressive muscle relaxation',
          'Journaling and expressive writing',
          'Time management and prioritization',
          'Social support and connection',
          'Professional counseling when needed'
        ],
        tips: [
          'Practice mindfulness during daily activities',
          'Take regular breaks throughout workday',
          'Establish work-life boundaries',
          'Engage in hobbies and creative activities',
          'Maintain social connections',
          'Get adequate sleep and nutrition',
          'Learn to say no to unnecessary commitments'
        ],
        icon: '🧘',
        color: 'from-purple-500 to-pink-500',
        duration: '10-30 mins daily',
        difficulty: 'Beginner',
        resources: [
          'Headspace or Calm app for guided meditation',
          'Therapy or counseling services',
          'Stress management workshops',
          'Support groups',
          'Self-help books and podcasts'
        ]
      },
      {
        id: 3,
        title: 'Optimal Sleep Hygiene',
        description: 'Evidence-based practices for achieving restorative and consistent sleep',
        benefits: [
          'Enhances memory consolidation and learning',
          'Supports immune system function',
          'Regulates hormones and metabolism',
          'Improves mood and emotional regulation',
          'Promotes cellular repair and growth',
          'Reduces risk of chronic diseases',
          'Improves athletic performance and recovery'
        ],
        tips: [
          'Maintain consistent sleep-wake schedule (±30 mins)',
          'Create dark, quiet, and cool sleep environment (65-68°F)',
          'Avoid screens 1-2 hours before bedtime',
          'Limit caffeine after 2 PM and avoid heavy meals before bed',
          'Establish relaxing pre-sleep routine (reading, warm bath)',
          'Use bed only for sleep and intimacy',
          'Get morning sunlight exposure to regulate circadian rhythm'
        ],
        icon: '💤',
        color: 'from-indigo-500 to-blue-500',
        duration: '7-9 hours nightly',
        difficulty: 'Beginner',
        stages: [
          'Stage 1: Light sleep (5-10% of night)',
          'Stage 2: Deeper sleep (45-55% of night)',
          'Stage 3: Deep sleep (15-25% of night)',
          'REM sleep: Dreaming (20-25% of night)'
        ],
        supplements: [
          'Melatonin (short-term use for jet lag)',
          'Magnesium glycinate',
          'L-theanine',
          'Valerian root',
          'Chamomile tea'
        ]
      },
      {
        id: 4,
        title: 'Hydration Optimization',
        description: 'Strategic approach to maintaining optimal fluid balance for health',
        benefits: [
          'Supports kidney function and waste removal',
          'Maintains blood volume and pressure',
          'Regulates body temperature',
          'Lubricates joints and tissues',
          'Supports cognitive function and focus',
          'Improves skin health and appearance',
          'Enhances physical performance'
        ],
        tips: [
          'Drink 2-3 liters of water daily (individual needs vary)',
          'Carry reusable water bottle throughout day',
          'Drink water before feeling thirsty',
          'Monitor urine color (pale yellow indicates good hydration)',
          'Increase intake during exercise and hot weather',
          'Include water-rich foods (cucumber, watermelon)',
          'Limit diuretics like caffeine and alcohol'
        ],
        icon: '💧',
        color: 'from-cyan-500 to-blue-500',
        duration: 'Throughout day',
        difficulty: 'Beginner',
        signs: {
          adequate: 'Clear or pale yellow urine, moist mouth',
          dehydration: 'Dark urine, dry mouth, headache, fatigue'
        },
        electrolytes: [
          'Sodium: Maintains fluid balance',
          'Potassium: Muscle and nerve function',
          'Magnesium: Energy production',
          'Calcium: Muscle contraction'
        ]
      }
    ],
    nutrition: [
      {
        id: 1,
        title: 'Mediterranean Diet',
        description: 'Evidence-based eating pattern inspired by traditional diets of Mediterranean countries',
        tips: [
          'Emphasize fruits, vegetables, whole grains, and legumes',
          'Use olive oil as primary fat source',
          'Include fatty fish 2-3 times per week',
          'Moderate dairy consumption (yogurt, cheese)',
          'Limit red meat to few times per month',
          'Enjoy nuts and seeds as snacks',
          'Use herbs and spices instead of salt'
        ],
        foodGroups: [
          'Fruits: 2-3 servings daily',
          'Vegetables: 4-6 servings daily',
          'Whole grains: 3-5 servings daily',
          'Legumes: 3-4 servings weekly',
          'Fish: 2-3 servings weekly',
          'Poultry: Moderate consumption',
          'Red wine: Optional, 1 glass daily with meals'
        ],
        benefits: [
          'Reduces cardiovascular disease risk by 30%',
          'Lowers incidence of type 2 diabetes',
          'Supports brain health and cognitive function',
          'Promotes healthy weight management',
          'Reduces inflammation markers',
          'Improves gut microbiome diversity',
          'Extends lifespan and healthspan'
        ],
        icon: '🥗',
        color: 'from-green-500 to-emerald-500',
        calories: '2000-2500 daily',
        trending: true,
        research: [
          'PREDIMED study: 30% reduction in cardiovascular events',
          'Nurses Health Study: Reduced cognitive decline',
          'Lyon Diet Heart Study: 70% reduction in cardiac deaths'
        ]
      },
      {
        id: 2,
        title: 'Anti-Inflammatory Eating',
        description: 'Dietary approach focused on reducing chronic inflammation in the body',
        tips: [
          'Increase omega-3 fatty acids (fatty fish, flaxseeds)',
          'Include colorful fruits and vegetables (antioxidants)',
          'Choose whole grains over refined carbohydrates',
          'Use herbs and spices (turmeric, ginger, garlic)',
          'Limit processed foods and added sugars',
          'Include fermented foods for gut health',
          'Stay hydrated with water and herbal teas'
        ],
        recommendedFoods: [
          'Fatty fish: Salmon, mackerel, sardines',
          'Berries: Blueberries, strawberries, raspberries',
          'Leafy greens: Spinach, kale, collards',
          'Nuts and seeds: Walnuts, chia seeds, flaxseeds',
          'Olive oil and avocados',
          'Turmeric, ginger, and green tea',
          'Dark chocolate (70%+ cocoa)'
        ],
        benefits: [
          'Reduces risk of chronic diseases',
          'Improves joint health and mobility',
          'Supports immune system function',
          'Enhances skin health and appearance',
          'Reduces pain and stiffness',
          'Improves gut health and digestion',
          'Supports mental health and mood'
        ],
        icon: '🌿',
        color: 'from-yellow-500 to-amber-500',
        calories: '1800-2200 daily',
        trending: true,
        avoid: [
          'Processed meats and fried foods',
          'Sugar-sweetened beverages',
          'Refined carbohydrates',
          'Trans fats and processed oils',
          'Excessive alcohol consumption'
        ]
      }
    ],
    fitness: [
      {
        id: 1,
        title: 'Functional Strength Training',
        description: 'Exercise approach focusing on movements that mimic real-life activities',
        benefits: [
          'Improves daily living activities',
          'Enhances balance and coordination',
          'Reduces risk of injury',
          'Increases metabolic rate',
          'Improves posture and body alignment',
          'Enhances sports performance',
          'Supports bone density'
        ],
        exercises: [
          'Squats and lunges (lower body strength)',
          'Push-ups and planks (core stability)',
          'Deadlifts (posterior chain development)',
          'Farmer carries (grip strength and posture)',
          'Step-ups (stair climbing simulation)',
          'Medicine ball throws (power development)',
          'TRX rows (upper back strength)'
        ],
        tips: [
          'Focus on proper form over heavy weights',
          'Incorporate multi-joint movements',
          'Progress gradually in intensity and complexity',
          'Include balance and stability challenges',
          'Work in multiple planes of movement',
          'Allow adequate recovery between sessions',
          'Listen to your body and adjust as needed'
        ],
        icon: '💪',
        color: 'from-orange-500 to-red-500',
        duration: '30-60 minutes',
        difficulty: 'Intermediate',
        programming: [
          'Frequency: 2-4 times weekly',
          'Sets: 3-5 per exercise',
          'Reps: 8-15 depending on goals',
          'Rest: 60-90 seconds between sets',
          'Progression: Increase weight or complexity every 4-6 weeks'
        ]
      }
    ],
    mental: [
      {
        id: 1,
        title: 'Cognitive Behavioral Techniques',
        description: 'Evidence-based psychological approach for managing thoughts, emotions, and behaviors',
        symptoms: [
          'Negative automatic thoughts',
          'Cognitive distortions (all-or-nothing thinking)',
          'Emotional dysregulation',
          'Avoidance behaviors',
          'Rumination and worry',
          'Perfectionism and self-criticism'
        ],
        copingStrategies: [
          'Thought records and cognitive restructuring',
          'Behavioral activation and activity scheduling',
          'Exposure therapy for fears and phobias',
          'Mindfulness and acceptance techniques',
          'Problem-solving skills training',
          'Assertiveness and communication training'
        ],
        whenToSeekHelp: [
          'Symptoms persist for more than 2 weeks',
          'Interferes with work or relationships',
          'Causes significant distress',
          'Leads to substance use or self-harm',
          'Physical symptoms develop (sleep, appetite changes)',
          'Previous self-help attempts unsuccessful'
        ],
        icon: '🧠',
        color: 'from-blue-500 to-indigo-500',
        prevalence: '1 in 5 adults experience mental illness',
        trending: true,
        techniques: [
          'ABCDE model: Activating event, Beliefs, Consequences, Disputation, Effective new belief',
          'Behavioral experiments to test beliefs',
          'Graded exposure for anxiety disorders',
          'Pleasant activity scheduling for depression',
          'Mindfulness-based cognitive therapy'
        ]
      }
    ]
  };

  const toggleExpand = (id: number) => {
    setExpandedCard(expandedCard === id ? null : id);
  };

  const toggleSaveItem = (id: number) => {
    setSavedItems(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  const filteredData = (data: any[]) => {
    if (!searchTerm) return data;
    return data.filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.definition && item.definition.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (item.description && item.description.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  };

  const sectionIcons = {
    conditions: '🏥',
    wellness: '🌟',
    nutrition: '🍎',
    fitness: '💪',
    mental: '🧠'
  };

  const sectionColors = {
    conditions: 'from-red-500 to-rose-500',
    wellness: 'from-purple-500 to-pink-500',
    nutrition: 'from-green-500 to-emerald-500',
    fitness: 'from-orange-500 to-amber-500',
    mental: 'from-blue-500 to-cyan-500'
  };

  const renderSection = () => {
    const sectionData = healthData[activeSection as keyof typeof healthData];
    const filteredSectionData = filteredData(sectionData);

    if (filteredSectionData.length === 0) {
      return (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-2xl font-bold text-gray-600 mb-2">No results found</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            We couldn't find any matches for "{searchTerm}". Try a different search term or browse our categories.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-8 mt-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className={`text-3xl p-3 rounded-2xl bg-gradient-to-r ${sectionColors[activeSection as keyof typeof sectionColors]}`}>
              {sectionIcons[activeSection as keyof typeof sectionIcons]}
            </div>
            <div>
              <h2 className="text-3xl font-black text-gray-900 capitalize">
                {activeSection.replace('-', ' ')} Library
              </h2>
              <p className="text-gray-600 mt-1">
                {filteredSectionData.length} {filteredSectionData.length === 1 ? 'item' : 'items'} found
              </p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {filteredSectionData.map(item => (
            <div 
              key={item.id} 
              className={`group bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 overflow-hidden border border-white/50 ${
                expandedCard === item.id ? 'ring-2 ring-blue-500 scale-105' : 'hover:scale-105'
              }`}
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-r ${item.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
                <div className="relative">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl">{item.icon}</div>
                      <div>
                        <h3 className="text-xl font-black">{item.title}</h3>
                        <p className="text-white/80 text-sm mt-1">
                          {item.definition || item.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.trending && (
                        <span className="bg-white/20 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                          <Zap className="h-3 w-3" />
                          Trending
                        </span>
                      )}
                      <button 
                        onClick={() => toggleSaveItem(item.id)}
                        className={`p-2 rounded-xl transition-all duration-300 ${
                          savedItems.includes(item.id) 
                            ? 'bg-white/20 text-yellow-300' 
                            : 'bg-white/10 hover:bg-white/20 text-white'
                        }`}
                      >
                        <Bookmark 
                          className="h-4 w-4" 
                          fill={savedItems.includes(item.id) ? "currentColor" : "none"} 
                        />
                      </button>
                    </div>
                  </div>

                  {/* Stats Row */}
                  <div className="flex items-center gap-4 text-white/80 text-sm">
                    {item.prevalence && (
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{item.prevalence}</span>
                      </div>
                    )}
                    {item.duration && (
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{item.duration}</span>
                      </div>
                    )}
                    {item.difficulty && (
                      <div className="flex items-center gap-1">
                        <Activity className="h-4 w-4" />
                        <span>{item.difficulty}</span>
                      </div>
                    )}
                    {item.stats && (
                      <div className="flex items-center gap-1">
                        <TrendingUp className="h-4 w-4" />
                        <span>{item.stats.globalCases} cases</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                {expandedCard === item.id ? (
                  <div className="space-y-6 animate-in fade-in-50 duration-300">
                    {/* Detailed Statistics */}
                    {item.stats && (
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-gray-50 rounded-2xl">
                        {Object.entries(item.stats).map(([key, value]) => (
                          <div key={key} className="text-center">
                            <div className="text-lg font-bold text-gray-900">{String(value)}</div>
                            <div className="text-xs text-gray-600 capitalize">{key.replace(/([A-Z])/g, ' $1')}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Detailed Information Grid */}
                    <div className="grid md:grid-cols-2 gap-6">
                      {item.causes && (
                        <div className="space-y-3">
                          <h4 className="font-bold text-gray-800 flex items-center gap-2">
                            <AlertTriangle className="h-4 w-4 text-orange-500" />
                            Causes & Risk Factors
                          </h4>
                          <ul className="space-y-2">
                            {item.causes.map((cause: string, i: number) => (
                              <li key={i} className="flex items-center gap-2 text-gray-600">
                                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                                {cause}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      
                      {item.symptoms && (
                        <div className="space-y-3">
                          <h4 className="font-bold text-gray-800 flex items-center gap-2">
                            <Activity className="h-4 w-4 text-red-500" />
                            Symptoms & Signs
                          </h4>
                          <ul className="space-y-2">
                            {item.symptoms.map((symptom: string, i: number) => (
                              <li key={i} className="flex items-center gap-2 text-gray-600">
                                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                                {symptom}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* Treatments & Management */}
                    {item.treatments && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-gray-800 flex items-center gap-2">
                          <Shield className="h-4 w-4 text-green-500" />
                          Treatments & Management
                        </h4>
                        <div className="grid md:grid-cols-2 gap-3">
                          {item.treatments.map((treatment: string, i: number) => (
                            <div key={i} className="bg-green-50 text-green-700 px-3 py-2 rounded-xl text-sm">
                              {treatment}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Prevention Strategies */}
                    {item.prevention && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-gray-800 flex items-center gap-2">
                          <Star className="h-4 w-4 text-yellow-500" />
                          Prevention Strategies
                        </h4>
                        <div className="grid md:grid-cols-2 gap-3">
                          {item.prevention.map((strategy: string, i: number) => (
                            <div key={i} className="bg-yellow-50 text-yellow-700 px-3 py-2 rounded-xl text-sm">
                              {strategy}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Benefits & Research */}
                    {item.benefits && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-gray-800">🎯 Key Benefits & Outcomes</h4>
                        <ul className="space-y-2">
                          {item.benefits.map((benefit: string, i: number) => (
                            <li key={i} className="flex items-center gap-3 text-gray-600 p-3 bg-blue-50 rounded-xl">
                              <div className="flex-shrink-0 w-6 h-6 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                                {i + 1}
                              </div>
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Schedule & Programming */}
                    {item.schedule && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-gray-800 flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-purple-500" />
                          Weekly Schedule
                        </h4>
                        <div className="grid gap-2">
                          {item.schedule.map((day: string, i: number) => (
                            <div key={i} className="flex items-center gap-3 p-2 bg-purple-50 rounded-lg">
                              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                              <span className="text-gray-700">{day}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Complications & Warnings */}
                    {item.complications && (
                      <div className="space-y-3">
                        <h4 className="font-bold text-red-600">⚠️ Potential Complications</h4>
                        <ul className="space-y-2">
                          {item.complications.map((complication: string, i: number) => (
                            <li key={i} className="flex items-center gap-2 text-gray-600">
                              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                              {complication}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <button 
                        onClick={() => toggleExpand(item.id)}
                        className="text-blue-600 hover:text-blue-700 font-medium flex items-center gap-2"
                      >
                        <ChevronUp className="h-4 w-4" />
                        Show Less
                      </button>
                      <div className="flex items-center gap-4">
                        <button className="flex items-center gap-2 text-gray-500 hover:text-gray-700">
                          <Share2 className="h-4 w-4" />
                          Share
                        </button>
                        <button className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white px-4 py-2 rounded-xl font-medium hover:shadow-lg transition-all duration-300">
                          Save to Health Plan
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Preview Information */}
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      {item.causes && item.causes.slice(0, 2).map((cause: string, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full"></div>
                          <span className="truncate">{cause}</span>
                        </div>
                      ))}
                      {item.benefits && item.benefits.slice(0, 2).map((benefit: string, i: number) => (
                        <div key={i} className="flex items-center gap-2 text-gray-600">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                          <span className="truncate">{benefit}</span>
                        </div>
                      ))}
                    </div>

                    <button 
                      onClick={() => toggleExpand(item.id)}
                      className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 group"
                    >
                      Learn More
                      <ChevronDown className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
        {/* Enhanced Hero Section */}
        <div className="relative bg-gradient-to-r from-blue-600 via-purple-600 to-emerald-600 text-white py-20 mt-6">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute top-0 left-0 w-72 h-72 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>
          
          <div className="relative container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-2xl px-4 py-2 mb-6 border border-white/30">
                <Heart className="h-4 w-4" />
                <span className="text-sm font-medium">Trusted Medical Information</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                Health & Wellness <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">Library</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
                Comprehensive, evidence-based health information to empower your wellness journey
              </p>
              
              {/* Enhanced Search Bar */}
              <div className="relative max-w-2xl mx-auto group">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-emerald-600 rounded-2xl blur-md opacity-30 group-hover:opacity-40 transition-opacity"></div>
                <div className="relative bg-white/10 backdrop-blur-sm rounded-2xl p-2 border border-white/20">
                  <div className="flex items-center">
                    <Search className="ml-4 text-white/60 flex-shrink-0" size={24} />
                    <input
                      type="text"
                      placeholder="Search conditions, wellness tips, nutrition advice..."
                      className="w-full pl-4 pr-6 py-4 bg-transparent border-none focus:ring-0 text-white placeholder-white/60 text-lg outline-none"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 max-w-2xl mx-auto">
                {[
                  { number: "500+", label: "Health Topics" },
                  { number: "100%", label: "Evidence-Based" },
                  { number: "24/7", label: "Accessible" },
                  { number: "Free", label: "Forever" }
                ].map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold mb-1">{stat.number}</div>
                    <div className="text-white/80 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-12 -mt-8 relative z-10">
          {/* Enhanced Navigation Tabs */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-2 mb-8 border border-white/50">
            <div className="flex overflow-x-auto">
              {Object.entries(sectionIcons).map(([section, icon]) => (
                <button
                  key={section}
                  className={`flex-1 min-w-max px-6 py-4 font-bold text-sm md:text-base transition-all duration-300 rounded-2xl flex items-center justify-center gap-3 ${
                    activeSection === section
                      ? `text-white bg-gradient-to-r ${sectionColors[section as keyof typeof sectionColors]} shadow-lg scale-105`
                      : 'text-gray-500 hover:text-gray-700 hover:bg-white'
                  }`}
                  onClick={() => setActiveSection(section)}
                >
                  <span className="text-xl">{icon}</span>
                  {section.split(' ').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Content Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-white/50 p-8">
            {renderSection()}
          </div>

          {/* Enhanced Quick Links Section */}
          <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white">
            <h3 className="text-2xl font-black mb-6 flex items-center gap-3">
              <Zap className="h-6 w-6" />
              Quick Health Resources
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                <h4 className="font-bold text-lg mb-4">🚨 Emergency Contacts</h4>
                <ul className="space-y-3">
                  <li className="flex justify-between items-center">
                    <span>Suicide Prevention</span>
                    <code className="bg-white/20 px-2 py-1 rounded text-sm">988</code>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Poison Control</span>
                    <code className="bg-white/20 px-2 py-1 rounded text-sm">1-800-222-1222</code>
                  </li>
                  <li className="flex justify-between items-center">
                    <span>Crisis Text Line</span>
                    <code className="bg-white/20 px-2 py-1 rounded text-sm">Text HOME to 741741</code>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                <h4 className="font-bold text-lg mb-4">📊 Health Tools</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-xl cursor-pointer">
                    <Activity className="h-5 w-5" />
                    <span>BMI Calculator</span>
                  </li>
                  <li className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-xl cursor-pointer">
                    <Apple className="h-5 w-5" />
                    <span>Calorie Tracker</span>
                  </li>
                  <li className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-xl cursor-pointer">
                    <Heart className="h-5 w-5" />
                    <span>Heart Rate Monitor</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20">
                <h4 className="font-bold text-lg mb-4">📱 Recommended Apps</h4>
                <ul className="space-y-3">
                  <li className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-xl cursor-pointer">
                    <span>🥗 MyFitnessPal</span>
                    <span className="text-white/60 text-sm">Nutrition</span>
                  </li>
                  <li className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-xl cursor-pointer">
                    <span>🧠 Headspace</span>
                    <span className="text-white/60 text-sm">Meditation</span>
                  </li>
                  <li className="flex items-center gap-3 p-2 hover:bg-white/10 rounded-xl cursor-pointer">
                    <span>💪 Nike Training</span>
                    <span className="text-white/60 text-sm">Fitness</span>
                  </li>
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