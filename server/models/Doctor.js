// import mongoose from 'mongoose';
// import bcrypt from 'bcryptjs';
// import crypto from 'crypto';
// import { nanoid } from 'nanoid';

// const UniqueToken = () => {
//   const randomDigits = Math.floor(1000 + Math.random() * 9000); 
//   return `med#${randomDigits}`;
// };

// const doctorSchema = new mongoose.Schema({
//   firstName: { type: String, required: true, trim: true },
//   lastName: { type: String, required: true, trim: true },
//   email: { 
//     type: String, 
//     required: true, 
//     unique: true,
//     lowercase: true,
//     validate: {
//       validator: (email) => /^\S+@\S+\.\S+$/.test(email),
//       message: 'Invalid email format'
//     }
//   },
//   phone: { type: String, required: true },
//   dob: { type: Date, required: true },
//   gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
//   licenseNumber: { type: String, required: true, unique: true },
//   specialization: { type: String, required: true },
//   yearsOfExperience: { type: Number, required: true, min: 0 },
//   qualifications: [{ type: String }],
//   hospital: { type: String, required: true },
//   address: { type: String, required: true },
//   city: { type: String, required: true },
//   state: { type: String, required: true },
//   zipCode: { type: String, required: true },
//   password: { type: String, required: true, select: false },
//   passwordResetToken: String,
//    consultationFee: Number,
//   virtualFee: Number,
//   rating: Number,
//   image: String,
//   passwordResetExpires: Date,
//   uniqueToken: {   type: String,
//     default: UniqueToken,
//     unique: true 
//   },
// }, {
//   timestamps: true 
// });

// // Hash password before saving
// doctorSchema.pre('save', async function(next) {
//   try {
//     if (this.isModified('password')) {
//       const salt = await bcrypt.genSalt(10);
//       this.password = await bcrypt.hash(this.password, salt);
//     }
//     next();
//   } catch (err) {
//     next(err);
//   }
// });

// // Method to compare passwords
// doctorSchema.methods.comparePassword = async function(candidatePassword) {
//   return await bcrypt.compare(candidatePassword, this.password);
// };

// // Generate password reset token
// doctorSchema.methods.generatePasswordResetToken = function() {
//   const token = crypto.randomBytes(20).toString('hex');
//   this.passwordResetToken = token;
//   this.passwordResetExpires = Date.now() + 30 * 60 * 1000; // 30 minutes
//   return token;
// };

// // Method to check if password was changed after token was issued
// doctorSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
//   if (this.updatedAt) {
//     const changedTimestamp = parseInt(this.updatedAt.getTime() / 1000, 10);
//     return JWTTimestamp < changedTimestamp;
//   }
//   return false;
// };

// export default mongoose.model('Doctor', doctorSchema);









import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { nanoid } from 'nanoid';

const UniqueToken = () => `med#${Math.floor(1000 + Math.random() * 9000)}`;

const doctorSchema = new mongoose.Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, required: true, trim: true },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    validate: {
      validator: (email) => /^\S+@\S+\.\S+$/.test(email),
      message: 'Invalid email format'
    }
  },
  phone: { type: String, required: true },
  dob: { type: Date, required: true },
  gender: { type: String, enum: ['Male', 'Female', 'Other'], required: true },
  licenseNumber: { type: String, required: true, unique: true },
  specialization: { type: String, required: true },
  yearsOfExperience: { type: Number, required: true, min: 0 },
  qualifications: [{ type: String }],
  hospital: { type: String, required: true },
  address: { type: String, required: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  zipCode: { type: String, required: true },
  password: { type: String, required: true, select: false },
  passwordResetToken: String,
  consultationFee: Number,
  virtualFee: Number,
  rating: Number,
  image: String,
  passwordResetExpires: Date,
  uniqueToken: { type: String, default: UniqueToken, unique: true },
}, { timestamps: true });

doctorSchema.pre('save', async function(next) {
  if (this.isModified('password')) {
    this.password = await bcrypt.hash(this.password, 10);
  }
  next();
});

doctorSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

doctorSchema.methods.generatePasswordResetToken = function() {
  const token = crypto.randomBytes(20).toString('hex');
  this.passwordResetToken = token;
  this.passwordResetExpires = Date.now() + 30 * 60 * 1000; // 30 minutes
  return token;
};

doctorSchema.methods.changedPasswordAfter = function(JWTTimestamp) {
  if (this.updatedAt) {
    const changedTimestamp = parseInt(this.updatedAt.getTime() / 1000, 10);
    return JWTTimestamp < changedTimestamp;
  }
  return false;
};

export default mongoose.model('Doctor', doctorSchema);