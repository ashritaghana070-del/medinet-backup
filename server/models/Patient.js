
import mongoose from 'mongoose';

const patientSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, unique: true, sparse: true },
  password: { type: String, required: true },
  otp: { type: String },
  otpExpires: { type: Date },
  isVerified: { type: Boolean, default: false },
  lastLogin: { type: Date },
  lastLogout: { type: Date },
  resetPasswordToken: { type: String },
  resetPasswordExpires: { type: Date },
  bloodGroup: { type: String, enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] },
  allergies: [{ name: String, severity: String, reaction: String }],
  medications: [{ name: String, dosage: String, frequency: String }],
  address: { type: String },
  city: { type: String },
  state: { type: String },
  zipCode: { type: String },
  country: { type: String },
  profileImage: { type: String },
  primaryDoctor: { type: String },
  emergencyContact: { name: String, relationship: String, phone: String },
  conditions: [{ name: String, diagnosedDate: Date }],
  labResults: [{ testName: String, date: Date, result: String }],
  visitHistory: [{ date: Date, doctor: String, reason: String, type: String, status: String }],
  doctorsNotes: [{ doctor: String, date: Date, note: String }],
  imaging: [{ type: String, date: Date, url: String }],
  vaccines: [{ name: String, date: Date }],
}, { timestamps: true });

export default mongoose.model('Patient', patientSchema);