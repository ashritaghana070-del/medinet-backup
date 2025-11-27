import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  patient: {
    name: { 
      type: String, 
      required: true,
      trim: true
    },
    email: { 
      type: String,
      required: true,
      trim: true,
      lowercase: true
    },
    phone: { 
      type: String, 
      required: true,
      trim: true
    },
    age: {
      type: Number,
      required: true
    },
    gender: {
      type: String,
      required: true,
      enum: ['Male', 'Female', 'Other']
    }
  },
  // ✅ This should store doctor details directly, not ObjectId
  doctor: {
    id: {
      type: Number,
      required: true
    },
    name: {
      type: String,
      required: true
    },
    specialization: {
      type: String,
      required: true
    },
    qualifications: [String],
    consultationFee: {
      type: Number,
      required: true
    }
  },
  // ✅ This should store hospital details directly, not ObjectId
  hospital: {
    name: {
      type: String,
      required: true
    },
    address: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    }
  },
  department: { 
    type: String, 
    required: true 
  },
  date: { 
    type: Date, 
    required: true 
  },
  time: { 
    type: String, 
    required: true 
  },
  consultationType: { 
    type: String, 
    enum: ['in-person', 'video', 'audio'], 
    required: true 
  },
  symptoms: { 
    type: String,
    trim: true
  },
  payment: {
    method: { 
      type: String, 
      enum: ['card', 'upi', 'cash'],
      required: true,
      default: 'cash'
    },
    amount: { 
      type: Number, 
      required: true 
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'completed'
    }
  },
  appointmentId: { 
    type: String, 
    required: true, 
    unique: true 
  },
  status: { 
    type: String, 
    required: true,
    enum: ['pending', 'confirmed', 'completed', 'cancelled', 'no-show'],
    default: 'confirmed'
  },
  cancellation: {
    reason: String,
    cancelledAt: Date,
    cancelledBy: {
      type: String,
      enum: ['patient', 'doctor', 'hospital']
    }
  }
}, {
  timestamps: true,
  collection: 'hospital_appointments'
});

// Indexes for better performance
appointmentSchema.index({ 'patient.phone': 1, createdAt: -1 });
appointmentSchema.index({ 'patient.email': 1 });
appointmentSchema.index({ 'doctor.id': 1 });
appointmentSchema.index({ date: 1, time: 1 });
appointmentSchema.index({ appointmentId: 1 });

export default mongoose.model('Appointment', appointmentSchema);