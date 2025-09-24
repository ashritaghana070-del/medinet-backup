
import mongoose from 'mongoose';

const appointmentSchema = new mongoose.Schema({
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  doctorName: String,
  specialty: String,
  date: { type: String, required: true },
  timePeriod: { type: String, enum: ['Morning', 'Afternoon', 'Evening', 'Night'] },
  type: { type: String, enum: ['in-person', 'virtual'], required: true },
  status: { type: String, default: 'confirmed' },
  patient: {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    address: String,
    notes: String,
  },
  payment: {
    method: String,
    amount: Number,
    status: { type: String, default: 'pending' },
    transactionId: String,
  },
}, { timestamps: true });

const messageSchema = new mongoose.Schema({
  senderId: { type: mongoose.Schema.Types.ObjectId, required: true },
  receiverId: { type: mongoose.Schema.Types.ObjectId, required: true },
  message: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  isRead: { type: Boolean, default: false },
});

export const Appointment = mongoose.model('Appointment', appointmentSchema);
export const Message = mongoose.model('Message', messageSchema);








