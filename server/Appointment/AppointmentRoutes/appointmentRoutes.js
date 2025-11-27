import express from 'express';
import { body } from 'express-validator';
import {
  createAppointment,
  getPatientAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  getAvailableDoctors,
  getDoctorAvailableSlots
} from '../AppointmentControllers/appointmentController.js';

const router = express.Router();

// ✅ VALIDATION MIDDLEWARE
const appointmentValidation = [
  body('patient.name')
    .notEmpty().withMessage('Patient name is required')
    .isLength({ min: 2 }).withMessage('Name must be at least 2 characters'),
  
  body('patient.email')
    .isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  
  body('patient.phone')
    .notEmpty().withMessage('Phone number is required')
    .isMobilePhone().withMessage('Valid phone number is required'),
  
  body('patient.age')
    .isInt({ min: 1, max: 120 }).withMessage('Valid age is required'),
  
  body('patient.gender')
    .isIn(['Male', 'Female', 'Other']).withMessage('Valid gender is required'),
  
  body('doctorId')
    .isInt({ min: 1 }).withMessage('Valid doctor ID is required'),
  
  body('date')
    .isISO8601().withMessage('Valid date is required')
    .custom((value) => {
      const selectedDate = new Date(value);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        throw new Error('Appointment date cannot be in the past');
      }
      return true;
    }),
  
  body('time')
    .notEmpty().withMessage('Time is required'),
  
  body('consultationType')
    .isIn(['in-person', 'video', 'audio']).withMessage('Valid consultation type is required'),
  
  body('paymentMethod')
    .optional()
    .isIn(['card', 'upi', 'cash']).withMessage('Valid payment method is required')
];

const statusValidation = [
  body('status')
    .isIn(['pending', 'confirmed', 'completed', 'cancelled', 'no-show'])
    .withMessage('Valid status is required'),
  
  body('cancellationReason')
    .optional()
    .trim()
    .isLength({ min: 5 }).withMessage('Cancellation reason must be at least 5 characters'),
  
  body('cancelledBy')
    .optional()
    .isIn(['patient', 'doctor', 'hospital'])
    .withMessage('Valid cancelled by value is required')
];

// ✅ ROUTES

// 1. TEST ROUTE
router.get('/test', (req, res) => {
  res.json({ 
    success: true, 
    message: 'Appointments API is working!',
    timestamp: new Date().toISOString()
  });
});

// 2. GET AVAILABLE DOCTORS (Search doctors by specialization/city)
router.get('/doctors/available', getAvailableDoctors);

// 3. GET DOCTOR AVAILABLE SLOTS
router.get('/slots/available', getDoctorAvailableSlots);

// 4. CREATE APPOINTMENT
router.post('/', appointmentValidation, createAppointment);

// 5. GET PATIENT APPOINTMENTS (by phone/email)
router.get('/', getPatientAppointments);

// 6. GET APPOINTMENT BY ID (MongoDB ID or appointmentId)
router.get('/:id', getAppointmentById);

// 7. UPDATE APPOINTMENT STATUS
router.patch('/:id/status', statusValidation, updateAppointmentStatus);

// 8. SIMPLE BOOKING (backward compatibility - minimal validation)
router.post('/simple-booking', [
  body('patientName').notEmpty().withMessage('Patient name is required'),
  body('patientPhone').notEmpty().withMessage('Patient phone is required'),
  body('patientEmail').optional().isEmail().withMessage('Valid email is required'),
  body('doctorId').isInt({ min: 1 }).withMessage('Valid doctor ID is required'),
  body('appointmentDate').isISO8601().withMessage('Valid date is required'),
  body('appointmentTime').notEmpty().withMessage('Time is required')
], async (req, res) => {
  try {
    const {
      patientName,
      patientEmail,
      patientPhone,
      doctorId,
      appointmentDate,
      appointmentTime,
      consultationType = 'in-person',
      symptoms = 'Not specified',
      paymentMethod = 'cash'
    } = req.body;

    // Transform to match main appointment structure
    const appointmentData = {
      patient: {
        name: patientName,
        email: patientEmail || 'not-provided@example.com',
        phone: patientPhone,
        age: 25, // Default age for simple booking
        gender: 'Other' // Default gender for simple booking
      },
      doctorId: parseInt(doctorId),
      date: appointmentDate,
      time: appointmentTime,
      consultationType,
      symptoms,
      paymentMethod
    };

    // Use the main createAppointment function
    req.body = appointmentData;
    return createAppointment(req, res);
    
  } catch (error) {
    console.error('Simple booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error in simple booking',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// 9. HEALTH CHECK ROUTE
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Appointments service is healthy',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

export default router;