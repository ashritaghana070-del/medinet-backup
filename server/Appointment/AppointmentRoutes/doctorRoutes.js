// routes/doctors.js - FIXED VERSION
import express from 'express';
import { 
  odishaDoctors, 
  getDoctorById, 
  getDoctorsBySpecialization, 
  getDoctorsByCity,
  getAllSpecializations,
  getAllHospitals,
  getDoctorsByHospital
} from '../Data/odishadata.js';

const router = express.Router();

// GET all doctors with filtering - FIXED VERSION
router.get('/', (req, res) => {
  const { specialization, city, hospital } = req.query;
  
  console.log('🔍 Doctors API called with params:', { specialization, city, hospital });
  
  let doctors = odishaDoctors;
  
  // Apply filters only if they are provided
  if (specialization && specialization !== 'undefined') {
    console.log('🎯 Filtering by specialization:', specialization);
    doctors = doctors.filter(doctor => 
      doctor.specialization.toLowerCase() === specialization.toLowerCase()
    );
  }
  
  if (city && city !== 'undefined') {
    console.log('🏙️ Filtering by city:', city);
    doctors = doctors.filter(doctor => 
      doctor.city.toLowerCase() === city.toLowerCase()
    );
  }
  
  if (hospital && hospital !== 'undefined') {
    console.log('🏥 Filtering by hospital:', hospital);
    doctors = doctors.filter(doctor => 
      doctor.hospital.toLowerCase().includes(hospital.toLowerCase())
    );
  }

  console.log(`✅ Found ${doctors.length} doctors after filtering`);
  
  // If no doctors found with hospital filter, try without hospital filter
  if (doctors.length === 0 && hospital) {
    console.log('🔄 No doctors found with hospital filter, trying without hospital filter...');
    doctors = odishaDoctors.filter(doctor => 
      specialization ? doctor.specialization.toLowerCase() === specialization.toLowerCase() : true
    );
    console.log(`✅ Found ${doctors.length} doctors without hospital filter`);
  }

  const responseData = doctors.map(doctor => ({
    id: doctor.id,
    name: `Dr. ${doctor.firstName} ${doctor.lastName}`,
    specialization: doctor.specialization,
    hospital: doctor.hospital,
    city: doctor.city,
    consultationFee: doctor.consultationFee,
    yearsOfExperience: doctor.yearsOfExperience,
    rating: doctor.rating,
    qualifications: doctor.qualifications,
    image: doctor.image,
    about: doctor.about,
    languages: doctor.language
  }));

  res.json({
    success: true,
    count: doctors.length,
    data: responseData,
    filtersApplied: {
      specialization: !!specialization,
      hospital: !!hospital,
      city: !!city
    }
  });
});

// GET all specializations
router.get('/specializations/all', (req, res) => {
  const specializations = getAllSpecializations();
  console.log('🎯 Available specializations:', specializations);
  res.json({
    success: true,
    data: specializations
  });
});

// GET all hospitals
router.get('/hospitals/all', (req, res) => {
  const hospitals = getAllHospitals();
  res.json({
    success: true,
    data: hospitals
  });
});

// GET doctors by specialization only (for testing)
router.get('/by-specialization/:specialization', (req, res) => {
  const { specialization } = req.params;
  const doctors = odishaDoctors.filter(doctor => 
    doctor.specialization.toLowerCase() === specialization.toLowerCase()
  );
  
  res.json({
    success: true,
    specialization,
    count: doctors.length,
    data: doctors.map(doctor => ({
      id: doctor.id,
      name: `Dr. ${doctor.firstName} ${doctor.lastName}`,
      specialization: doctor.specialization,
      hospital: doctor.hospital
    }))
  });
});

export default router;