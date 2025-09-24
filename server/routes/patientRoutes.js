
import express from 'express';
import { patientController } from '../controllers/patient-Controller.js';
import { authMiddleware, restrictToVerified } from '../middleware/Patient-authMiddleware.js';

const router = express.Router();

router.post('/register', patientController.registerPatient);
router.post('/verify-otp', patientController.verifyOtp);
router.post('/resend-otp', patientController.resendOtp);
router.post('/login', patientController.loginPatient);
router.post('/logout', authMiddleware, patientController.logout);
router.post('/forgot-password', patientController.forgotPassword);
router.post('/reset-password', patientController.resetPassword);
router.get('/profile', authMiddleware, restrictToVerified, patientController.getPatientProfile);
router.put('/profile', authMiddleware, restrictToVerified, patientController.updatePatientProfile);

export default router;