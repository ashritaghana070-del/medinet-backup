

import express from 'express';
import { doctorController } from '../controllers/doctor-controller.js';
import { protect } from '../middleware/doctor-authMiddleware.js';

const router = express.Router();

router.post('/register', doctorController.registerDoctor);
router.post('/login', doctorController.loginDoctor);
router.post('/forgot-password', doctorController.forgotPassword);
router.post('/reset-password', doctorController.resetPassword);
router.get('/me', protect, doctorController.getCurrentDoctor);
router.get('/', doctorController.getAllDoctors);
router.get('/:id', doctorController.getDoctorById);
router.post('/', doctorController.createDoctor);

export default router;