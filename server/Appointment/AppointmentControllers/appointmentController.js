import Appointment from '../AppointmentModels/Appointment.js';
import Doctor from '../AppointmentModels/Doctor.js';
import Hospital from '../AppointmentModels/Hospital.js';
import { validationResult } from 'express-validator';
import nodemailer from 'nodemailer';

// Create email transporter
const transporter = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

export const createAppointment = async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const {
      patient,
      hospitalId,
      doctorId,
      department,
      date,
      time,
      consultationType,
      symptoms,
      paymentMethod = 'cash'
    } = req.body;

    // Check doctor and get fee
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    // Check hospital
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found'
      });
    }

    // Check time slot availability
    const existingAppointment = await Appointment.findOne({
      doctor: doctorId,
      date: new Date(date),
      time: time,
      status: { $in: ['pending', 'confirmed'] }
    });

    if (existingAppointment) {
      return res.status(400).json({
        success: false,
        message: 'Time slot already booked'
      });
    }

    const consultationFee = doctor.fees[consultationType] || 0;

    // Create appointment
    const appointment = new Appointment({
      patient,
      hospital: hospitalId,
      doctor: doctorId,
      department,
      date: new Date(date),
      time,
      consultationType,
      payment: {
        amount: consultationFee,
        method: paymentMethod,
        status: paymentMethod === 'cash' ? 'completed' : 'pending'
      },
      notes: symptoms
    });

    await appointment.save();
    await appointment.populate('doctor hospital');

    // Send confirmation email
    try {
      await transporter.sendMail({
        from: process.env.EMAIL_FROM,
        to: patient.email,
        subject: `Appointment Confirmation - ${hospital.name}`,
        html: `
          <h2>Appointment Confirmed!</h2>
          <p>Dear ${patient.name},</p>
          <p>Your appointment has been successfully booked.</p>
          <h3>Appointment Details:</h3>
          <ul>
            <li><strong>Hospital:</strong> ${hospital.name}</li>
            <li><strong>Doctor:</strong> Dr. ${doctor.name}</li>
            <li><strong>Department:</strong> ${department}</li>
            <li><strong>Date:</strong> ${new Date(date).toLocaleDateString()}</li>
            <li><strong>Time:</strong> ${time}</li>
            <li><strong>Consultation Type:</strong> ${consultationType}</li>
            <li><strong>Fee:</strong> ₹${consultationFee}</li>
          </ul>
          <p>Thank you for choosing MediNet!</p>
        `
      });
    } catch (emailError) {
      console.log('Email sending failed:', emailError);
    }

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      data: appointment
    });

  } catch (error) {
    console.error('Create appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while creating appointment'
    });
  }
};

export const getPatientAppointments = async (req, res) => {
  try {
    const { patientPhone, patientEmail } = req.query;
    
    let query = {};
    if (patientPhone) query['patient.phone'] = patientPhone;
    if (patientEmail) query['patient.email'] = patientEmail;

    const appointments = await Appointment.find(query)
      .populate('doctor hospital')
      .sort({ date: -1, createdAt: -1 });

    res.json({
      success: true,
      data: appointments
    });

  } catch (error) {
    console.error('Get appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching appointments'
    });
  }
};

export const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('doctor hospital');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    res.json({
      success: true,
      data: appointment
    });

  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching appointment'
    });
  }
};

export const updateAppointmentStatus = async (req, res) => {
  try {
    const { status, cancellationReason } = req.body;

    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found'
      });
    }

    appointment.status = status;
    
    if (status === 'cancelled' && cancellationReason) {
      appointment.cancellation = {
        reason: cancellationReason,
        cancelledAt: new Date(),
        cancelledBy: 'patient'
      };
    }

    await appointment.save();
    await appointment.populate('doctor hospital');

    res.json({
      success: true,
      message: 'Appointment status updated',
      data: appointment
    });

  } catch (error) {
    console.error('Update appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while updating appointment'
    });
  }
};

export const getAvailableSlots = async (req, res) => {
  try {
    const { doctorId, date } = req.query;

    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: 'Doctor not found'
      });
    }

    const bookedAppointments = await Appointment.find({
      doctor: doctorId,
      date: new Date(date),
      status: { $in: ['pending', 'confirmed'] }
    }).select('time');

    const bookedSlots = bookedAppointments.map(apt => apt.time);
    const availableSlots = doctor.availability.filter(slot => 
      !bookedSlots.includes(slot)
    );

    res.json({
      success: true,
      data: availableSlots
    });

  } catch (error) {
    console.error('Get available slots error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching available slots'
    });
  }
};