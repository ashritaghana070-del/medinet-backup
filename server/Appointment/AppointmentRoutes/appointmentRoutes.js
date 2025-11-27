import express from 'express';
import mongoose from 'mongoose';
import { body } from 'express-validator';
import Appointment from '../AppointmentModels/Appointment.js'; // ✅ Fixed import

const router = express.Router();

// ✅ VALIDATION MIDDLEWARE
const appointmentValidation = [
  body('patient.name').notEmpty().withMessage('Patient name is required'),
  body('patient.phone').notEmpty().withMessage('Patient phone is required'),
  body('patient.email').optional().isEmail().withMessage('Valid email is required'),
  body('department').notEmpty().withMessage('Department is required'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('time').notEmpty().withMessage('Time is required'),
  body('consultationType').isIn(['in-person', 'video', 'audio']).withMessage('Valid consultation type is required'),
  body('payment.method').isIn(['card', 'upi', 'cash']).withMessage('Valid payment method is required'),
  body('payment.amount').isNumeric().withMessage('Valid amount is required')
];

// ✅ CONTROLLER FUNCTIONS (since your import was failing)
const createAppointment = async (req, res) => {
  try {
    const appointmentData = {
      patient: {
        name: req.body.patient.name,
        email: req.body.patient.email || 'not-provided@example.com',
        phone: req.body.patient.phone
      },
      doctor: req.body.doctorId ? new mongoose.Types.ObjectId(req.body.doctorId) : new mongoose.Types.ObjectId(),
      hospital: req.body.hospitalId ? new mongoose.Types.ObjectId(req.body.hospitalId) : new mongoose.Types.ObjectId(),
      department: req.body.department,
      date: new Date(req.body.date),
      time: req.body.time,
      consultationType: req.body.consultationType,
      symptoms: req.body.symptoms || 'Not specified',
      payment: {
        method: req.body.payment.method,
        amount: req.body.payment.amount
      },
      appointmentId: 'APT' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase(),
      status: 'confirmed'
    };

    const appointment = new Appointment(appointmentData);
    const savedAppointment = await appointment.save();

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully!',
      data: savedAppointment,
      appointmentId: savedAppointment.appointmentId
    });
  } catch (error) {
    console.error('Appointment creation error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

const getPatientAppointments = async (req, res) => {
  try {
    const { patientEmail, patientPhone } = req.query;
    
    let query = {};
    if (patientEmail) {
      query['patient.email'] = patientEmail;
    }
    if (patientPhone) {
      query['patient.phone'] = patientPhone;
    }

    const appointments = await Appointment.find(query)
      .sort({ date: -1, time: -1 });

    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });
  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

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
        error: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      data: appointment
    });
  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['pending', 'confirmed', 'cancelled', 'completed'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid status'
      });
    }

    const appointment = await Appointment.findOneAndUpdate(
      { 
        $or: [
          { _id: req.params.id },
          { appointmentId: req.params.id }
        ]
      },
      { status },
      { new: true }
    );

    if (!appointment) {
      return res.status(404).json({
        success: false,
        error: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      message: `Appointment ${status} successfully`,
      data: appointment
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

const getAvailableSlots = async (req, res) => {
  try {
    // Mock available slots - you can implement real logic here
    const slots = [
      '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
      '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
      '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
    ];

    res.json({
      success: true,
      data: slots
    });
  } catch (error) {
    console.error('Get slots error:', error);
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// ✅ ADMIN FUNCTION - GET ALL APPOINTMENTS
const getAllAppointments = async (req, res) => {
  try {
    console.log('🔄 Admin fetching ALL appointments...');
    
    const appointments = await Appointment.find()
      .sort({ createdAt: -1 }); // Newest first
    
    console.log(`✅ Found ${appointments.length} appointments in database`);
    
    // Log first appointment for debugging
    if (appointments.length > 0) {
      console.log('📋 First appointment:', {
        id: appointments[0]._id,
        patient: appointments[0].patient?.name,
        doctor: appointments[0].doctor?.name,
        hospital: appointments[0].hospital?.name,
        status: appointments[0].status
      });
    } else {
      console.log('📭 No appointments found in database');
    }
    
    res.json({
      success: true,
      count: appointments.length,
      data: appointments
    });
    
  } catch (error) {
    console.error('❌ Admin get all appointments error:', error);
    res.status(500).json({
      success: false,
      error: 'Server error while fetching appointments',
      message: error.message
    });
  }
};

// ✅ ROUTES

// 1. TEST ROUTES
router.get('/test', (req, res) => {
  res.json({ success: true, message: 'Appointments API is working!' });
});

// 2. ADMIN ROUTE - GET ALL APPOINTMENTS (ADD THIS BEFORE DYNAMIC ROUTES)
router.get('/admin/all', getAllAppointments);

// 3. GET PATIENT APPOINTMENTS (for profile view)
router.get('/', getPatientAppointments);

// 4. CREATE APPOINTMENT
router.post('/', appointmentValidation, createAppointment);

// 5. GET AVAILABLE SLOTS
router.get('/slots/available', getAvailableSlots);

// 6. GET APPOINTMENT BY ID
router.get('/:id', getAppointmentById);

// 7. UPDATE APPOINTMENT STATUS
router.patch('/:id/status', updateAppointmentStatus);

// 8. SIMPLE BOOKING (backward compatibility)
router.post('/simple-booking', async (req, res) => {
  try {
    const appointmentData = {
      patient: {
        name: req.body.patientName,
        email: req.body.patientEmail || 'not-provided@example.com',
        phone: req.body.patientPhone
      },
      doctor: new mongoose.Types.ObjectId(),
      hospital: new mongoose.Types.ObjectId(),
      department: req.body.department || 'General',
      date: new Date(req.body.appointmentDate),
      time: req.body.appointmentTime,
      consultationType: req.body.consultationType || 'in-person',
      symptoms: req.body.symptoms || 'Not specified',
      payment: {
        method: req.body.paymentMethod || 'cash',
        amount: req.body.consultationFee || 0
      },
      appointmentId: 'APT' + Date.now() + Math.random().toString(36).substr(2, 5).toUpperCase(),
      status: 'confirmed'
    };

    const appointment = new Appointment(appointmentData);
    const savedAppointment = await appointment.save();

    res.json({
      success: true,
      message: 'Appointment booked successfully!',
      data: savedAppointment,
      appointmentId: savedAppointment.appointmentId
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
});

export default router;