
import React, { useEffect, useMemo, useState } from 'react';
import { Layout } from '../pages/Layout';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '../../../ui/card';
import { Input } from '../../../ui/input';
import { Button } from '../../../ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../../../ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '../../../ui/dialog';
import {
  Search,
  Stethoscope,
  Monitor,
  MapPin,
  CalendarDays,
  Building,
  User,
  Star,
  Navigation,
  MapPinned,
  Heart,
} from 'lucide-react';
import { format } from 'date-fns';

/* -------------------------------------------------
   TYPES
------------------------------------------------- */
interface Slot { date: string; time: string }
interface Doctor {
  id: string;
  name: string;
  clinic: string;
  photo?: string;
  qualification: string;
  speciality: string;
  gender: 'male' | 'female';
  experience: number;
  rating: number;
  reviews: number;
  fees: number;
  languages: string[];
  location: { lat: number; lng: number; address: string; city: string; state: string };
  availabilityType: 'online' | 'physical' | 'both';
  slots: Slot[];
  availableToday: boolean;
}

/* -------------------------------------------------
   SAMPLE DATA
------------------------------------------------- */
const mockDoctors: Doctor[] = [
 
  {
    "id": "d1",
    "name": "Sarah Johnson",
    "clinic": "Heart Care Clinic",
    "photo": "",
    "qualification": "MD, DM (Cardiology)",
    "speciality": "Cardiology",
    "gender": "female",
    "experience": 12,
    "rating": 4.8,
    "reviews": 142,
    "fees": 800,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 28.6139,
      "lng": 77.2090,
      "address": "123, MG Road, New Delhi",
      "city": "New Delhi",
      "state": "Delhi"
    },
    "availabilityType": "both",
    "slots": [
      { "date": "2025-11-14", "time": "10:00" },
      { "date": "2025-11-14", "time": "14:30" }
    ],
    "availableToday": true
  },
  {
    "id": "d2",
    "name": "Rajesh Kumar",
    "clinic": "Neuro Center",
    "photo": "",
    "qualification": "MD, DM (Neurology)",
    "speciality": "Neurology",
    "gender": "male",
    "experience": 18,
    "rating": 4.6,
    "reviews": 98,
    "fees": 1000,
    "languages": ["English", "Hindi", "Bengali"],
    "location": {
      "lat": 22.5726,
      "lng": 88.3639,
      "address": "456, Park Street, Kolkata",
      "city": "Kolkata",
      "state": "West Bengal"
    },
    "availabilityType": "physical",
    "slots": [{ "date": "2025-11-15", "time": "09:00" }],
    "availableToday": false
  },
  {
    "id": "d3",
    "name": "Priya Sharma",
    "clinic": "Child Care Clinic",
    "photo": "",
    "qualification": "MD (Pediatrics)",
    "speciality": "Pediatrics",
    "gender": "female",
    "experience": 9,
    "rating": 4.9,
    "reviews": 210,
    "fees": 600,
    "languages": ["English", "Hindi", "Marathi"],
    "location": {
      "lat": 19.0760,
      "lng": 72.8777,
      "address": "789, Bandra West, Mumbai",
      "city": "Mumbai",
      "state": "Maharashtra"
    },
    "availabilityType": "online",
    "slots": [{ "date": "2025-11-13", "time": "11:00" }],
    "availableToday": true
  },
  {
    "id": "d4",
    "name": "Amit Patel",
    "clinic": "Ortho Care Center",
    "photo": "",
    "qualification": "MS (Orthopedics)",
    "speciality": "Orthopedics",
    "gender": "male",
    "experience": 15,
    "rating": 4.7,
    "reviews": 178,
    "fees": 900,
    "languages": ["English", "Hindi", "Gujarati"],
    "location": {
      "lat": 23.0225,
      "lng": 72.5714,
      "address": "101, CG Road, Ahmedabad",
      "city": "Ahmedabad",
      "state": "Gujarat"
    },
    "availabilityType": "both",
    "slots": [
      { "date": "2025-11-14", "time": "15:00" },
      { "date": "2025-11-15", "time": "10:30" }
    ],
    "availableToday": true
  },
  {
    "id": "d5",
    "name": "Anita Desai",
    "clinic": "Skin & Hair Clinic",
    "photo": "",
    "qualification": "MD (Dermatology)",
    "speciality": "Dermatology",
    "gender": "female",
    "experience": 11,
    "rating": 4.8,
    "reviews": 156,
    "fees": 750,
    "languages": ["English", "Hindi", "Kannada"],
    "location": {
      "lat": 12.9716,
      "lng": 77.5946,
      "address": "234, Brigade Road, Bangalore",
      "city": "Bangalore",
      "state": "Karnataka"
    },
    "availabilityType": "physical",
    "slots": [{ "date": "2025-11-16", "time": "11:00" }],
    "availableToday": false
  },
  {
    "id": "d6",
    "name": "Vikram Singh",
    "clinic": "Eye Care Hospital",
    "photo": "",
    "qualification": "MS (Ophthalmology)",
    "speciality": "Ophthalmology",
    "gender": "male",
    "experience": 20,
    "rating": 4.9,
    "reviews": 245,
    "fees": 1200,
    "languages": ["English", "Hindi", "Punjabi"],
    "location": {
      "lat": 28.7041,
      "lng": 77.1025,
      "address": "567, Connaught Place, Delhi",
      "city": "New Delhi",
      "state": "Delhi"
    },
    "availabilityType": "both",
    "slots": [
      { "date": "2025-11-13", "time": "14:00" },
      { "date": "2025-11-14", "time": "09:30" }
    ],
    "availableToday": true
  },
  {
    "id": "d7",
    "name": "Meera Reddy",
    "clinic": "Women's Wellness Center",
    "photo": "",
    "qualification": "MD (Gynecology)",
    "speciality": "Gynecology",
    "gender": "female",
    "experience": 14,
    "rating": 4.7,
    "reviews": 189,
    "fees": 850,
    "languages": ["English", "Hindi", "Telugu"],
    "location": {
      "lat": 17.385,
      "lng": 78.4867,
      "address": "890, Banjara Hills, Hyderabad",
      "city": "Hyderabad",
      "state": "Telangana"
    },
    "availabilityType": "both",
    "slots": [{ "date": "2025-11-15", "time": "16:00" }],
    "availableToday": false
  },
  {
    "id": "d8",
    "name": "Rahul Verma",
    "clinic": "ENT Specialists",
    "photo": "",
    "qualification": "MS (ENT)",
    "speciality": "ENT",
    "gender": "male",
    "experience": 8,
    "rating": 4.5,
    "reviews": 87,
    "fees": 600,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 26.9124,
      "lng": 75.7873,
      "address": "345, MI Road, Jaipur",
      "city": "Jaipur",
      "state": "Rajasthan"
    },
    "availabilityType": "online",
    "slots": [
      { "date": "2025-11-13", "time": "18:00" },
      { "date": "2025-11-14", "time": "17:30" }
    ],
    "availableToday": true
  },
  {
    "id": "d9",
    "name": "Sunita Menon",
    "clinic": "Mental Health Clinic",
    "photo": "",
    "qualification": "MD (Psychiatry)",
    "speciality": "Psychiatry",
    "gender": "female",
    "experience": 16,
    "rating": 4.8,
    "reviews": 134,
    "fees": 1100,
    "languages": ["English", "Hindi", "Malayalam"],
    "location": {
      "lat": 8.5241,
      "lng": 76.9366,
      "address": "678, Kowdiar, Trivandrum",
      "city": "Thiruvananthapuram",
      "state": "Kerala"
    },
    "availabilityType": "both",
    "slots": [{ "date": "2025-11-16", "time": "10:00" }],
    "availableToday": false
  },
  {
    "id": "d10",
    "name": "Karan Malhotra",
    "clinic": "Dental Care Center",
    "photo": "",
    "qualification": "MDS (Dentistry)",
    "speciality": "Dentistry",
    "gender": "male",
    "experience": 7,
    "rating": 4.4,
    "reviews": 76,
    "fees": 500,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 28.6139,
      "lng": 77.209,
      "address": "432, Saket, Delhi",
      "city": "New Delhi",
      "state": "Delhi"
    },
    "availabilityType": "physical",
    "slots": [
      { "date": "2025-11-14", "time": "11:30" },
      { "date": "2025-11-15", "time": "15:00" }
    ],
    "availableToday": true
  },
  {
    "id": "d11",
    "name": "Neha Gupta",
    "clinic": "Diabetes Center",
    "photo": "",
    "qualification": "DM (Endocrinology)",
    "speciality": "Endocrinology",
    "gender": "female",
    "experience": 13,
    "rating": 4.9,
    "reviews": 167,
    "fees": 950,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 18.5204,
      "lng": 73.8567,
      "address": "543, FC Road, Pune",
      "city": "Pune",
      "state": "Maharashtra"
    },
    "availabilityType": "both",
    "slots": [{ "date": "2025-11-15", "time": "12:00" }],
    "availableToday": false
  },
  {
    "id": "d12",
    "name": "Arjun Rao",
    "clinic": "Gastro Care",
    "photo": "",
    "qualification": "DM (Gastroenterology)",
    "speciality": "Gastroenterology",
    "gender": "male",
    "experience": 19,
    "rating": 4.7,
    "reviews": 198,
    "fees": 1300,
    "languages": ["English", "Hindi", "Telugu"],
    "location": {
      "lat": 13.0827,
      "lng": 80.2707,
      "address": "876, T Nagar, Chennai",
      "city": "Chennai",
      "state": "Tamil Nadu"
    },
    "availabilityType": "physical",
    "slots": [
      { "date": "2025-11-14", "time": "16:30" },
      { "date": "2025-11-16", "time": "11:00" }
    ],
    "availableToday": true
  },
  {
    "id": "d13",
    "name": "Pooja Mehta",
    "clinic": "Kidney Care Unit",
    "photo": "",
    "qualification": "DM (Nephrology)",
    "speciality": "Nephrology",
    "gender": "female",
    "experience": 10,
    "rating": 4.6,
    "reviews": 112,
    "fees": 1000,
    "languages": ["English", "Hindi", "Gujarati"],
    "location": {
      "lat": 23.033,
      "lng": 72.585,
      "address": "321, Satellite, Ahmedabad",
      "city": "Ahmedabad",
      "state": "Gujarat"
    },
    "availabilityType": "online",
    "slots": [{ "date": "2025-11-13", "time": "19:00" }],
    "availableToday": true
  },
  {
    "id": "d14",
    "name": "Sanjay Joshi",
    "clinic": "Cancer Treatment Center",
    "photo": "",
    "qualification": "DM (Oncology)",
    "speciality": "Oncology",
    "gender": "male",
    "experience": 22,
    "rating": 4.9,
    "reviews": 276,
    "fees": 1500,
    "languages": ["English", "Hindi", "Marathi"],
    "location": {
      "lat": 19.076,
      "lng": 72.8777,
      "address": "654, Pedder Road, Mumbai",
      "city": "Mumbai",
      "state": "Maharashtra"
    },
    "availabilityType": "both",
    "slots": [{ "date": "2025-11-16", "time": "14:00" }],
    "availableToday": false
  },
  {
    "id": "d15",
    "name": "Anjali Choudhary",
    "clinic": "Lung Care Institute",
    "photo": "",
    "qualification": "DM (Pulmonology)",
    "speciality": "Pulmonology",
    "gender": "female",
    "experience": 17,
    "rating": 4.8,
    "reviews": 145,
    "fees": 1100,
    "languages": ["English", "Hindi", "Bengali"],
    "location": {
      "lat": 22.5726,
      "lng": 88.3639,
      "address": "987, Salt Lake, Kolkata",
      "city": "Kolkata",
      "state": "West Bengal"
    },
    "availabilityType": "physical",
    "slots": [
      { "date": "2025-11-14", "time": "09:00" },
      { "date": "2025-11-15", "time": "10:00" }
    ],
    "availableToday": true
  },
  {
    "id": "d16",
    "name": "Rohit Khanna",
    "clinic": "Bone & Joint Center",
    "photo": "",
    "qualification": "MS (Orthopedics)",
    "speciality": "Orthopedics",
    "gender": "male",
    "experience": 12,
    "rating": 4.5,
    "reviews": 98,
    "fees": 800,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 28.7041,
      "lng": 77.1025,
      "address": "234, Rajouri Garden, Delhi",
      "city": "New Delhi",
      "state": "Delhi"
    },
    "availabilityType": "both",
    "slots": [{ "date": "2025-11-15", "time": "17:00" }],
    "availableToday": false
  },
  {
    "id": "d17",
    "name": "Divya Nair",
    "clinic": "Child Development Center",
    "photo": "",
    "qualification": "MD (Pediatrics)",
    "speciality": "Pediatrics",
    "gender": "female",
    "experience": 11,
    "rating": 4.7,
    "reviews": 123,
    "fees": 700,
    "languages": ["English", "Hindi", "Malayalam"],
    "location": {
      "lat": 8.5241,
      "lng": 76.9366,
      "address": "543, Panampilly Nagar, Kochi",
      "city": "Kochi",
      "state": "Kerala"
    },
    "availabilityType": "online",
    "slots": [
      { "date": "2025-11-13", "time": "16:00" },
      { "date": "2025-11-14", "time": "15:30" }
    ],
    "availableToday": true
  },
  {
    "id": "d18",
    "name": "Manish Agarwal",
    "clinic": "Heart Institute",
    "photo": "",
    "qualification": "DM (Cardiology)",
    "speciality": "Cardiology",
    "gender": "male",
    "experience": 25,
    "rating": 4.9,
    "reviews": 312,
    "fees": 1800,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 12.9716,
      "lng": 77.5946,
      "address": "765, Koramangala, Bangalore",
      "city": "Bangalore",
      "state": "Karnataka"
    },
    "availabilityType": "physical",
    "slots": [{ "date": "2025-11-16", "time": "13:00" }],
    "availableToday": false
  },
  {
    "id": "d19",
    "name": "Sneha Kapoor",
    "clinic": "Skin Solutions",
    "photo": "",
    "qualification": "MD (Dermatology)",
    "speciality": "Dermatology",
    "gender": "female",
    "experience": 6,
    "rating": 4.3,
    "reviews": 67,
    "fees": 550,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 26.9124,
      "lng": 75.7873,
      "address": "876, Vaishali Nagar, Jaipur",
      "city": "Jaipur",
      "state": "Rajasthan"
    },
    "availabilityType": "both",
    "slots": [
      { "date": "2025-11-14", "time": "12:00" },
      { "date": "2025-11-15", "time": "14:00" }
    ],
    "availableToday": true
  },
  {
    "id": "d20",
    "name": "Vishal Iyer",
    "clinic": "Neuro Care",
    "photo": "",
    "qualification": "DM (Neurology)",
    "speciality": "Neurology",
    "gender": "male",
    "experience": 14,
    "rating": 4.8,
    "reviews": 154,
    "fees": 1200,
    "languages": ["English", "Hindi", "Tamil"],
    "location": {
      "lat": 13.0827,
      "lng": 80.2707,
      "address": "432, Anna Nagar, Chennai",
      "city": "Chennai",
      "state": "Tamil Nadu"
    },
    "availabilityType": "both",
    "slots": [{ "date": "2025-11-15", "time": "11:30" }],
    "availableToday": false
  },
  {
    "id": "d21",
    "name": "Nisha Reddy",
    "clinic": "Women's Health Clinic",
    "photo": "",
    "qualification": "MD (Gynecology)",
    "speciality": "Gynecology",
    "gender": "female",
    "experience": 9,
    "rating": 4.6,
    "reviews": 89,
    "fees": 750,
    "languages": ["English", "Hindi", "Telugu"],
    "location": {
      "lat": 17.385,
      "lng": 78.4867,
      "address": "654, Jubilee Hills, Hyderabad",
      "city": "Hyderabad",
      "state": "Telangana"
    },
    "availabilityType": "online",
    "slots": [
      { "date": "2025-11-13", "time": "20:00" },
      { "date": "2025-11-14", "time": "19:30" }
    ],
    "availableToday": true
  },
  {
    "id": "d22",
    "name": "Alok Sharma",
    "clinic": "ENT Care",
    "photo": "",
    "qualification": "MS (ENT)",
    "speciality": "ENT",
    "gender": "male",
    "experience": 16,
    "rating": 4.7,
    "reviews": 132,
    "fees": 900,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 28.6139,
      "lng": 77.209,
      "address": "987, Vasant Kunj, Delhi",
      "city": "New Delhi",
      "state": "Delhi"
    },
    "availabilityType": "physical",
    "slots": [{ "date": "2025-11-16", "time": "15:30" }],
    "availableToday": false
  },
  {
    "id": "d23",
    "name": "Preeti Das",
    "clinic": "Mind Wellness Center",
    "photo": "",
    "qualification": "MD (Psychiatry)",
    "speciality": "Psychiatry",
    "gender": "female",
    "experience": 13,
    "rating": 4.8,
    "reviews": 121,
    "fees": 1000,
    "languages": ["English", "Hindi", "Bengali"],
    "location": {
      "lat": 22.5726,
      "lng": 88.3639,
      "address": "321, New Town, Kolkata",
      "city": "Kolkata",
      "state": "West Bengal"
    },
    "availabilityType": "both",
    "slots": [
      { "date": "2025-11-14", "time": "17:00" },
      { "date": "2025-11-15", "time": "16:00" }
    ],
    "availableToday": true
  },
  {
    "id": "d24",
    "name": "Ravi Tiwari",
    "clinic": "Dental Solutions",
    "photo": "",
    "qualification": "MDS (Dentistry)",
    "speciality": "Dentistry",
    "gender": "male",
    "experience": 10,
    "rating": 4.5,
    "reviews": 94,
    "fees": 650,
    "languages": ["English", "Hindi"],
    "location": {
      "lat": 18.5204,
      "lng": 73.8567,
      "address": "789, Kothrud, Pune",
      "city": "Pune",
      "state": "Maharashtra"
    },
    "availabilityType": "physical",
    "slots": [{ "date": "2025-11-16", "time": "12:30" }],
    "availableToday": false
  },
  {
    "id": "d25",
    "name": "Maya Krishnan",
    "clinic": "Diabetes Specialists",
    "photo": "",
    "qualification": "DM (Endocrinology)",
    "speciality": "Endocrinology",
    "gender": "female",
    "experience": 15,
    "rating": 4.9,
    "reviews": 187,
    "fees": 1200,
    "languages": ["English", "Hindi", "Tamil"],
    "location": {
      "lat": 13.0827,
      "lng": 80.2707,
      "address": "543, Adyar, Chennai",
      "city": "Chennai",
      "state": "Tamil Nadu"
    },
    "availabilityType": "both",
    "slots": [
      { "date": "2025-11-14", "time": "13:30" },
      { "date": "2025-11-15", "time": "13:00" }
    ],
    "availableToday": true
  }

];

/* -------------------------------------------------
   INDIAN STATES & CITIES (for filter)
------------------------------------------------- */
const indianStates = [
  'Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'Gujarat', 'West Bengal', 'Uttar Pradesh', 'Rajasthan', 'Kerala', 'Telangana',
];
const citiesByState: Record<string, string[]> = {
  Delhi: ['New Delhi', 'South Delhi', 'North Delhi'],
  Maharashtra: ['Mumbai', 'Pune', 'Nagpur', 'Nashik'],
  Karnataka: ['Bangalore', 'Mysore', 'Hubli'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai'],
  Gujarat: ['Ahmedabad', 'Surat', 'Vadodara'],
  'West Bengal': ['Kolkata', 'Howrah', 'Durgapur'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Agra', 'Varanasi'],
  Rajasthan: ['Jaipur', 'Jodhpur', 'Udaipur'],
  Kerala: ['Kochi', 'Thiruvananthapuram', 'Kozhikode'],
  Telangana: ['Hyderabad', 'Warangal'],
};

/* -------------------------------------------------
   COMPONENT
------------------------------------------------- */
export default function DoctorFinder() {
  const [activeTab, setActiveTab] = useState<'online' | 'physical'>('online');
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [selectedState, setSelectedState] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [maxDistanceKm, setMaxDistanceKm] = useState<number | null>(null);

  // filters
  const [filters, setFilters] = useState({
    speciality: '',
    gender: '',
    minExperience: 0,
    minRating: 0,
    maxFees: 2000,
    language: '',
    availableToday: false,
  });

  const [sortBy, setSortBy] = useState<'rating' | 'fees' | 'distance' | 'experience'>('rating');

  // dialogs & booking
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [bookingMode, setBookingMode] = useState<'online' | 'physical' | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [showBookingDialog, setShowBookingDialog] = useState(false);
  const [showReviewDialog, setShowReviewDialog] = useState(false);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewComment, setReviewComment] = useState('');

  // extras
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});

  useEffect(() => {
    // try to get user location (graceful fallback)
    if (typeof navigator !== 'undefined' && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => console.warn('Location access denied'),
        { enableHighAccuracy: true }
      );
    }
  }, []);

  /* ------------------ smart search suggestions ------------------ */
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchQuery(val);
    const q = val.toLowerCase().trim();
    if (!q) return setSuggestions([]);

    const matches: string[] = [];
    mockDoctors.forEach((d) => {
      if (d.name.toLowerCase().includes(q)) matches.push(d.name);
      if (d.clinic.toLowerCase().includes(q)) matches.push(d.clinic);
    });
    setSuggestions(Array.from(new Set(matches)).slice(0, 6));
  };
  const selectSuggestion = (s: string) => { setSearchQuery(s); setSuggestions([]); };

  /* ------------------ filtering & sorting ------------------ */
  const haversine = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const toRad = (x: number) => (x * Math.PI) / 180;
    const R = 6371; // km
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const getDistance = (doc: Doctor) => {
    if (!userLocation) return null;
    return haversine(userLocation.lat, userLocation.lng, doc.location.lat, doc.location.lng).toFixed(1);
  };

  const filteredDoctors = useMemo(() => {
    let list = mockDoctors.slice();

    // active tab: filter by availability type
    list = list.filter(d => (
      activeTab === 'online'
        ? (d.availabilityType === 'online' || d.availabilityType === 'both')
        : (d.availabilityType === 'physical' || d.availabilityType === 'both')
    ));

    // search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(d => d.name.toLowerCase().includes(q) || d.clinic.toLowerCase().includes(q));
    }

    // location
    if (selectedState) list = list.filter(d => d.location.state === selectedState);
    if (selectedCity) list = list.filter(d => d.location.city === selectedCity);

    // other filters
    if (filters.speciality) list = list.filter(d => d.speciality === filters.speciality);
    if (filters.gender) list = list.filter(d => d.gender === filters.gender);
    if (filters.minExperience) list = list.filter(d => d.experience >= filters.minExperience);
    if (filters.minRating) list = list.filter(d => d.rating >= filters.minRating);
    if (filters.maxFees) list = list.filter(d => d.fees <= filters.maxFees);
    if (filters.language) list = list.filter(d => d.languages.includes(filters.language));
    if (filters.availableToday) list = list.filter(d => d.availableToday === true);

    // distance
    if (maxDistanceKm && userLocation) {
      list = list.filter(d => haversine(userLocation.lat, userLocation.lng, d.location.lat, d.location.lng) <= maxDistanceKm);
    }

    // sort
    list.sort((a, b) => {
      switch (sortBy) {
        case 'rating': return b.rating - a.rating;
        case 'fees': return a.fees - b.fees;
        case 'experience': return b.experience - a.experience;
        case 'distance':
          if (!userLocation) return 0;
          return haversine(userLocation.lat, userLocation.lng, a.location.lat, a.location.lng) - haversine(userLocation.lat, userLocation.lng, b.location.lat, b.location.lng);
        default: return 0;
      }
    });

    return list;
  }, [searchQuery, selectedState, selectedCity, filters, sortBy, userLocation, maxDistanceKm, activeTab]);

  /* ------------------ booking, favorites, review ------------------ */
  const openBooking = (doctor: Doctor, mode: 'online' | 'physical') => {
    setSelectedDoctor(doctor);
    setBookingMode(mode);
    setSelectedSlot(null);
    setShowBookingDialog(true);
  };

  const confirmBooking = () => {
    if (!selectedDoctor || !selectedSlot) return;
    // realistic flow: call API here. For now, small client success message.
    alert(`Booked ${selectedDoctor.name} (${bookingMode}) on ${selectedSlot.date} at ${selectedSlot.time}`);
    setShowBookingDialog(false);
    setShowReviewDialog(true);
  };

  const submitReview = () => {
    if (reviewRating === 0) return;
    alert(`Thanks for rating ${reviewRating} stars`);
    setShowReviewDialog(false);
    setReviewRating(0);
    setReviewComment('');
  };

  const toggleFavorite = (id: string) => setFavorites(prev => ({ ...prev, [id]: !prev[id] }));

  const openGoogleMaps = (doc: Doctor) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${doc.location.lat},${doc.location.lng}&travelmode=driving`;
    window.open(url, '_blank');
  };

  const renderStars = (rating: number) => {
    return [...Array(5)].map((_, i) => (
      <Star key={i} className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
    ));
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-6 md:p-10">
        <div className="max-w-7xl mx-auto space-y-10 mt-8">

          {/* HERO */}
          <div className="text-center space-y-2">
            <h1 className="text-3xl md:text-4xl font-extrabold text-sky-900">Find the Right Doctor — Fast</h1>
            <p className="text-sm text-gray-600">Filter by speciality, language, fees, availability and distance.</p>
          </div>

          {/* TABS */}
          <div className="flex justify-center">
            <div className="inline-flex bg-white rounded-full shadow-sm p-1">
              <Button variant={activeTab === 'online' ? 'default' : 'ghost'} className={`rounded-full px-5 py-2 ${activeTab === 'online' ? 'bg-sky-600 text-white' : 'text-sky-800'}`} onClick={() => setActiveTab('online')}>
                <Monitor className="mr-2 h-4 w-4" /> Online
              </Button>
              <Button variant={activeTab === 'physical' ? 'default' : 'ghost'} className={`rounded-full px-5 py-2 ${activeTab === 'physical' ? 'bg-sky-600 text-white' : 'text-sky-800'}`} onClick={() => setActiveTab('physical')}>
                <Stethoscope className="mr-2 h-4 w-4" /> In-person
              </Button>
            </div>
          </div>

          {/* SEARCH & LOCATION CARD */}
          <Card className="rounded-2xl shadow-md">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <div className="relative">
                    <Input placeholder="Search doctor or clinic" value={searchQuery} onChange={handleSearchChange} className="pr-10" />
                    <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                    {suggestions.length > 0 && (
                      <div className="absolute left-0 right-0 mt-1 bg-white border rounded-lg shadow z-10">
                        {suggestions.map((s, i) => (
                          <div key={i} className="px-4 py-2 hover:bg-sky-50 cursor-pointer" onClick={() => selectSuggestion(s)}>{s}</div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-full">
                    <Select value={selectedState} onValueChange={(v) => { setSelectedState(v); setSelectedCity(''); }}>
                      <SelectTrigger><SelectValue placeholder="Select State" /></SelectTrigger>
                      <SelectContent>
                        {indianStates.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="md:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Select value={selectedCity} onValueChange={setSelectedCity} disabled={!selectedState}>
                    <SelectTrigger><SelectValue placeholder="City" /></SelectTrigger>
                    <SelectContent>
                      {(citiesByState[selectedState] || []).map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>

                  <div>
                    <label className="text-xs text-gray-500">Max distance (km)</label>
                    <input type="range" min={1} max={50} value={maxDistanceKm ?? 0} onChange={(e) => setMaxDistanceKm(Number(e.target.value) || null)} className="w-full" />
                    <div className="text-xs text-gray-600">{maxDistanceKm ? `${maxDistanceKm} km` : 'Any'}</div>
                  </div>

                  <div className="flex items-end">
                    <Button className="w-full bg-sky-600 text-white">Search</Button>
                  </div>
                </div>

                {userLocation && (
                  <p className="mt-3 text-sm text-green-600 flex items-center gap-1 col-span-3"><MapPinned className="h-4 w-4" /> Your location detected</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* FILTERS */}
          <div className="flex flex-wrap gap-3 items-center">
            <Select value={filters.speciality} onValueChange={(v) => setFilters(f => ({ ...f, speciality: v }))}>
              <SelectTrigger className="w-40"><SelectValue placeholder="Speciality" /></SelectTrigger>
              <SelectContent>
                {['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Dermatology'].map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
              </SelectContent>
            </Select>

            <Select value={filters.language} onValueChange={(v) => setFilters(f => ({ ...f, language: v }))}>
              <SelectTrigger className="w-36"><SelectValue placeholder="Language" /></SelectTrigger>
              <SelectContent>
                {['English', 'Hindi', 'Marathi', 'Bengali'].map(l => <SelectItem key={l} value={l}>{l}</SelectItem>)}
              </SelectContent>
            </Select>

            <Input type="number" placeholder="Min exp" className="w-28" value={filters.minExperience || ''} onChange={e => setFilters(f => ({ ...f, minExperience: Number(e.target.value) || 0 }))} />

            <div className="w-40">
              <label className="text-xs text-gray-500">Max fees</label>
              <input className="w-full p-2 border rounded" type="number" value={filters.maxFees} onChange={e => setFilters(f => ({ ...f, maxFees: Number(e.target.value) || 2000 }))} />
            </div>

            <div className="flex items-center gap-2">
              <input id="availableToday" type="checkbox" checked={filters.availableToday} onChange={e => setFilters(f => ({ ...f, availableToday: e.target.checked }))} />
              <label htmlFor="availableToday" className="text-sm">Available today</label>
            </div>

            <Select value={String(sortBy)} onValueChange={v => setSortBy(v as any)}>
              <SelectTrigger className="w-40"><SelectValue placeholder="Sort by" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="rating">Rating</SelectItem>
                <SelectItem value="fees">Fees</SelectItem>
                <SelectItem value="distance">Distance</SelectItem>
                <SelectItem value="experience">Experience</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* RESULTS */}
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-sky-900">Doctors ({filteredDoctors.length})</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDoctors.map(doc => {
                const distance = getDistance(doc);
                const isFav = !!favorites[doc.id];
                return (
                  <Card key={doc.id} className="hover:shadow-lg transition-shadow rounded-xl">
                    <CardContent className="p-4">
                      <div className="flex gap-4">
                        <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-sky-100 to-white flex items-center justify-center">
                          <div className="w-14 h-14 rounded-full bg-gray-200 flex items-center justify-center text-sky-700 font-semibold">{doc.name.split(' ').map(s=>s[0]).slice(0,2).join('')}</div>
                        </div>

                        <div className="flex-1">
                          <div className="flex justify-between items-start">
                            <div>
                              <h4 className="font-semibold">Dr. {doc.name}</h4>
                              <p className="text-xs text-gray-600">{doc.qualification} • {doc.speciality}</p>
                              <p className="text-sm text-sky-700 font-medium">{doc.clinic}</p>
                            </div>

                            <div className="flex flex-col items-end gap-2">
                              <button onClick={() => toggleFavorite(doc.id)} aria-label="favorite">
                                <Heart className={`w-5 h-5 ${isFav ? 'text-red-500 fill-current' : 'text-gray-300'}`} />
                              </button>
                              <div className="text-sm text-gray-600">₹{doc.fees}</div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 mt-2">
                            {renderStars(doc.rating)}
                            <span className="text-sm text-gray-600">{doc.rating} ({doc.reviews})</span>
                          </div>

                          <p className="text-sm mt-2 flex items-center gap-1"><MapPin className="w-4 h-4" />{doc.location.address}</p>
                          {distance && <p className="text-sm text-green-600 font-medium">{distance} km away</p>}

                          <div className="flex gap-2 mt-3">
                            {(doc.availabilityType === 'online' || doc.availabilityType === 'both') && <Button size="sm" variant="outline" onClick={() => openBooking(doc, 'online')}><Monitor className="mr-1 h-4 w-4" /> Video</Button>}
                            {(doc.availabilityType === 'physical' || doc.availabilityType === 'both') && <Button size="sm" variant="outline" onClick={() => openBooking(doc, 'physical')}><Stethoscope className="mr-1 h-4 w-4" /> Visit</Button>}
                            <Button size="sm" className="bg-green-600 text-white" onClick={() => openGoogleMaps(doc)}><Navigation className="h-4 w-4" /></Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </div>

        {/* BOOKING DIALOG */}
        <Dialog open={showBookingDialog} onOpenChange={setShowBookingDialog}>
          <DialogContent>
            <DialogHeader><DialogTitle>Book Appointment</DialogTitle></DialogHeader>
            {selectedDoctor && (
              <div className="space-y-4">
                <p className="font-medium">Dr. {selectedDoctor.name} — {selectedDoctor.clinic}</p>
                <p className="text-sm text-gray-600">Mode: {bookingMode === 'online' ? 'Video Call' : 'In-Person'}</p>

                <div>
                  <label className="text-sm font-medium">Available Slots</label>
                  <div className="grid grid-cols-2 gap-2 mt-2">
                    {selectedDoctor.slots.map((slot, i) => (
                      <Button key={i} size="sm" variant={selectedSlot?.date === slot.date && selectedSlot?.time === slot.time ? 'default' : 'outline'} onClick={() => setSelectedSlot(slot)}>
                        {format(new Date(slot.date), 'MMM d')} {slot.time}
                      </Button>
                    ))}
                  </div>
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setShowBookingDialog(false)}>Cancel</Button>
                  <Button onClick={confirmBooking} disabled={!selectedSlot}>Confirm</Button>
                </DialogFooter>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* REVIEW DIALOG */}
        <Dialog open={showReviewDialog} onOpenChange={setShowReviewDialog}>
          <DialogContent>
            <DialogHeader><DialogTitle>Rate Doctor</DialogTitle></DialogHeader>
            <div className="space-y-4">
              <div className="flex gap-1">
                {[1,2,3,4,5].map(r => (
                  <Star key={r} className={`w-8 h-8 cursor-pointer ${r <= reviewRating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} onClick={() => setReviewRating(r)} />
                ))}
              </div>
              <textarea className="w-full p-2 border rounded" rows={3} value={reviewComment} onChange={e => setReviewComment(e.target.value)} />
              <DialogFooter>
                <Button variant="outline" onClick={() => setShowReviewDialog(false)}>Skip</Button>
                <Button onClick={submitReview} disabled={reviewRating === 0}>Submit</Button>
              </DialogFooter>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}
