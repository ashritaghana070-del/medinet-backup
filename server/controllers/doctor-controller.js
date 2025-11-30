

import Doctor from '../models/Doctor.js';
import { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from '../schemas/doctorSchemas.js';
import { sendPasswordResetEmail } from '../Patient-Auth/services/emailService.js';
import { generateToken } from '../config/jwt.js';
import createError from 'http-errors';

export const doctorController = {
  registerDoctor: async (req, res, next) => {
    try {
      const { error } = registerSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const existingDoctor = await Doctor.findOne({
        $or: [{ email: req.body.email }, { licenseNumber: req.body.licenseNumber }],
      });
      if (existingDoctor) throw createError(409, 'Doctor with this email or license number already exists');

      const doctor = new Doctor(req.body);
      await doctor.save();

      res.status(201).json({
        message: 'Registration successful',
        doctor: { id: doctor._id, firstName: doctor.firstName, lastName: doctor.lastName, email: doctor.email },
      });
    } catch (err) {
      next(err);
    }
  },

  loginDoctor: async (req, res, next) => {
    try {
      const { error } = loginSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const doctor = await Doctor.findOne({ email: req.body.email, uniqueToken: req.body.uniqueToken }).select('+password');
      if (!doctor || !(await doctor.comparePassword(req.body.password))) {
        throw createError(401, 'Invalid credentials');
      }

      const token = generateToken({ id: doctor._id, role: 'doctor' });
      res.json({
        message: 'Login successful',
        token,
        doctor: { id: doctor._id, firstName: doctor.firstName, lastName: doctor.lastName, email: doctor.email },
      });
    } catch (err) {
      next(err);
    }
  },

  forgotPassword: async (req, res, next) => {
    try {
      const { error } = forgotPasswordSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const doctor = await Doctor.findOne({ email: req.body.email });
      if (!doctor) throw createError(404, 'Doctor not found');

      const resetToken = doctor.generatePasswordResetToken();
      await doctor.save();
      await sendPasswordResetEmail(doctor.email, resetToken);

      res.json({ message: 'Password reset email sent' });
    } catch (err) {
      next(err);
    }
  },

  resetPassword: async (req, res, next) => {
    try {
      const { error } = resetPasswordSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const doctor = await Doctor.findOne({
        passwordResetToken: req.body.token,
        passwordResetExpires: { $gt: Date.now() },
      });
      if (!doctor) throw createError(400, 'Invalid or expired reset token');

      doctor.password = req.body.password;
      doctor.passwordResetToken = undefined;
      doctor.passwordResetExpires = undefined;
      await doctor.save();

      res.json({ message: 'Password reset successful' });
    } catch (err) {
      next(err);
    }
  },

  getCurrentDoctor: async (req, res, next) => {
    try {
      const doctor = await Doctor.findById(req.user.id).select('-password');
      if (!doctor) throw createError(404, 'Doctor not found');
      res.json(doctor);
    } catch (err) {
      next(err);
    }
  },

  getAllDoctors: async (req, res, next) => {
    try {
      const doctors = await Doctor.find();
      res.json(doctors);
    } catch (err) {
      next(err);
    }
  },

  getDoctorById: async (req, res, next) => {
    try {
      const doctor = await Doctor.findById(req.params.id);
      if (!doctor) throw createError(404, 'Doctor not found');
      res.json(doctor);
    } catch (err) {
      next(err);
    }
  },

  createDoctor: async (req, res, next) => {
    try {
      const doctor = new Doctor(req.body);
      await doctor.save();
      res.status(201).json({ message: 'Doctor created successfully', doctor });
    } catch (err) {
      next(err);
    }
  },
};