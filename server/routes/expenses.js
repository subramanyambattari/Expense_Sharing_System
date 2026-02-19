const express = require('express');
const router = express.Router();
const { readData, writeData } = require('../utils/storage');

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// GET /expenses - List all expenses (transaction history)
router.get('/', (req, res) => {
  try {
    const data = readData();
    const expenses = data.expenses.map((e) => ({
      ...e,
      paidByName: data.members.find((m) => m.id === e.paidBy)?.name || 'Unknown',
    }));
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /expenses - Add a new expense
router.post('/', (req, res) => {
  try {
    const { paidBy, amount, description } = req.body;
    if (!paidBy || amount == null) {
      return res.status(400).json({ error: 'paidBy and amount are required' });
    }
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      return res.status(400).json({ error: 'Amount must be a positive number' });
    }
    const data = readData();
    const payerExists = data.members.some((m) => m.id === paidBy);
    if (!payerExists) {
      return res.status(400).json({ error: 'Invalid paidBy member' });
    }
    if (data.members.length < 2) {
      return res.status(400).json({ error: 'Need at least 2 members to add an expense' });
    }
    const expense = {
      id: generateId(),
      paidBy,
      amount: numAmount,
      description: typeof description === 'string' ? description.trim() : '',
      date: new Date().toISOString(),
    };
    data.expenses.push(expense);
    writeData(data);
    const paidByName = data.members.find((m) => m.id === paidBy)?.name || 'Unknown';
    res.status(201).json({ ...expense, paidByName });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
