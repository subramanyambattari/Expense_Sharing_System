const express = require('express');
const router = express.Router();
const { readData } = require('../utils/storage');

// GET /transactions - Transaction history (all recorded expenses)
router.get('/', (req, res) => {
  try {
    const data = readData();
    const transactions = data.expenses.map((e) => ({
      ...e,
      paidByName: data.members.find((m) => m.id === e.paidBy)?.name || 'Unknown',
    }));
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
