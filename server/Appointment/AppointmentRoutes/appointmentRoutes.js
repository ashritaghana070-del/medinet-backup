import express from 'express';
import { body, validationResult } from 'express-validator';
import Appointment from '../AppointmentModels/Appointment.js';
import { getDoctorById } from '../Data/odishadata.js';

const router = express.Router();

// ✅ VALIDATION MIDDLEWARE
const appointmentValidation = [
  body('patient.name').notEmpty().trim().withMessage('Patient name is required'),
  body('patient.phone').notEmpty().trim().withMessage('Patient phone is required'),
  body('patient.email').optional().isEmail().withMessage('Valid email is required'),
  body('patient.age').isInt({ min: 1, max: 120 }).withMessage('Valid age is required'),
  body('patient.gender').isIn(['Male', 'Female', 'Other']).withMessage('Valid gender is required'),
  body('doctorId').isInt({ min: 1 }).withMessage('Valid doctor ID is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('time').notEmpty().withMessage('Time is required'),
  body('consultationType').isIn(['in-person', 'video', 'audio']).withMessage('Valid consultation type is required')
];

// ✅ GENERATE APPOINTMENT ID
const generateAppointmentId = () => {
  const timestamp = Date.now().toString();
  const random = Math.random().toString(36).substring(2, 8).toUpperCase();
  return `APT${timestamp.slice(-6)}${random}`;
};

// ✅ NEW: GET APPOINTMENTS BY HOSPITAL NAME
const getAppointmentsByHospital = async (req, res) => {
  try {
    const { hospitalName } = req.params;
    
    if (!hospitalName) {
      return res.status(400).json({
        success: false,
        message: 'Hospital name is required'
      });
    }

    console.log(`🏥 Fetching appointments for hospital: ${hospitalName}`);

    // Decode URL encoded hospital name
    const decodedHospitalName = decodeURIComponent(hospitalName);
    
    // Find appointments by hospital name (case-insensitive)
    const appointments = await Appointment.find({
      'hospital.name': { 
        $regex: new RegExp(decodedHospitalName, 'i') 
      }
    })
    .sort({ date: -1, createdAt: -1 })
    .limit(100); // Limit for performance

    console.log(`✅ Found ${appointments.length} appointments for hospital: ${decodedHospitalName}`);

    res.json({
      success: true,
      count: appointments.length,
      data: appointments,
      hospital: decodedHospitalName
    });

  } catch (error) {
    console.error('❌ Get appointments by hospital error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching hospital appointments',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ✅ NEW: GET HOSPITAL DASHBOARD STATISTICS
const getHospitalDashboardStats = async (req, res) => {
  try {
    const { hospitalName } = req.params;
    
    if (!hospitalName) {
      return res.status(400).json({
        success: false,
        message: 'Hospital name is required'
      });
    }

    const decodedHospitalName = decodeURIComponent(hospitalName);
    
    // Get all appointments for the hospital
    const appointments = await Appointment.find({
      'hospital.name': { 
        $regex: new RegExp(decodedHospitalName, 'i') 
      }
    });

    // Calculate statistics
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const stats = {
      totalAppointments: appointments.length,
      pendingAppointments: appointments.filter(apt => apt.status === 'pending').length,
      completedAppointments: appointments.filter(apt => apt.status === 'completed').length,
      confirmedAppointments: appointments.filter(apt => apt.status === 'confirmed').length,
      cancelledAppointments: appointments.filter(apt => apt.status === 'cancelled').length,
      totalRevenue: appointments.reduce((sum, apt) => sum + (apt.payment?.amount || 0), 0),
      todayAppointments: appointments.filter(apt => {
        const aptDate = new Date(apt.date);
        return aptDate >= today && aptDate < tomorrow;
      }).length
    };

    console.log(`📊 Dashboard stats for ${decodedHospitalName}:`, stats);

    res.json({
      success: true,
      data: stats,
      hospital: decodedHospitalName
    });

  } catch (error) {
    console.error('❌ Get hospital dashboard stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching dashboard statistics'
    });
  }
};

// ✅ CREATE APPOINTMENT - FIXED TO SAVE DOCTOR NAME & DETAILS
const createAppointment = async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const {
      patient,
      doctorId,
      date,
      time,
      consultationType,
      symptoms,
      paymentMethod = 'cash'
    } = req.body;

    console.log('📥 Creating appointment for doctor ID:', doctorId);

    // ✅ FIND DOCTOR FROM YOUR ODISHA DOCTORS DATA
    const doctor = getDoctorById(parseInt(doctorId));
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    console.log('✅ Found doctor:', `Dr. ${doctor.firstName} ${doctor.lastName}`);

    // ✅ FIXED: Proper date handling for time slot check
    const appointmentDate = new Date(date);
    const startOfDay = new Date(appointmentDate);
    startOfDay.setUTCHours(0, 0, 0, 0);
    
    const endOfDay = new Date(appointmentDate);
    endOfDay.setUTCHours(23, 59, 59, 999);

    // ✅ CHECK IF TIME SLOT IS AVAILABLE
    const existingAppointment = await Appointment.findOne({
      'doctor.id': doctor.id,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      },
      time: time,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: 'This time slot is already booked. Please choose another time.'
      });
    }

    // ✅ CREATE APPOINTMENT DATA WITH COMPLETE DOCTOR DETAILS
    const appointmentData = {
      patient: {
        name: patient.name.trim(),
        email: patient.email.toLowerCase().trim(),
        phone: patient.phone.trim(),
        age: parseInt(patient.age),
        gender: patient.gender
      },
      // ✅ STORE COMPLETE DOCTOR DETAILS (NOT ObjectId)
      doctor: {
        id: doctor.id,
        name: `Dr. ${doctor.firstName} ${doctor.lastName}`,
        specialization: doctor.specialization,
        qualifications: doctor.qualifications || [],
        consultationFee: doctor.consultationFee,
        yearsOfExperience: doctor.yearsOfExperience,
        rating: doctor.rating
      },
      // ✅ STORE COMPLETE HOSPITAL DETAILS
      hospital: {
        name: doctor.hospital,
        address: doctor.address,
        city: doctor.city,
        state: doctor.state,
        zipCode: doctor.zipCode
      },
      department: doctor.specialization,
      date: appointmentDate,
      time: time,
      consultationType: consultationType,
      symptoms: symptoms || 'Not specified',
      payment: {
        method: paymentMethod,
        amount: doctor.consultationFee,
        status: paymentMethod === 'cash' ? 'completed' : 'pending'
      },
      appointmentId: generateAppointmentId(),
      status: 'confirmed'
    };

    console.log('💾 Saving appointment with doctor:', appointmentData.doctor.name);
    console.log('🏥 Hospital:', appointmentData.hospital.name);

    // Create and save appointment
    const appointment = new Appointment(appointmentData);
    const savedAppointment = await appointment.save();

    console.log('✅ Appointment saved successfully!');
    console.log('📋 Appointment details:', {
      id: savedAppointment._id,
      appointmentId: savedAppointment.appointmentId,
      patient: savedAppointment.patient.name,
      doctor: savedAppointment.doctor.name,
      hospital: savedAppointment.hospital.name,
      date: savedAppointment.date,
      time: savedAppointment.time
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      data: savedAppointment,
      appointmentId: savedAppointment.appointmentId
    });

  } catch (error) {
    console.error('❌ Appointment creation error:', error);
    
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'Appointment ID already exists. Please try again.'
      });
    }
    
    res.status(500).json({
      success: false,
      message: 'Server error while creating appointment',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ✅ GET PATIENT APPOINTMENTS - NOW INCLUDES DOCTOR NAMES
const getPatientAppointments = async (req, res) => {
  try {
    const { patientPhone, patientEmail } = req.query;
    
    if (!patientPhone && !patientEmail) {
      return res.status(400).json({
        success: false,
        message: 'Please provide either phone number or email'
      });
    }

    let query = {};
    if (patientPhone) query['patient.phone'] = patientPhone;
    if (patientEmail) query['patient.email'] = patientEmail.toLowerCase();

    console.log('🔍 Fetching appointments with query:', query);

    const appointments = await Appointment.find(query)
      .sort({ date: -1, createdAt: -1 });

    console.log('✅ Found appointments:', appointments.length);
    
    // Log appointment details for debugging
    appointments.forEach((apt, index) => {
      console.log(`📋 Appointment ${index + 1}:`, {
        patient: apt.patient.name,
        doctor: apt.doctor.name,
        hospital: apt.hospital.name,
        date: apt.date,
        time: apt.time,
        status: apt.status
      });
    });

    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });

  } catch (error) {
    console.error('❌ Get appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching appointments'
    });
  }
};

// ✅ GET APPOINTMENT BY ID
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({ 
      $or: [
        { _id: req.params.id },
        { appointmentId: req.params.id }
      ]
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    console.log('📋 Appointment details:', {
      doctor: appointment.doctor.name,
      hospital: appointment.hospital.name,
      patient: appointment.patient.name
    });

    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching appointment'
    });
  }
};

// ✅ UPDATE APPOINTMENT STATUS
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status, cancellationReason, cancelledBy = 'patient' } = req.body;

    const appointment = await Appointment.findOne({
      $or: [
        { _id: req.params.id },
        { appointmentId: req.params.id }
      ]
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    console.log('🔄 Updating appointment status:', {
      from: appointment.status,
      to: status,
      appointmentId: appointment.appointmentId,
      doctor: appointment.doctor.name
    });

    appointment.status = status;
    
    if (status === 'cancelled') {
      appointment.cancellation = {
        reason: cancellationReason || 'No reason provided',
        cancelledAt: new Date(),
        cancelledBy: cancelledBy
      };
    }

    await appointment.save();

    res.json({
      success: true,
      message: `Appointment ${status} successfully`,
      data: appointment
    });

  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating appointment'
    });
  }
};

// ✅ GET ALL APPOINTMENTS (ADMIN)
const getAllAppointments = async (req, res) => {
  try {
    console.log('🔄 Admin fetching ALL appointments...');
    
    const appointments = await Appointment.find()
      .sort({ createdAt: -1 });
    
    console.log(`✅ Found ${appointments.length} appointments`);
    
    // Log detailed appointment information
    appointments.forEach((apt, index) => {
      console.log(`📋 ${index + 1}.`, {
        appointmentId: apt.appointmentId,
        patient: apt.patient.name,
        doctor: apt.doctor.name,
        hospital: apt.hospital.name,
        date: apt.date.toISOString().split('T')[0],
        time: apt.time,
        status: apt.status,
        fee: `₹${apt.payment.amount}`
      });
    });
    
    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });
    
  } catch (error) {
    console.error('❌ Admin get all appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching appointments'
    });
  }
};

// ✅ SIMPLE BOOKING - FIXED VERSION
const simpleBooking = async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      patientPhone,
      patientAge,
      patientGender,
      doctorId,
      appointmentDate,
      appointmentTime,
      consultationType = 'in-person',
      symptoms = 'Not specified',
      paymentMethod = 'cash'
    } = req.body;

    // ✅ FIND DOCTOR FROM YOUR DATA
    const doctor = getDoctorById(parseInt(doctorId));
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // ✅ FIXED: Proper date handling for time slot check
    const date = new Date(appointmentDate);
    const startOfDay = new Date(date);
    startOfDay.setUTCHours(0, 0, 0, 0);
    
    const endOfDay = new Date(date);
    endOfDay.setUTCHours(23, 59, 59, 999);

    // ✅ CHECK TIME SLOT AVAILABILITY
    const existingAppointment = await Appointment.findOne({
      'doctor.id': doctor.id,
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      },
      time: appointmentTime,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: 'This time slot is already booked. Please choose another time.'
      });
    }

    const appointmentData = {
      patient: {
        name: patientName.trim(),
        email: patientEmail || 'not-provided@example.com',
        phone: patientPhone.trim(),
        age: parseInt(patientAge),
        gender: patientGender
      },
      // ✅ STORE DOCTOR DETAILS
      doctor: {
        id: doctor.id,
        name: `Dr. ${doctor.firstName} ${doctor.lastName}`,
        specialization: doctor.specialization,
        qualifications: doctor.qualifications || [],
        consultationFee: doctor.consultationFee,
        yearsOfExperience: doctor.yearsOfExperience,
        rating: doctor.rating
      },
      // ✅ STORE HOSPITAL DETAILS
      hospital: {
        name: doctor.hospital,
        address: doctor.address,
        city: doctor.city,
        state: doctor.state,
        zipCode: doctor.zipCode
      },
      department: doctor.specialization,
      date: date,
      time: appointmentTime,
      consultationType: consultationType,
      symptoms: symptoms,
      payment: {
        method: paymentMethod,
        amount: doctor.consultationFee,
        status: paymentMethod === 'cash' ? 'completed' : 'pending'
      },
      appointmentId: generateAppointmentId(),
      status: 'confirmed'
    };

    const appointment = new Appointment(appointmentData);
    const savedAppointment = await appointment.save();

    console.log('✅ Simple booking successful:', {
      appointmentId: savedAppointment.appointmentId,
      patient: savedAppointment.patient.name,
      doctor: savedAppointment.doctor.name
    });

    res.json({
      success: true,
      message: 'Appointment booked successfully!',
      data: savedAppointment,
      appointmentId: savedAppointment.appointmentId
    });
  } catch (error) {
    console.error('Simple booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating appointment',
      error: error.message
    });
  }
};

// ✅ FIXED: GET DOCTOR AVAILABLE SLOTS - PROPER DATE HANDLING
const getAvailableSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.query;
    
    console.log('🕒 SLOTS REQUEST:', { doctorId, date });

    if (!doctorId || !date) {
      return res.status(400).json({
        success: false,
        message: 'Doctor ID and date are required'
      });
    }

    const doctor = getDoctorById(parseInt(doctorId));
    if (!doctor) {
      console.log('❌ Doctor not found for ID:', doctorId);
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    console.log('✅ Found doctor:', doctor.name);

    // ✅ FIXED: Create proper date range for MongoDB query
    const selectedDate = new Date(date);
    const startOfDay = new Date(selectedDate);
    startOfDay.setUTCHours(0, 0, 0, 0);
    
    const endOfDay = new Date(selectedDate);
    endOfDay.setUTCHours(23, 59, 59, 999);

    console.log('📅 Date range for query:', {
      startOfDay: startOfDay.toISOString(),
      endOfDay: endOfDay.toISOString(),
      inputDate: date
    });

    // ✅ FIXED: Get booked appointments using date range
    const bookedAppointments = await Appointment.find({
      'doctor.id': parseInt(doctorId),
      date: {
        $gte: startOfDay,
        $lte: endOfDay
      },
      status: { $in: ['pending', 'confirmed'] }
    }).select('time date');

    console.log('📋 Found booked appointments:', bookedAppointments.length);
    console.log('🔒 Booked times:', bookedAppointments.map(apt => apt.time));

    // Define all possible time slots
    const allSlots = [
      '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', 
      '11:00 AM', '11:30 AM', '12:00 PM', '12:30 PM',
      '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
      '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM'
    ];

    const availableSlots = allSlots.filter(slot => 
      !bookedAppointments.some(apt => apt.time === slot)
    );

    console.log('🎯 Available slots:', availableSlots);
    console.log('📊 Summary:', {
      totalSlots: allSlots.length,
      bookedSlots: bookedAppointments.length,
      availableSlots: availableSlots.length
    });

    res.json({
      success: true,
      data: {
        doctor: {
          id: doctor.id,
          name: `Dr. ${doctor.firstName} ${doctor.lastName}`,
          specialization: doctor.specialization
        },
        date: date,
        availableSlots,
        bookedSlots: bookedAppointments.map(apt => apt.time),
        totalSlots: allSlots.length,
        availableCount: availableSlots.length,
        consultationFee: doctor.consultationFee
      }
    });

  } catch (error) {
    console.error('❌ Get available slots error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching available slots',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// ✅ TEST SLOTS ENDPOINT - For debugging
const testSlots = async (req, res) => {
  try {
    const { doctorId = '1', date = new Date().toISOString().split('T')[0] } = req.query;
    
    console.log('🧪 TEST SLOTS:', { doctorId, date });
    
    const doctor = getDoctorById(parseInt(doctorId));
    if (!doctor) {
      return res.json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Get all appointments to see what's in DB
    const allAppointments = await Appointment.find({
      'doctor.id': parseInt(doctorId)
    }).select('time date status doctor');

    res.json({
      success: true,
      testData: {
        doctor: doctor.name,
        requestedDate: date,
        allAppointments: allAppointments,
        totalAppointmentsInDB: allAppointments.length
      }
    });

  } catch (error) {
    console.error('Test slots error:', error);
    res.status(500).json({
      success: false,
      message: 'Test error',
      error: error.message
    });
  }
};

// ✅ ROUTES

// Test route
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Appointments API is working!',
    timestamp: new Date().toISOString()
  });
});

// Test slots endpoint
router.get('/test-slots', testSlots);

// ✅ NEW: Hospital-specific routes
router.get('/hospital/:hospitalName', getAppointmentsByHospital);
router.get('/dashboard/stats/:hospitalName', getHospitalDashboardStats);

// Admin route - get all appointments
router.get('/admin/all', getAllAppointments);

// Get patient appointments
router.get('/', getPatientAppointments);

// Create appointment (main endpoint)
router.post('/', appointmentValidation, createAppointment);

// Get available time slots
router.get('/slots/available', getAvailableSlots);

// Get appointment by ID
router.get('/:id', getAppointmentById);

// Update appointment status
router.patch('/:id/status', updateAppointmentStatus);

// Simple booking (alternative endpoint)
router.post('/simple-booking', simpleBooking);

export default router;