import Patient from '../models/Patient.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { generateToken } from '../config/jwt.js';
import RefreshToken from '../models/RefreshToken.js';
import { registerSchema, loginSchema, verifyEmailSchema, forgotPasswordSchema, resetPasswordSchema, updateProfileSchema } from '../schemas/patientSchemas.js';
import { sendVerificationEmail, sendPasswordResetEmail } from '../services/emailService.js';
import createError from 'http-errors';

export const patientController = {
  registerPatient: async (req, res, next) => {
    try {
      const { error } = registerSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const { fullName, dateOfBirth, gender, email, phone, password } = req.body;
      const query = [{ email }];
      if (phone) query.push({ phone });

      const existingPatient = await Patient.findOne({ $or: query });
      if (existingPatient) throw createError(409, 'Email or phone already registered');

      const otp = crypto.randomInt(100000, 999999).toString();
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      const hashedPassword = await bcrypt.hash(password, 10);

      const patient = new Patient({
        fullName, dateOfBirth, gender, email, phone, password: hashedPassword, otp, otpExpires,
      });
      await patient.save();
      await sendVerificationEmail(email || phone, otp);

      const token = generateToken({ id: patient._id });
      res.status(201).json({
        message: 'Registration successful. Please verify your account.',
        token,
        patient: { id: patient._id },
      });
    } catch (err) {
      next(err);
    }
  },

  verifyOtp: async (req, res, next) => {
    try {
      const { error } = verifyEmailSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const { otp } = req.body;
      const patient = await Patient.findOne({ otp, otpExpires: { $gt: new Date() } });
      if (!patient) throw createError(400, 'Invalid or expired OTP');

      patient.isVerified = true;
      patient.otp = undefined;
      patient.otpExpires = undefined;
      await patient.save();

      res.json({ message: 'Verification successful' });
    } catch (err) {
      next(err);
    }
  },

  resendOtp: async (req, res, next) => {
    try {
      const { email, phone } = req.body;
      if (!email && !phone) throw createError(400, 'Email or phone required');

      const patient = await Patient.findOne({ $or: [{ email }, { phone }] });
      if (!patient) throw createError(404, 'Patient not found');
      if (patient.isVerified) throw createError(400, 'Account already verified');

      const otp = crypto.randomInt(100000, 999999).toString();
      const otpExpires = new Date(Date.now() + 10 * 60 * 1000);
      patient.otp = otp;
      patient.otpExpires = otpExpires;
      await patient.save();

      await sendVerificationEmail(email || phone, otp);
      res.json({ message: 'New OTP sent successfully' });
    } catch (err) {
      next(err);
    }
  },

  loginPatient: async (req, res, next) => {
    try {
      const { error } = loginSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const { identifier, password } = req.body;
      const patient = await Patient.findOne({ $or: [{ email: identifier }, { phone: identifier }] });
      if (!patient || !await bcrypt.compare(password, patient.password)) {
        throw createError(401, 'Invalid credentials');
      }
      if (!patient.isVerified) throw createError(401, 'Please verify your account first');

      const token = generateToken({ id: patient._id });
      res.json({ message: 'Login successful', token, patient: { id: patient._id, isVerified: patient.isVerified } });
    } catch (err) {
      next(err);
    }
  },

  forgotPassword: async (req, res, next) => {
    try {
      const { error } = forgotPasswordSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const { email } = req.body;
      const patient = await Patient.findOne({ email });
      if (!patient) throw createError(404, 'Patient not found');

      const resetToken = crypto.randomBytes(32).toString('hex');
      patient.resetPasswordToken = resetToken;
      patient.resetPasswordExpires = new Date(Date.now() + 60 * 60 * 1000);
      await patient.save();

      await sendPasswordResetEmail(email, resetToken);
      res.json({ message: 'Password reset email sent' });
    } catch (err) {
      next(err);
    }
  },

  resetPassword: async (req, res, next) => {
    try {
      const { error } = resetPasswordSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const { token, newPassword } = req.body;
      const patient = await Patient.findOne({
        resetPasswordToken: token,
        resetPasswordExpires: { $gt: new Date() },
      });
      if (!patient) throw createError(400, 'Invalid or expired reset token');

      patient.password = await bcrypt.hash(newPassword, 10);
      patient.resetPasswordToken = undefined;
      patient.resetPasswordExpires = undefined;
      await patient.save();

      res.json({ message: 'Password reset successful' });
    } catch (err) {
      next(err);
    }
  },

  getPatientProfile: async (req, res, next) => {
    try {
      const patient = await Patient.findById(req.user.id).select('-password -otp -otpExpires -resetPasswordToken -resetPasswordExpires');
      if (!patient) throw createError(404, 'Patient not found');
      res.json(patient);
    } catch (err) {
      next(err);
    }
  },

  updatePatientProfile: async (req, res, next) => {
    try {
      const { error } = updateProfileSchema.validate(req.body);
      if (error) throw createError(400, error.details[0].message);

      const patient = await Patient.findByIdAndUpdate(
        req.user.id,
        { $set: req.body },
        { new: true, runValidators: true }
      ).select('-password -otp -otpExpires -resetPasswordToken -resetPasswordExpires');
      if (!patient) throw createError(404, 'Patient not found');

      res.json(patient);
    } catch (err) {
      next(err);
    }
  },

  logout: async (req, res, next) => {
    try {
      const { refreshToken } = req.body;
      if (!refreshToken) throw createError(400, 'Refresh token is required');

      await RefreshToken.findOneAndDelete({ token: refreshToken });
      await Patient.findByIdAndUpdate(req.user.id, { lastLogout: new Date() });

      res.json({ success: true, message: 'Logged out successfully' });
    } catch (err) {
      next(err);
    }
  },
};