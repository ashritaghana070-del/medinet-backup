import ServiceProvider from '../models/ServiceproviderAdmin.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';

// Register Service Provider
export const register = async (req, res) => {
  try {
    // Validation
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array(),
      });
    }

    const {
      organizationName,
      organizationType,
      workRole,
      email,
      phone,
      address,
      city,
      state,
      country,
      password,
      confirmPassword,
      termsAccepted,
    } = req.body;

    if (password !== confirmPassword) {
      return res.status(400).json({ success: false, message: 'Passwords do not match' });
    }

    if (!termsAccepted || termsAccepted === 'false') {
      return res.status(400).json({ success: false, message: 'You must accept terms and conditions' });
    }

    // Check email existence
    const existingProvider = await ServiceProvider.findOne({ email });
    if (existingProvider) {
      return res.status(409).json({ success: false, message: 'Email already registered' });
    }

    // Save file if uploaded
    let registrationProof = null;
    if (req.file) {
      registrationProof = {
        filename: req.file.filename,
        originalName: req.file.originalname,
        path: req.file.path,
        mimetype: req.file.mimetype,
        size: req.file.size,
      };
    }

    const serviceProvider = new ServiceProvider({
      organizationName,
      organizationType,
      workRole,
      email,
      phone,
      address,
      city,
      state,
      country,
      password, // Let Mongoose middleware hash it
      registrationProof,
      termsAccepted: true,
    });

    await serviceProvider.save();

    res.status(201).json({
      success: true,
      message: 'Registration successful. Save your security token.',
      data: {
        id: serviceProvider._id,
        email: serviceProvider.email,
        organizationName: serviceProvider.organizationName,
        uniqueToken: serviceProvider.uniqueToken,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    let message = 'Internal server error';
    if (error.name === 'ValidationError') {
      message = Object.values(error.errors).map(err => err.message).join(', ');
    } else if (error.code === 11000) {
      message = 'Duplicate email address';
    }
    res.status(500).json({ success: false, message, error: error.message });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password, uniqueToken } = req.body;

    const serviceProvider = await ServiceProvider.findOne({ email }).select('+password');
    if (!serviceProvider) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Verify password
    const isPasswordValid = await bcrypt.compare(password, serviceProvider.password);
    if (!isPasswordValid) {
      return res.status(401).json({ success: false, message: 'Invalid password' });
    }

    // Verify token
    if (serviceProvider.uniqueToken !== uniqueToken) {
      return res.status(401).json({ success: false, message: 'Invalid unique token' });
    }

    // Generate JWT
    const jwtToken = jwt.sign(
      {
        providerId: serviceProvider._id,
        email: serviceProvider.email,
        organization: serviceProvider.organizationName,
      },
      process.env.JWT_SECRET || 'your_jwt_secret_key_here',
      { expiresIn: '24h' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        token: jwtToken,
        provider: {
          id: serviceProvider._id,
          organizationName: serviceProvider.organizationName,
          organizationType: serviceProvider.organizationType,
          email: serviceProvider.email,
          phone: serviceProvider.phone,
        },
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// Verify Token Middleware
export const verifyToken = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) return res.status(401).json({ success: false, message: 'No token provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your_jwt_secret_key_here');
    req.provider = decoded;
    next();
  } catch (error) {
    res.status(401).json({ success: false, message: 'Invalid token' });
  }
};

// Get Profile
export const getProfile = async (req, res) => {
  try {
    const provider = await ServiceProvider.findById(req.provider.providerId).select('-password -uniqueToken');
    if (!provider) return res.status(404).json({ success: false, message: 'Provider not found' });

    res.json({ success: true, data: provider });
  } catch (error) {
    console.error('Profile error:', error);
    res.status(500).json({ success: false, message: 'Internal server error' });
  }
};

// Export all functions as default
export default {
  register,
  login,
  verifyToken,
  getProfile,
};