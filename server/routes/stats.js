import express from 'express';
import Stats from '../models/Stats.js';

const router = express.Router();

// GET /api/stats
router.get('/', async (req, res) => {
  try {
    let stats = await Stats.findOne({});
    if (!stats) {
      stats = await Stats.create({ pageViews: 0, messagesCount: 0 });
    }
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Server error retrieving system stats.' });
  }
});

// POST /api/stats/view
router.post('/view', async (req, res) => {
  try {
    let stats = await Stats.findOne({});
    if (!stats) {
      stats = await Stats.create({ pageViews: 1, messagesCount: 0 });
    } else {
      stats.pageViews += 1;
      await stats.save();
    }
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: 'Server error incrementing view count.' });
  }
});

export default router;
