import express from 'express';
import jwt from 'jsonwebtoken';
import Message from '../models/Message.js';
import Stats from '../models/Stats.js';

const router = express.Router();

// Middleware to authenticate admin JWT token
const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: 'Token authorization is required.' });
  }

  const token = authHeader.replace('Bearer ', '').trim();
  const secret = process.env.JWT_SECRET || 'akash_roy_developer_secret_key_98765';

  try {
    const decoded = jwt.verify(token, secret);
    if (decoded.role !== 'admin') {
      return res.status(403).json({ error: 'Forbidden. Admin access required.' });
    }
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Access token is invalid or expired.' });
  }
};

// POST /api/contact - Submit form message
router.post('/', async (req, res) => {
  const { name, email, message } = req.body;

  // Simple validation checks
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields (name, email, message) are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  try {
    // Save Message
    const newMessage = await Message.create({ name, email, message });

    // Increment Stats counter
    let stats = await Stats.findOne({});
    if (!stats) {
      await Stats.create({ pageViews: 0, messagesCount: 1 });
    } else {
      stats.messagesCount += 1;
      await stats.save();
    }

    res.status(201).json({ success: true, message: 'Message logged successfully.', data: newMessage });
  } catch (error) {
    res.status(500).json({ error: 'Server error processing contact message.' });
  }
});

// GET /api/contact/messages - Protected Admin retrieve messages
router.get('/messages', authenticateAdmin, async (req, res) => {
  try {
    const messages = await Message.find().sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: 'Server error retrieving contact messages.' });
  }
});

// DELETE /api/contact/messages/:id - Protected Admin delete message
router.delete('/messages/:id', authenticateAdmin, async (req, res) => {
  try {
    const deleted = await Message.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Message not found.' });
    }
    res.json({ success: true, message: 'Message deleted successfully.' });
  } catch (error) {
    res.status(500).json({ error: 'Server error deleting message.' });
  }
});

export default router;
