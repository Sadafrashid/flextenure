const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const Merchant = require('../models/Merchant');
const { auth, merchantOnly } = require('../middleware/auth');

// POST /api/transactions - Merchant creates a new sale
router.post('/', auth, merchantOnly, async (req, res) => {
  try {
    const { customerEmail, productName, productPrice, cardLast4, cardBank, totalMonths } = req.body;
    const User = require('../models/User');
    const customer = await User.findOne({ email: customerEmail });
    if (!customer) return res.status(404).json({ error: 'Customer not found' });

    const merchant = await Merchant.findOne({ user: req.user._id });

    const pool1 = productPrice;
    const pool2 = Math.round(productPrice / (totalMonths || 12));
    const outstandingBalance = productPrice;

    const nextDebit = new Date();
    nextDebit.setMonth(nextDebit.getMonth() + 1);

    const transaction = await Transaction.create({
      merchant: merchant._id,
      customer: customer._id,
      productName,
      productPrice,
      pool1Amount: pool1,
      pool2Amount: pool2,
      totalMonths: totalMonths || 12,
      outstandingBalance,
      cardLast4,
      cardBank,
      nextDebitDate: nextDebit,
    });

    // Update merchant working capital (double the product price on day 1)
    await Merchant.findByIdAndUpdate(merchant._id, {
      $inc: {
        workingCapitalBalance: productPrice * 2,
        totalCustomers: 1,
        monthlyTransactionVolume: productPrice,
      },
    });

    res.status(201).json(transaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/transactions - Get all transactions for merchant
router.get('/', auth, merchantOnly, async (req, res) => {
  try {
    const merchant = await Merchant.findOne({ user: req.user._id });
    const transactions = await Transaction.find({ merchant: merchant._id })
      .populate('customer', 'name email phone')
      .sort('-createdAt');
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
