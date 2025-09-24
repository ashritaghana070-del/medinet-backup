

import express from 'express';
import { appointmentController  } from '../controllers/AppointmentBooking-controller.js';
import { messageController } from '../controllers/message-controller.js';

const router = express.Router();

router.get('/', appointmentController.getAllAppointments);
router.get('/:status', appointmentController.getAppointmentsByStatus);
router.get('/id/:id', appointmentController.getAppointmentById);
router.post('/', appointmentController.bookAppointment);
router.put('/:id/cancel', appointmentController.cancelAppointment);
router.put('/:id/reschedule', appointmentController.rescheduleAppointment);
router.post('/messages', messageController.sendMessage);
router.get('/messages/:user1/:user2', messageController.getMessages);

export default router;