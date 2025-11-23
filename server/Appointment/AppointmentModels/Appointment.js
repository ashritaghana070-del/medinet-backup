import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patient: {
    name: { type: String, required: true },
    email: { type: String },
    phone: { type: String, required: true }
  },
  doctor: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  hospital: { type: mongoose.Schema.Types.ObjectId, ref: 'Hospital', required: true },
  department: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  consultationType: { type: String, enum: ['in-person', 'video', 'audio'], required: true },
  symptoms: { type: String },
  payment: {
    method: { 
      type: String, 
      enum: ['card', 'upi', 'cash'], // ✅ Added specific payment methods
      required: true 
    },
    amount: { type: Number, required: true }
  },
  appointmentId: { type: String, required: true, unique: true },
  status: { type: String, required: true }
}, {
  timestamps: true,
  collection: 'hospital_appointments'
});

export default mongoose.model('Appointment', appointmentSchema);