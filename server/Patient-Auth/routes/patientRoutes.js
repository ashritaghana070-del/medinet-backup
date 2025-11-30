// routes/patientRoutes.js
import express from 'express';
import { patientController } from '../controllers/patient-Controller.js';
import { authMiddleware, restrictToVerified } from '../middleware/Patient-authMiddleware.js';

const router = express.Router();

// Public routes
router.post('/register', patientController.registerPatient);
router.post('/verify-otp', patientController.verifyOtp);
router.post('/resend-otp', patientController.resendOtp);
router.post('/login', patientController.loginPatient);
router.post('/forgot-password', patientController.forgotPassword);
router.post('/reset-password', patientController.resetPassword);

// Protected routes (require authentication)
router.post('/logout', authMiddleware, patientController.logout);
router.get('/profile', authMiddleware, patientController.getPatientProfile);
router.put('/profile', authMiddleware, patientController.updatePatientProfile);

// Additional routes for enhanced functionality (TODO: implement these controllers)
// router.get('/medical-history', authMiddleware, patientController.getMedicalHistory);
// router.post('/medical-history', authMiddleware, patientController.addMedicalRecord);
// router.get('/appointments', authMiddleware, patientController.getAppointments);
// router.get('/emergency-contact', authMiddleware, patientController.getEmergencyContact);
// router.put('/emergency-contact', authMiddleware, patientController.updateEmergencyContact);

// Admin/superuser routes (if needed)
// router.get('/all', authMiddleware, restrictToVerified, patientController.getAllPatients); // Only for verified users with admin role

export default router;