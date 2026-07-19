const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');
const { auth } = require('../middleware/auth');

// GET /api/customers/dashboard
router.get('/dashboard', auth, async (req, res) => {
  try {
    const transactions = await Transaction.find({ customer: req.user._id })
      .populate('merchant', 'businessName city')
      .sort('-createdAt');

    const totalOutstanding = transactions.reduce((acc, t) => acc + (t.outstandingBalance || 0), 0);
    const activeCount = transactions.filter((t) => t.status === 'active').length;

    res.json({ transactions, totalOutstanding, activeCount });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/customers/pay/:transactionId
router.post('/pay/:transactionId', auth, async (req, res) => {
  try {
    const { amount } = req.body;
    const transaction = await Transaction.findById(req.params.transactionId);
    if (!transaction) return res.status(404).json({ error: 'Transaction not found' });
    if (transaction.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const paymentAmount = amount || 0;
    transaction.outstandingBalance = Math.max(0, transaction.outstandingBalance - paymentAmount);
    transaction.paidMonths += 1;
    transaction.paymentHistory.push({
      month: transaction.paidMonths,
      amount: paymentAmount,
      date: new Date(),
      status: paymentAmount > 0 ? 'paid' : 'skipped',
    });

    if (transaction.outstandingBalance === 0) transaction.status = 'completed';

    await transaction.save();
    res.json(transaction);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
