const express = require('express');
const router = express.Router();
const Pilot = require('../models/Pilot');

// POST /api/pilot - Submit pilot application
router.post('/', async (req, res) => {
  try {
    const pilot = await Pilot.create(req.body);
    res.status(201).json({ success: true, message: 'Pilot application submitted! We\'ll contact you within 24 hours.', id: pilot._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/pilot/count
router.get('/count', async (req, res) => {
  try {
    const count = await Pilot.countDocuments();
    res.json({ count });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
