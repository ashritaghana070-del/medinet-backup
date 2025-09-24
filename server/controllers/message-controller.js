import { Message } from '../models/AppointmentBooking.js';
import createError from 'http-errors';

export const messageController = {
  sendMessage: async (req, res, next) => {
    try {
      const { senderId, receiverId, message } = req.body;
      const newMessage = new Message({ senderId, receiverId, message });
      await newMessage.save();
      res.status(201).json({ success: true, message: 'Message sent successfully', newMessage });
    } catch (err) {
      next(err);
    }
  },

  getMessages: async (req, res, next) => {
    try {
      const { user1, user2 } = req.params;
      const messages = await Message.find({
        $or: [
          { senderId: user1, receiverId: user2 },
          { senderId: user2, receiverId: user1 },
        ],
      }).sort({ timestamp: 1 });
      res.json(messages);
    } catch (err) {
      next(err);
    }
  },
};