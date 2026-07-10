import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { passphrase } = req.body;

  if (!passphrase) {
    return res.status(400).json({ error: 'Passphrase is required.' });
  }

  try {
    const hash = process.env.ADMIN_PASSPHRASE_HASH || '$2b$10$wyR4.9wGQVZcy1dqVyYsFOep/jZSbko1fZ7ynBCl6ZyKUiykwjNPq';
    const secret = process.env.JWT_SECRET || 'akash_roy_developer_secret_key_98765';

    // Verify passphrase using bcrypt
    const match = await bcrypt.compare(passphrase, hash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid admin credentials.' });
    }

    // Sign JWT token
    const token = jwt.sign(
      { role: 'admin' },
      secret,
      { expiresIn: '1d' } // Expires in 24 hours
    );

    res.json({ success: true, token });
  } catch (error) {
    console.error('Login authorization error:', error);
    res.status(500).json({ error: 'Server error during authentication.' });
  }
});

export default router;
