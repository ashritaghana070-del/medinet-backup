import { 
  Heart, 
  Brain, 
  Bone, 
  Baby, 
  Stethoscope, 
  Eye, 
  Users, 
  Activity, 
  Smile,

  Microscope,
  Syringe,

  Ear,

 
  Pill,
  Thermometer,
  BrainCircuit,
  HeartPulse,
  BoneIcon,
  BabyIcon,
  EyeIcon,
  UserCheck,
  ActivityIcon,
  SmileIcon
} from "lucide-react";

// Enhanced interface for specialties
export interface Specialty {
  id: string;
  title: string;
  description: string;
  slug: string;
  icon: any;
  fullDescription: string;
  color: string;
  gradient: string;
  stats: {
    doctors: number;
    satisfaction: number;
    avgWaitTime: string;
  };
  commonConditions: string[];
  popularTreatments: string[];
}

// Enhanced interface for doctors
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtySlug: string;
  rating: number;
  reviewCount: number;
  hospital: string;
  experience: string;
  image: string;
  availability: string;
  location: string;
  education: string;
  about: string;
  consultationFee: number;
  languages: string[];
  // Enhanced fields
  verified: boolean;
  responseTime: string;
  satisfactionRate: number;
  totalPatients: number;
  averageWaitTime: string;
  availabilityType: 'online' | 'physical' | 'both';
  nextAvailableSlot: string;
  educations: {
    degree: string;
    institution: string;
    year: string;
  }[];
  certifications: {
    name: string;
    issuingOrganization: string;
    year: string;
  }[];
  awards: string[];
  specialties: string[];
  procedures: string[];
  reviews: {
    id: string;
    patientName: string;
    rating: number;
    date: string;
    comment: string;
    helpful: number;
  }[];
}

export const specialties: Specialty[] = [
  {
    id: "cardiology",
    title: "Cardiology",
    description: "Heart care specialists",
    slug: "cardiology",
    icon: HeartPulse,
    fullDescription: "Comprehensive cardiovascular care including diagnosis and treatment of heart conditions, arrhythmias, vascular diseases, and preventive cardiology with state-of-the-art diagnostic tools.",
    color: "text-red-500",
    gradient: "from-red-500 to-pink-600",
    stats: {
      doctors: 45,
      satisfaction: 96,
      avgWaitTime: "2-3 days"
    },
    commonConditions: [
      "Coronary Artery Disease",
      "Heart Failure",
      "Arrhythmias",
      "Hypertension",
      "Valvular Heart Disease"
    ],
    popularTreatments: [
      "Cardiac Catheterization",
      "Angioplasty & Stenting",
      "Pacemaker Implantation",
      "Echocardiography",
      "Stress Testing"
    ]
  },
  {
    id: "neurology",
    title: "Neurology", 
    description: "Brain & nervous system",
    slug: "neurology",
    icon: BrainCircuit,
    fullDescription: "Expert care for neurological disorders including stroke, epilepsy, Parkinson's disease, Alzheimer's, migraines, and comprehensive brain and nervous system diagnostics.",
    color: "text-purple-500",
    gradient: "from-purple-500 to-indigo-600",
    stats: {
      doctors: 38,
      satisfaction: 94,
      avgWaitTime: "3-5 days"
    },
    commonConditions: [
      "Stroke",
      "Epilepsy",
      "Parkinson's Disease",
      "Multiple Sclerosis",
      "Migraines"
    ],
    popularTreatments: [
      "EEG Monitoring",
      "EMG/Nerve Conduction",
      "Botulinum Toxin Therapy",
      "Deep Brain Stimulation",
      "Neurological Rehabilitation"
    ]
  },
  {
    id: "orthopedics",
    title: "Orthopedics",
    description: "Bones & joints care",
    slug: "orthopedics", 
    icon: BoneIcon,
    fullDescription: "Specialized treatment for musculoskeletal conditions, sports injuries, joint replacements, arthritis, fractures, and spine disorders using advanced surgical and non-surgical approaches.",
    color: "text-blue-500",
    gradient: "from-blue-500 to-cyan-600",
    stats: {
      doctors: 52,
      satisfaction: 95,
      avgWaitTime: "1-2 days"
    },
    commonConditions: [
      "Osteoarthritis",
      "Sports Injuries",
      "Spinal Disorders",
      "Fractures",
      "Tendonitis"
    ],
    popularTreatments: [
      "Joint Replacement",
      "Arthroscopic Surgery",
      "Spinal Fusion",
      "Fracture Repair",
      "Physical Therapy"
    ]
  },
  {
    id: "pediatrics",
    title: "Pediatrics",
    description: "Child healthcare",
    slug: "pediatrics",
    icon: BabyIcon,
    fullDescription: "Comprehensive healthcare services for infants, children, and adolescents including preventive care, vaccinations, developmental assessments, and treatment of childhood diseases.",
    color: "text-pink-500",
    gradient: "from-pink-500 to-rose-600",
    stats: {
      doctors: 67,
      satisfaction: 98,
      avgWaitTime: "Same day"
    },
    commonConditions: [
      "Childhood Infections",
      "Asthma & Allergies",
      "Developmental Disorders",
      "Nutrition Issues",
      "Growth Concerns"
    ],
    popularTreatments: [
      "Vaccinations",
      "Well-child Checkups",
      "Developmental Screening",
      "Asthma Management",
      "Nutrition Counseling"
    ]
  },
  {
    id: "dermatology",
    title: "Dermatology",
    description: "Skin & cosmetic care",
    slug: "dermatology",
    icon: ActivityIcon,
    fullDescription: "Expert care for skin, hair, and nail conditions including acne, eczema, psoriasis, skin cancer screening, cosmetic procedures, and advanced dermatological treatments.",
    color: "text-orange-500",
    gradient: "from-orange-500 to-amber-600",
    stats: {
      doctors: 41,
      satisfaction: 93,
      avgWaitTime: "2-4 days"
    },
    commonConditions: [
      "Acne",
      "Eczema & Psoriasis",
      "Skin Cancer",
      "Rosacea",
      "Hair Loss"
    ],
    popularTreatments: [
      "Skin Cancer Screening",
      "Laser Therapy",
      "Chemical Peels",
      "Botox & Fillers",
      "Mohs Surgery"
    ]
  },
  {
    id: "gynecology",
    title: "Gynecology",
    description: "Women's health",
    slug: "gynecology",
    icon: UserCheck,
    fullDescription: "Comprehensive women's healthcare including routine exams, reproductive health, pregnancy care, menopause management, gynecological surgery, and preventive screenings.",
    color: "text-green-500",
    gradient: "from-green-500 to-emerald-600",
    stats: {
      doctors: 58,
      satisfaction: 96,
      avgWaitTime: "1-3 days"
    },
    commonConditions: [
      "PCOS",
      "Endometriosis",
      "Menstrual Disorders",
      "Menopause Symptoms",
      "Reproductive Issues"
    ],
    popularTreatments: [
      "Pap Smears",
      "Birth Control Management",
      "Minimally Invasive Surgery",
      "Fertility Treatments",
      "Menopause Therapy"
    ]
  },
  {
    id: "oncology",
    title: "Oncology",
    description: "Cancer treatment",
    slug: "oncology",
    icon: Microscope,
    fullDescription: "Advanced cancer care including diagnosis, chemotherapy, radiation therapy, immunotherapy, targeted therapy, and comprehensive cancer treatment planning with multidisciplinary approach.",
    color: "text-gray-600",
    gradient: "from-gray-600 to-slate-700",
    stats: {
      doctors: 36,
      satisfaction: 92,
      avgWaitTime: "1-2 days"
    },
    commonConditions: [
      "Breast Cancer",
      "Lung Cancer",
      "Prostate Cancer",
      "Colorectal Cancer",
      "Blood Cancers"
    ],
    popularTreatments: [
      "Chemotherapy",
      "Radiation Therapy",
      "Immunotherapy",
      "Targeted Therapy",
      "Palliative Care"
    ]
  },
  {
    id: "ophthalmology",
    title: "Ophthalmology",
    description: "Eye care & surgery",
    slug: "ophthalmology",
    icon: EyeIcon,
    fullDescription: "Complete eye care services including vision correction, cataract surgery, glaucoma treatment, retinal care, corneal diseases, and advanced ophthalmic surgical procedures.",
    color: "text-cyan-500",
    gradient: "from-cyan-500 to-blue-600",
    stats: {
      doctors: 44,
      satisfaction: 95,
      avgWaitTime: "3-7 days"
    },
    commonConditions: [
      "Cataracts",
      "Glaucoma",
      "Macular Degeneration",
      "Diabetic Retinopathy",
      "Refractive Errors"
    ],
    popularTreatments: [
      "Cataract Surgery",
      "LASIK & PRK",
      "Glaucoma Surgery",
      "Retinal Procedures",
      "Corneal Transplants"
    ]
  },
  {
    id: "psychology",
    title: "Psychology",
    description: "Mental wellness",
    slug: "psychology",
    icon: Brain,
    fullDescription: "Mental health services including therapy, counseling, psychological assessments, cognitive behavioral therapy, and treatment of anxiety, depression, trauma, and relationship issues.",
    color: "text-indigo-500",
    gradient: "from-indigo-500 to-violet-600",
    stats: {
      doctors: 63,
      satisfaction: 91,
      avgWaitTime: "1-2 weeks"
    },
    commonConditions: [
      "Anxiety Disorders",
      "Depression",
      "PTSD",
      "OCD",
      "Relationship Issues"
    ],
    popularTreatments: [
      "Cognitive Behavioral Therapy",
      "Psychoanalysis",
      "Mindfulness Therapy",
      "Couples Counseling",
      "Psychological Testing"
    ]
  },
  {
    id: "dentistry",
    title: "Dentistry",
    description: "Dental & oral care",
    slug: "dentistry",
    icon: SmileIcon,
    fullDescription: "Comprehensive dental services including preventive care, restorative dentistry, oral surgery, cosmetic dentistry, orthodontics, and advanced dental implant procedures.",
    color: "text-teal-500",
    gradient: "from-teal-500 to-green-600",
    stats: {
      doctors: 72,
      satisfaction: 97,
      avgWaitTime: "Same day"
    },
    commonConditions: [
      "Dental Caries",
      "Gum Disease",
      "Tooth Loss",
      "Malocclusion",
      "Oral Infections"
    ],
    popularTreatments: [
      "Teeth Whitening",
      "Dental Implants",
      "Root Canal Therapy",
      "Orthodontics",
      "Oral Surgery"
    ]
  },
  {
    id: "ent",
    title: "ENT",
    description: "Ear, Nose & Throat",
    slug: "ent",
    icon: Ear,
    fullDescription: "Comprehensive care for ear, nose, and throat disorders including hearing loss, sinus issues, voice disorders, and head and neck conditions with advanced surgical options.",
    color: "text-yellow-500",
    gradient: "from-yellow-500 to-orange-600",
    stats: {
      doctors: 39,
      satisfaction: 94,
      avgWaitTime: "2-4 days"
    },
    commonConditions: [
      "Hearing Loss",
      "Sinusitis",
      "Tonsillitis",
      "Voice Disorders",
      "Sleep Apnea"
    ],
    popularTreatments: [
      "Hearing Tests",
      "Endoscopic Sinus Surgery",
      "Tonsillectomy",
      "Voice Therapy",
      "Sleep Studies"
    ]
  },
  {
    id: "gastroenterology",
    title: "Gastroenterology",
    description: "Digestive health",
    slug: "gastroenterology",
    icon: HeartPulse,
    fullDescription: "Specialized care for digestive system disorders including liver diseases, inflammatory bowel disease, gastrointestinal cancers, and advanced endoscopic procedures.",
    color: "text-lime-500",
    gradient: "from-lime-500 to-green-600",
    stats: {
      doctors: 47,
      satisfaction: 93,
      avgWaitTime: "3-5 days"
    },
    commonConditions: [
      "GERD",
      "Irritable Bowel Syndrome",
      "Inflammatory Bowel Disease",
      "Liver Disease",
      "Pancreatic Disorders"
    ],
    popularTreatments: [
      "Colonoscopy",
      "Endoscopy",
      "Liver Biopsy",
      "Capsule Endoscopy",
      "ERCP"
    ]
  }
];

// Helper function to generate enhanced doctor data
const createEnhancedDoctor = (baseDoctor: any): Doctor => ({
  ...baseDoctor,
  verified: Math.random() > 0.2, // 80% verified
  responseTime: `${Math.floor(Math.random() * 4) + 1} hours`,
  satisfactionRate: 85 + Math.floor(Math.random() * 15),
  totalPatients: 500 + Math.floor(Math.random() * 2000),
  averageWaitTime: `${Math.floor(Math.random() * 7) + 1} days`,
  availabilityType: ['online', 'physical', 'both'][Math.floor(Math.random() * 3)] as 'online' | 'physical' | 'both',
  nextAvailableSlot: ['Today 2:00 PM', 'Tomorrow 10:00 AM', 'Next Monday 3:30 PM'][Math.floor(Math.random() * 3)],
  educations: [
    {
      degree: "MD Medicine",
      institution: `${baseDoctor.hospital} Medical School`,
      year: `${new Date().getFullYear() - parseInt(baseDoctor.experience) - 4}`
    },
    {
      degree: "Residency Program",
      institution: `${baseDoctor.specialty} Residency`,
      year: `${new Date().getFullYear() - parseInt(baseDoctor.experience)}`
    }
  ],
  certifications: [
    {
      name: `Board Certified ${baseDoctor.specialty}`,
      issuingOrganization: "American Board of Medical Specialties",
      year: `${new Date().getFullYear() - parseInt(baseDoctor.experience) + 2}`
    }
  ],
  awards: [
    "Top Doctor Award",
    "Patient Choice Award",
    "Excellence in Healthcare"
  ].slice(0, Math.floor(Math.random() * 3) + 1),
  specialties: [baseDoctor.specialty, "General Medicine"],
  procedures: specialties.find(s => s.id === baseDoctor.specialtySlug)?.popularTreatments.slice(0, 3) || [],
  reviews: Array.from({ length: Math.min(baseDoctor.reviewCount, 5) }, (_, i) => ({
    id: `review-${i}`,
    patientName: `Patient ${i + 1}`,
    rating: 4 + Math.random(),
    date: `${Math.floor(Math.random() * 12) + 1} months ago`,
    comment: `Excellent care from Dr. ${baseDoctor.name.split(' ')[1]}. Very professional and knowledgeable.`,
    helpful: Math.floor(Math.random() * 50)
  }))
});

export const doctors: Doctor[] = [
  // ... (your original doctor data)
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    specialty: "Cardiology",
    specialtySlug: "cardiology",
    rating: 4.9,
    reviewCount: 128,
    hospital: "City Medical Center",
    experience: "15 years",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
    availability: "Available today",
    location: "Downtown",
    education: "MD from Harvard Medical School",
    about: "Dr. Johnson is a board-certified cardiologist with expertise in interventional cardiology and heart failure management. She has published numerous research papers on cardiovascular health.",
    consultationFee: 200,
    languages: ["English", "Spanish"]
  },
  {
    id: "2", 
    name: "Dr. Michael Chen",
    specialty: "Neurology",
    specialtySlug: "neurology",
    rating: 4.8,
    reviewCount: 96,
    hospital: "Regional Medical Center",
    experience: "12 years",
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
    availability: "Available tomorrow", 
    location: "Midtown",
    education: "MD from Johns Hopkins University",
    about: "Dr. Chen specializes in stroke care and neurological disorders with a focus on patient-centered treatment approaches and innovative therapies.",
    consultationFee: 180,
    languages: ["English", "Mandarin"]
  },
  {
    id: "3",
    name: "Dr. Olivia Martinez",
    specialty: "Dermatology",
    specialtySlug: "dermatology",
    rating: 4.7,
    reviewCount: 84,
    hospital: "Dermacare Clinic",
    experience: "10 years",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&h=300&fit=crop&crop=face",
    availability: "Available today",
    location: "Uptown",
    education: "MD from Stanford University",
    about: "Expert in cosmetic dermatology and skin cancer prevention.",
    consultationFee: 150,
    languages: ["English"]
},
{
    id: "4",
    name: "Dr. Ethan Walker",
    specialty: "Orthopedics",
    specialtySlug: "orthopedics",
    rating: 4.8,
    reviewCount: 110,
    hospital: "OrthoPlus Center",
    experience: "14 years",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
    availability: "Available tomorrow",
    location: "Downtown",
    education: "MD from Duke University",
    about: "Specializes in sports injuries and joint reconstruction.",
    consultationFee: 220,
    languages: ["English"]
},
{
    id: "5",
    name: "Dr. Hannah Lee",
    specialty: "Pediatrics",
    specialtySlug: "pediatrics",
    rating: 4.9,
    reviewCount: 140,
    hospital: "Children's Health Center",
    experience: "9 years",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&h=300&fit=crop&crop=face",
    availability: "Available today",
    location: "Midtown",
    education: "MD from University of California, San Francisco",
    about: "Child wellness expert focusing on preventive care and early development.",
    consultationFee: 130,
    languages: ["English", "Korean"]
},
{
    id: "6",
    name: "Dr. David Patel",
    specialty: "Endocrinology",
    specialtySlug: "endocrinology",
    rating: 4.6,
    reviewCount: 77,
    hospital: "Metabolic Care Center",
    experience: "11 years",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&h=300&fit=crop&crop=face",
    availability: "Available this week",
    location: "Westside",
    education: "MD from Yale School of Medicine",
    about: "Specializes in diabetes and hormonal disorders.",
    consultationFee: 190,
    languages: ["English", "Hindi"]
},
{
    id: "7",
    name: "Dr. Sophia Nguyen",
    specialty: "Ophthalmology",
    specialtySlug: "ophthalmology",
    rating: 4.7,
    reviewCount: 92,
    hospital: "VisionCare Institute",
    experience: "13 years",
    image: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=300&h=300&fit=crop&crop=face",
    availability: "Available tomorrow",
    location: "Eastside",
    education: "MD from University of Pennsylvania",
    about: "Expert in cataract surgery and retinal disorders.",
    consultationFee: 210,
    languages: ["English", "Vietnamese"]
},
{
    id: "8",
    name: "Dr. William Turner",
    specialty: "Oncology",
    specialtySlug: "oncology",
    rating: 4.9,
    reviewCount: 120,
    hospital: "Hope Cancer Center",
    experience: "16 years",
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
    availability: "Available this week",
    location: "Downtown",
    education: "MD from Johns Hopkins University",
    about: "Focus on personalized cancer treatment and clinical research.",
    consultationFee: 300,
    languages: ["English"]
},
{
    id: "9",
    name: "Dr. Isabella Rossi",
    specialty: "Gastroenterology",
    specialtySlug: "gastroenterology",
    rating: 4.8,
    reviewCount: 101,
    hospital: "Digestive Health Center",
    experience: "12 years",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&h=300&fit=crop&crop=face",
    availability: "Available today",
    location: "Midtown",
    education: "MD from University of Milan",
    about: "Expert in liver diseases and endoscopic procedures.",
    consultationFee: 210,
    languages: ["English", "Italian"]
},
{
    id: "10",
    name: "Dr. Jacob Rivera",
    specialty: "Pulmonology",
    specialtySlug: "pulmonology",
    rating: 4.7,
    reviewCount: 75,
    hospital: "Lung Care Institute",
    experience: "10 years",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&h=300&fit=crop&crop=face",
    availability: "Available tomorrow",
    location: "Westside",
    education: "MD from Columbia University",
    about: "Specialist in asthma, COPD, and respiratory infections.",
    consultationFee: 180,
    languages: ["English", "Spanish"]
},
{
    id: "11",
    name: "Dr. Emily Carter",
    specialty: "Rheumatology",
    specialtySlug: "rheumatology",
    rating: 4.8,
    reviewCount: 83,
    hospital: "Joint & Arthritis Center",
    experience: "14 years",
    image: "https://images.unsplash.com/photo-1514108225820-9981fce63a97?w=300&h=300&fit=crop&crop=face",
    availability: "Available today",
    location: "Eastside",
    education: "MD from Stanford University",
    about: "Expert in arthritis and autoimmune diseases.",
    consultationFee: 220,
    languages: ["English"]
},
{
    id: "12",
    name: "Dr. Aiden Brooks",
    specialty: "Urology",
    specialtySlug: "urology",
    rating: 4.6,
    reviewCount: 66,
    hospital: "Men’s Health Clinic",
    experience: "11 years",
    image: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=300&h=300&fit=crop&crop=face",
    availability: "Available this week",
    location: "Downtown",
    education: "MD from University of Chicago",
    about: "Specializes in kidney stones and prostate health.",
    consultationFee: 180,
    languages: ["English"]
},

{
    id: "13",
    name: "Dr. Laura Bennett",
    specialty: "Gynecology",
    specialtySlug: "gynecology",
    rating: 4.9,
    reviewCount: 144,
    hospital: "Women’s Wellness Center",
    experience: "17 years",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=300&h=300&fit=crop&crop=face",
    availability: "Available today",
    location: "Midtown",
    education: "MD from Harvard Medical School",
    about: "Specialist in maternal health and reproductive endocrinology.",
    consultationFee: 200,
    languages: ["English"]
},
{
    id: "14",
    name: "Dr. Noah Sullivan",
    specialty: "Psychiatry",
    specialtySlug: "psychiatry",
    rating: 4.8,
    reviewCount: 102,
    hospital: "MindCare Institute",
    experience: "13 years",
    image: "https://images.unsplash.com/photo-1520813792240-56fc4a3765a7?w=300&h=300&fit=crop&crop=face",
    availability: "Available tomorrow",
    location: "Uptown",
    education: "MD from Yale University",
    about: "Expert in mood disorders and cognitive therapy.",
    consultationFee: 170,
    languages: ["English"]
},
{
    id: "15",
    name: "Dr. Mia Gonzalez",
    specialty: "Allergy & Immunology",
    specialtySlug: "allergy-immunology",
    rating: 4.7,
    reviewCount: 89,
    hospital: "Allergy Relief Clinic",
    experience: "8 years",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=300&fit=crop&crop=face",
    availability: "Available today",
    location: "Westside",
    education: "MD from UC San Diego",
    about: "Expert in chronic allergies and immunotherapy.",
    consultationFee: 160,
    languages: ["English", "Spanish"]
},
 
].map(createEnhancedDoctor);

// Helper functions
export const getSpecialtyBySlug = (slug: string): Specialty | undefined => {
  return specialties.find(specialty => specialty.slug === slug);
};

export const getDoctorsBySpecialty = (specialtySlug: string): Doctor[] => {
  return doctors.filter(doctor => doctor.specialtySlug === specialtySlug);
};

export const getFeaturedSpecialties = (): Specialty[] => {
  return specialties.slice(0, 6);
};

export const getTopRatedDoctors = (limit: number = 6): Doctor[] => {
  return doctors
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
};