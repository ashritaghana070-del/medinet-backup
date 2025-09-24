import express from 'express';
import { register, login, verifyToken, getProfile } from '../controllers/serviceProvider-Controller.js';
import upload from '../middleware/upload.js'; 
import multer from 'multer'; 

const router = express.Router();

// Register route with file upload
router.post('/register', (req, res, next) => {
  upload.single('registrationProof')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      return res.status(400).json({
        success: false,
        message: `File upload error: ${err.message}`,
      });
    } else if (err) {
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }
    next();
  });
}, register);

// Login
router.post('/login', login);

// Protected profile route
router.get('/profile', verifyToken, getProfile);

export default router;
