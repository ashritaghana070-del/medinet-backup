
import Joi from 'joi';

export const registerSchema = Joi.object({
  fullName: Joi.string().required(),
  email: Joi.string().email(),
  phone: Joi.string(),
  password: Joi.string().min(6).required(),
  dateOfBirth: Joi.date().required(),
  gender: Joi.string().required(),
}).or("email", "phone");

export const loginSchema = Joi.object({
  identifier: Joi.alternatives().try(
    Joi.string().email().trim().lowercase(),
    Joi.string().pattern(/^[0-9]{10,15}$/)
  ).required().messages({
    'alternatives.match': 'Identifier must be a valid email or phone number'
  }),
  password: Joi.string().required()
});

export const verifyEmailSchema = Joi.object({
  otp: Joi.string().length(6).pattern(/^[0-9]+$/).required()
});

export const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().trim().lowercase().required()
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().length(64).pattern(/^[A-Za-z0-9-_]+$/).required(),
  newPassword: Joi.string()
    .min(8)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/)
    .required()
    .messages({
      'string.pattern.base': 'Password must include uppercase, lowercase, number, and special character'
    }),
  confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required().messages({
    'any.only': 'Passwords do not match'
  })
});


export const updateProfileSchema = Joi.object({
  fullName: Joi.string().min(3).max(100).required(),
  dateOfBirth: Joi.date().iso().required(),
  gender: Joi.string().valid('Male', 'Female', 'Other').required(),
  email: Joi.string().email().required(),
  phone: Joi.string().pattern(/^[0-9]{10,15}$/).optional().allow(''),
  address: Joi.string().max(200).optional().allow(''),
  city: Joi.string().max(100).optional().allow(''),
  state: Joi.string().max(100).optional().allow(''),
  zipCode: Joi.string().max(20).optional().allow(''),
  country: Joi.string().max(100).optional().allow(''),
  bloodGroup: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-').optional().allow(''),
  primaryDoctor: Joi.string().max(100).optional().allow(''),
});




