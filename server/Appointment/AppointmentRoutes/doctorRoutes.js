import express from 'express';
import {
  getDoctorsByHospitalAndDepartment,
  getDoctorById
} from '../AppointmentControllers/doctorController.js';

const router = express.Router();

router.get('/', getDoctorsByHospitalAndDepartment);
router.get('/:id', getDoctorById);

export default router;