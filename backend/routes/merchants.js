const express = require('express');
const router = express.Router();
const Merchant = require('../models/Merchant');
const { auth, merchantOnly } = require('../middleware/auth');

// GET /api/merchants/dashboard
router.get('/dashboard', auth, merchantOnly, async (req, res) => {
  try {
    const merchant = await Merchant.findOne({ user: req.user._id });
    if (!merchant) return res.status(404).json({ error: 'Merchant profile not found' });
    res.json(merchant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/merchants/profile
router.post('/profile', auth, async (req, res) => {
  try {
    const merchant = await Merchant.findOneAndUpdate(
      { user: req.user._id },
      { ...req.body, user: req.user._id },
      { new: true, upsert: true, runValidators: true }
    );
    res.json(merchant);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/merchants/stats
router.get('/stats', auth, merchantOnly, async (req, res) => {
  try {
    const merchant = await Merchant.findOne({ user: req.user._id });
    res.json({
      workingCapital: merchant?.workingCapitalBalance || 0,
      totalCustomers: merchant?.totalCustomers || 0,
      monthlyVolume: merchant?.monthlyTransactionVolume || 0,
      pilotStatus: merchant?.pilotStatus || 'pending',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
