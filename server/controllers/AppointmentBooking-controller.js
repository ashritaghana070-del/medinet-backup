

import { Appointment } from '../models/AppointmentBooking.js';
import Doctor from '../models/Doctor.js';
import createError from 'http-errors';

export const appointmentController = {
  bookAppointment: async (req, res, next) => {
    try {
      const { doctorId, date, timePeriod, type, patient, payment } = req.body;
      const doctor = await Doctor.findById(doctorId);
      if (!doctor) throw createError(404, 'Doctor not found');

      const appointment = new Appointment({
        doctorId,
        doctorName: doctor.firstName + ' ' + doctor.lastName,
        specialty: doctor.specialization,
        date,
        timePeriod,
        type,
        patient,
        payment: { ...payment, amount: type === 'virtual' ? doctor.virtualFee : doctor.consultationFee },
      });

      await appointment.save();
      res.status(201).json({ message: 'Appointment booked successfully', appointment });
    } catch (err) {
      next(err);
    }
  },

  getAppointmentsByStatus: async (req, res, next) => {
    try {
      const { status } = req.params;
      const appointments = await Appointment.find({ status }).populate('doctorId', 'firstName lastName specialization image');
      res.json(appointments);
    } catch (err) {
      next(err);
    }
  },

  getAllAppointments: async (req, res, next) => {
    try {
      const appointments = await Appointment.find().populate('doctorId', 'firstName lastName specialization image');
      res.json(appointments);
    } catch (err) {
      next(err);
    }
  },

  getAppointmentById: async (req, res, next) => {
    try {
      const appointment = await Appointment.findById(req.params.id).populate('doctorId', 'firstName lastName specialization image');
      if (!appointment) throw createError(404, 'Appointment not found');
      res.json(appointment);
    } catch (err) {
      next(err);
    }
  },

  cancelAppointment: async (req, res, next) => {
    try {
      const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        { status: 'cancelled' },
        { new: true }
      );
      if (!appointment) throw createError(404, 'Appointment not found');
      res.json({ message: 'Appointment cancelled successfully', appointment });
    } catch (err) {
      next(err);
    }
  },

  rescheduleAppointment: async (req, res, next) => {
    try {
      const { date, timePeriod } = req.body;
      const appointment = await Appointment.findByIdAndUpdate(
        req.params.id,
        { date, timePeriod },
        { new: true }
      );
      if (!appointment) throw createError(404, 'Appointment not found');
      res.json({ message: 'Appointment rescheduled successfully', appointment });
    } catch (err) {
      next(err);
    }
  },
};