import { verifyToken } from '../config/jwt.js';
import Doctor from '../models/Doctor.js';
import createError from 'http-errors';

export const protect = async (req, res, next) => {
  try {
    let token;
    
    // Get token from header or cookie
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    } else if (req.cookies.jwt) {
      token = req.cookies.jwt;
    }

    if (!token) {
      return next(createError(401, 'Not authorized, no token provided'));
    }

    // Verify token
    const decoded = verifyToken(token);
    if (!decoded) {
      return next(createError(401, 'Not authorized, invalid token'));
    }

    // Check if doctor still exists
    const doctor = await Doctor.findById(decoded.id);
    if (!doctor) {
      return next(createError(401, 'Doctor not found'));
    }

    // Check if password was changed after token was issued
    if (doctor.changedPasswordAfter(decoded.iat)) {
      return next(createError(401, 'Password was changed. Please log in again.'));
    }

    req.user = doctor;
    next();
  } catch (err) {
    console.error('Authentication error:', err);
    next(createError(401, 'Not authorized, token failed'));
  }
};

// Role-based authorization
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(createError(403, 'You do not have permission to perform this action'));
    }
    next();
  };
};