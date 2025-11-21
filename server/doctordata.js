// doctordata.js - Doctor Data API
const doctors = [
    {
      id: "d1",
      name: "Sarah Johnson",
      clinic: "Heart Care Clinic",
      photo: "",
      qualification: "MD, DM (Cardiology)",
      speciality: "Cardiology",
      gender: "female",
      experience: 12,
      rating: 4.8,
      reviews: 142,
      fees: 800,
      languages: ["English", "Hindi"],
      location: {
        lat: 28.6139,
        lng: 77.2090,
        address: "123, MG Road, New Delhi",
        city: "New Delhi",
        state: "Delhi"
      },
      availabilityType: "both",
      slots: [
        { date: "2025-11-14", time: "10:00" },
        { date: "2025-11-14", time: "14:30" },
        { date: "2025-11-15", time: "09:00" },
        { date: "2025-11-15", time: "16:00" }
      ],
      availableToday: true
    },
    {
      id: "d2",
      name: "Rajesh Kumar",
      clinic: "Neuro Center",
      photo: "",
      qualification: "MD, DM (Neurology)",
      speciality: "Neurology",
      gender: "male",
      experience: 18,
      rating: 4.6,
      reviews: 98,
      fees: 1000,
      languages: ["English", "Hindi", "Bengali"],
      location: {
        lat: 22.5726,
        lng: 88.3639,
        address: "456, Park Street, Kolkata",
        city: "Kolkata",
        state: "West Bengal"
      },
      availabilityType: "physical",
      slots: [
        { date: "2025-11-15", time: "09:00" },
        { date: "2025-11-16", time: "11:00" }
      ],
      availableToday: false
    },
    {
      id: "d3",
      name: "Priya Sharma",
      clinic: "Child Care Clinic",
      photo: "",
      qualification: "MD (Pediatrics)",
      speciality: "Pediatrics",
      gender: "female",
      experience: 9,
      rating: 4.9,
      reviews: 210,
      fees: 600,
      languages: ["English", "Hindi", "Marathi"],
      location: {
        lat: 19.0760,
        lng: 72.8777,
        address: "789, Bandra West, Mumbai",
        city: "Mumbai",
        state: "Maharashtra"
      },
      availabilityType: "online",
      slots: [
        { date: "2025-11-13", time: "11:00" },
        { date: "2025-11-14", time: "15:00" }
      ],
      availableToday: true
    },
    {
      id: "d4",
      name: "Amit Patel",
      clinic: "Ortho Care Center",
      photo: "",
      qualification: "MS (Orthopedics)",
      speciality: "Orthopedics",
      gender: "male",
      experience: 15,
      rating: 4.7,
      reviews: 178,
      fees: 900,
      languages: ["English", "Hindi", "Gujarati"],
      location: {
        lat: 23.0225,
        lng: 72.5714,
        address: "321, CG Road, Ahmedabad",
        city: "Ahmedabad",
        state: "Gujarat"
      },
      availabilityType: "both",
      slots: [
        { date: "2025-11-14", time: "11:00" },
        { date: "2025-11-15", time: "15:00" }
      ],
      availableToday: true
    },
    {
      id: "d5",
      name: "Neha Gupta",
      clinic: "Skin & Hair Clinic",
      photo: "",
      qualification: "MD (Dermatology)",
      speciality: "Dermatology",
      gender: "female",
      experience: 8,
      rating: 4.8,
      reviews: 156,
      fees: 700,
      languages: ["English", "Hindi"],
      location: {
        lat: 12.9716,
        lng: 77.5946,
        address: "555, MG Road, Bangalore",
        city: "Bangalore",
        state: "Karnataka"
      },
      availabilityType: "both",
      slots: [
        { date: "2025-11-14", time: "16:00" },
        { date: "2025-11-16", time: "10:00" }
      ],
      availableToday: true
    },
    {
      id: "d6",
      name: "Rohan Mehta",
      clinic: "ENT Specialists",
      photo: "",
      qualification: "MS (ENT)",
      speciality: "ENT",
      gender: "male",
      experience: 11,
      rating: 4.5,
      reviews: 89,
      fees: 750,
      languages: ["English", "Hindi", "Tamil"],
      location: {
        lat: 13.0827,
        lng: 80.2707,
        address: "777, Anna Salai, Chennai",
        city: "Chennai",
        state: "Tamil Nadu"
      },
      availabilityType: "physical",
      slots: [
        { date: "2025-11-15", time: "14:00" },
        { date: "2025-11-17", time: "09:30" }
      ],
      availableToday: false
    },
    {
      id: "d7",
      name: "Anita Desai",
      clinic: "Women's Wellness Center",
      photo: "",
      qualification: "MD (Gynecology)",
      speciality: "Gynecology",
      gender: "female",
      experience: 14,
      rating: 4.9,
      reviews: 234,
      fees: 850,
      languages: ["English", "Hindi", "Marathi"],
      location: {
        lat: 18.5204,
        lng: 73.8567,
        address: "888, FC Road, Pune",
        city: "Pune",
        state: "Maharashtra"
      },
      availabilityType: "both",
      slots: [
        { date: "2025-11-14", time: "10:30" },
        { date: "2025-11-16", time: "13:00" }
      ],
      availableToday: true
    },
    {
      id: "d8",
      name: "Vikram Singh",
      clinic: "Mental Health Clinic",
      photo: "",
      qualification: "MD (Psychiatry)",
      speciality: "Psychiatry",
      gender: "male",
      experience: 16,
      rating: 4.7,
      reviews: 167,
      fees: 1200,
      languages: ["English", "Hindi", "Punjabi"],
      location: {
        lat: 28.7041,
        lng: 77.1025,
        address: "999, Connaught Place, New Delhi",
        city: "New Delhi",
        state: "Delhi"
      },
      availabilityType: "online",
      slots: [
        { date: "2025-11-13", time: "16:00" },
        { date: "2025-11-15", time: "11:00" }
      ],
      availableToday: true
    },
    {
      id: "d9",
      name: "Deepa Reddy",
      clinic: "Diabetes Care Center",
      photo: "",
      qualification: "MD (Endocrinology)",
      speciality: "Endocrinology",
      gender: "female",
      experience: 13,
      rating: 4.8,
      reviews: 145,
      fees: 950,
      languages: ["English", "Hindi", "Telugu"],
      location: {
        lat: 17.3850,
        lng: 78.4867,
        address: "222, Banjara Hills, Hyderabad",
        city: "Hyderabad",
        state: "Telangana"
      },
      availabilityType: "both",
      slots: [
        { date: "2025-11-14", time: "09:00" },
        { date: "2025-11-16", time: "14:00" }
      ],
      availableToday: true
    },
    {
      id: "d10",
      name: "Arjun Malhotra",
      clinic: "Gastro Care",
      photo: "",
      qualification: "DM (Gastroenterology)",
      speciality: "Gastroenterology",
      gender: "male",
      experience: 20,
      rating: 4.9,
      reviews: 278,
      fees: 1500,
      languages: ["English", "Hindi"],
      location: {
        lat: 26.9124,
        lng: 75.7873,
        address: "333, MI Road, Jaipur",
        city: "Jaipur",
        state: "Rajasthan"
      },
      availabilityType: "physical",
      slots: [
        { date: "2025-11-15", time: "10:00" },
        { date: "2025-11-17", time: "15:00" }
      ],
      availableToday: false
    }
  ];
  
  // API Functions
  const DoctorAPI = {
    // Get all doctors
    getAllDoctors: () => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            data: doctors,
            total: doctors.length
          });
        }, 500); // Simulate network delay
      });
    },
  
    // Get doctors by speciality
    getDoctorsBySpeciality: (speciality) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const filtered = speciality === 'All Specialities' 
            ? doctors 
            : doctors.filter(doc => doc.speciality === speciality);
          
          resolve({
            success: true,
            data: filtered,
            total: filtered.length
          });
        }, 300);
      });
    },
  
    // Search doctors
    searchDoctors: (query) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const filtered = doctors.filter(doc =>
            doc.name.toLowerCase().includes(query.toLowerCase()) ||
            doc.clinic.toLowerCase().includes(query.toLowerCase()) ||
            doc.speciality.toLowerCase().includes(query.toLowerCase()) ||
            doc.qualification.toLowerCase().includes(query.toLowerCase())
          );
          
          resolve({
            success: true,
            data: filtered,
            total: filtered.length
          });
        }, 400);
      });
    },
  
    // Filter doctors
    filterDoctors: (filters) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          let filtered = [...doctors];
  
          // Apply filters
          if (filters.speciality && filters.speciality !== 'All Specialities') {
            filtered = filtered.filter(doc => doc.speciality === filters.speciality);
          }
          if (filters.state && filters.state !== 'All States') {
            filtered = filtered.filter(doc => doc.location.state === filters.state);
          }
          if (filters.gender) {
            filtered = filtered.filter(doc => doc.gender === filters.gender);
          }
          if (filters.minExperience) {
            filtered = filtered.filter(doc => doc.experience >= filters.minExperience);
          }
          if (filters.minRating) {
            filtered = filtered.filter(doc => doc.rating >= filters.minRating);
          }
          if (filters.maxFees) {
            filtered = filtered.filter(doc => doc.fees <= filters.maxFees);
          }
          if (filters.language && filters.language !== 'All Languages') {
            filtered = filtered.filter(doc => doc.languages.includes(filters.language));
          }
          if (filters.availableToday) {
            filtered = filtered.filter(doc => doc.availableToday === true);
          }
  
          resolve({
            success: true,
            data: filtered,
            total: filtered.length
          });
        }, 500);
      });
    },
  
    // Get doctor by ID
    getDoctorById: (id) => {
      return new Promise((resolve, reject) => {
        setTimeout(() => {
          const doctor = doctors.find(doc => doc.id === id);
          if (doctor) {
            resolve({
              success: true,
              data: doctor
            });
          } else {
            reject({
              success: false,
              error: 'Doctor not found'
            });
          }
        }, 300);
      });
    },
  
    // Get available specialities
    getSpecialities: () => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const specialities = [...new Set(doctors.map(doc => doc.speciality))];
          resolve({
            success: true,
            data: specialities
          });
        }, 200);
      });
    },
  
    // Get available states
    getStates: () => {
      return new Promise((resolve) => {
        setTimeout(() => {
          const states = [...new Set(doctors.map(doc => doc.location.state))];
          resolve({
            success: true,
            data: states
          });
        }, 200);
      });
    },
  
    // Book appointment
    bookAppointment: (doctorId, slot, patientInfo) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          // In a real app, this would save to database
          const bookingId = 'BK' + Date.now();
          resolve({
            success: true,
            data: {
              bookingId,
              doctorId,
              slot,
              patientInfo,
              status: 'confirmed',
              bookedAt: new Date().toISOString()
            }
          });
        }, 1000);
      });
    }
  };
  
  // Export for ES6 modules (frontend)
  export default DoctorAPI;
  
  // Export for CommonJS (Node.js/Express)
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = DoctorAPI;
  }
  
  // Export for browser global
  if (typeof window !== 'undefined') {
    window.DoctorAPI = DoctorAPI;
  }