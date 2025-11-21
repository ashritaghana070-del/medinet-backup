import express from 'express';
import mongoose from 'mongoose';
import { body } from 'express-validator';
import {
  createAppointment,
  getPatientAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  getAvailableSlots
} from '../AppointmentControllers/appointmentController.js';

// ✅ IMPORT FROM AppointmentModels/Appointment.js
let Appointment;
try {
  const module = await import('../AppointmentModels/Appointment.js');
  Appointment = module.default;
  console.log('✅ Appointment model loaded successfully from AppointmentModels/Appointment.js');
} catch (error) {
  console.error('❌ Error importing Appointment model:', error.message);
}

const router = express.Router();

// ✅ ALL SPECIFIC ROUTES MUST COME FIRST

// 1. Simple test route
router.post('/test-simple-post', (req, res) => {
  console.log('🎯 TEST-SIMPLE-POST ROUTE HIT!');
  res.json({
    success: true,
    message: 'Simple POST route is working!',
    timestamp: new Date().toISOString()
  });
});

// 2. Simple booking route - SAVES TO DATABASE
router.post('/simple-booking', async (req, res) => {
  try {
    console.log('🎯 SIMPLE-BOOKING ROUTE HIT!');
    console.log('📦 Received data:', req.body);
    
    // Use the Appointment that's already imported at the top
    if (!Appointment) {
      throw new Error('Appointment model not loaded');
    }
    
    // Create appointment data
    const appointmentData = {
      patient: {
        name: req.body.patientName,
        email: req.body.patientEmail || 'not-provided@example.com',
        phone: req.body.patientPhone
      },
      doctor: new mongoose.Types.ObjectId(), // Required field - fake ID
      hospital: new mongoose.Types.ObjectId(), // Required field - fake ID
      department: req.body.department,
      date: req.body.appointmentDate,
      time: req.body.appointmentTime,
      consultationType: req.body.consultationType,
      symptoms: req.body.symptoms || 'Not specified',
      payment: {
        method: 'cash', // Required
        amount: req.body.consultationFee || 0 // Required
      },
      appointmentId: 'APT' + Date.now() + Math.random().toString(36).substr(2, 3).toUpperCase(),
      status: 'pending' // Use valid status
    };

    console.log('💾 Attempting to save to database...');

    // Save to MongoDB
    const appointment = new Appointment(appointmentData);
    const savedAppointment = await appointment.save();

    console.log('✅ SUCCESS: Saved to MongoDB!');
    console.log('   - Document ID:', savedAppointment._id);
    console.log('   - Appointment ID:', savedAppointment.appointmentId);
    console.log('   - Collection: hospital_appointments');
    
    res.json({
      success: true,
      message: 'Appointment saved to database successfully!',
      data: savedAppointment,
      appointmentId: savedAppointment.appointmentId,
      mongoId: savedAppointment._id,
      collection: 'hospital_appointments'
    });
    
  } catch (error) {
    console.error('❌ Database save error:', error);
    
    // Show specific validation errors
    let errorMessage = error.message;
    if (error.errors) {
      const fieldErrors = Object.keys(error.errors).map(field => 
        `${field}: ${error.errors[field].message}`
      );
      errorMessage = fieldErrors.join(', ');
    }
    
    res.status(500).json({
      success: false,
      error: errorMessage,
      message: 'Failed to save appointment to database'
    });
  }
});

// 3. Test routes - BOTH GET AND POST
router.get('/test-working', (req, res) => {
  console.log('🎯 GET TEST-WORKING ROUTE HIT SUCCESSFULLY!');
  res.json({
    success: true,
    message: 'GET Test route is working!',
    timestamp: new Date().toISOString(),
    method: 'GET'
  });
});

router.post('/test-working', (req, res) => {
  console.log('🎯 POST TEST-WORKING ROUTE HIT SUCCESSFULLY!');
  res.json({
    success: true,
    message: 'POST Test route is working!',
    receivedData: req.body,
    timestamp: new Date().toISOString(),
    method: 'POST'
  });
});

// 4. Check schema route
router.get('/check-schema', async (req, res) => {
  try {
    if (!Appointment) return res.json({ error: 'Model not loaded' });
    
    const schema = Appointment.schema;
    const statusEnum = schema.path('status')?.enumValues || ['unknown'];
    
    res.json({
      success: true,
      statusValues: statusEnum,
      message: 'Schema check successful'
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. List all available routes
router.get('/list-routes', (req, res) => {
  const routes = [
    { method: 'GET', path: '/api/appointments/test-working', description: 'Test connection' },
    { method: 'POST', path: '/api/appointments/test-working', description: 'Test with data' },
    { method: 'GET', path: '/api/appointments/check-schema', description: 'Check schema values' },
    { method: 'GET', path: '/api/appointments/list-routes', description: 'List all routes' },
    { method: 'POST', path: '/api/appointments/simple-booking', description: 'Book appointment (simple)' },
    { method: 'POST', path: '/api/appointments/book-appointment', description: 'Book appointment (main)' },
    { method: 'POST', path: '/api/appointments/debug-test', description: 'Debug route' }
  ];
  
  res.json({
    success: true,
    message: 'Available routes',
    routes: routes
  });
});

// 6. Main booking route
router.get('/book-appointment', (req, res) => {
  console.log('🎯 GET BOOK-APPOINTMENT ROUTE HIT!');
  res.json({
    success: true,
    message: 'GET book-appointment route is working! Use POST for actual booking.',
    timestamp: new Date().toISOString()
  });
});

router.post('/book-appointment', async (req, res) => {
  try {
    console.log('🎯 BOOK-APPOINTMENT ROUTE HIT!');
    console.log('📦 Received data:', req.body);
    
    if (!Appointment) throw new Error('Appointment model not loaded');
    
    const appointmentData = {
      patient: {
        name: req.body.patientName,
        email: req.body.patientEmail || 'not-provided@example.com',
        phone: req.body.patientPhone
      },
      doctor: new mongoose.Types.ObjectId(),
      hospital: new mongoose.Types.ObjectId(),
      department: req.body.department,
      date: req.body.appointmentDate,
      time: req.body.appointmentTime,
      consultationType: req.body.consultationType,
      symptoms: req.body.symptoms || 'Not specified',
      payment: {
        method: 'cash',
        amount: req.body.consultationFee || 0
      },
      appointmentId: 'APT' + Date.now(),
      status: 'pending'
    };

    console.log('💾 Attempting to save...');

    const appointment = new Appointment(appointmentData);
    const savedAppointment = await appointment.save();

    console.log('✅ SUCCESS: Saved to MongoDB! ID:', savedAppointment._id);
    
    res.json({
      success: true,
      message: 'Appointment booked successfully!',
      data: savedAppointment,
      appointmentId: savedAppointment.appointmentId,
      mongoId: savedAppointment._id
    });
    
  } catch (error) {
    console.error('❌ Booking error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

// 7. Debug route
router.post('/debug-test', (req, res) => {
  console.log('🎯 DEBUG ROUTE HIT!');
  res.json({
    success: true,
    message: 'Debug route working!',
    receivedData: req.body
  });
});

// 8. Other specific routes
router.get('/slots', getAvailableSlots);

// ✅ NOW THE EXISTING ROUTES

// 9. POST / - Create appointment
const appointmentValidation = [
  body('patient.name').notEmpty().withMessage('Patient name is required'),
  body('patient.phone').notEmpty().withMessage('Patient phone is required'),
  body('patient.email').isEmail().withMessage('Valid email is required'),
  body('hospitalId').isMongoId().withMessage('Valid hospital ID is required'),
  body('doctorId').isMongoId().withMessage('Valid doctor ID is required'),
  body('department').notEmpty().withMessage('Department is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('time').notEmpty().withMessage('Time is required'),
  body('consultationType').isIn(['in-person', 'video', 'audio']).withMessage('Valid consultation type is required')
];

router.post('/', appointmentValidation, createAppointment);

// 10. GET / - Get all appointments
router.get('/', getPatientAppointments);

// 🚨 DYNAMIC ROUTES MUST BE ABSOLUTELY LAST

// 11. GET /:id - Get appointment by ID
router.get('/:id', getAppointmentById);

// 12. PUT /:id/status - Update appointment status
router.put('/:id/status', updateAppointmentStatus);

export default router;