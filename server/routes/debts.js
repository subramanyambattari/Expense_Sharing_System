const express = require('express');
const router = express.Router();
const { readData } = require('../utils/storage');

/**
 * Calculate pair-wise debts from expenses.
 * - Equal split: each member owes amount/n to the payer
 * - Cancel mutual debts: if A owes B and B owes A, show only net
 */
function calculateDebts(members, expenses) {
  const n = members.length;
  const idToIndex = {};
  members.forEach((m, i) => (idToIndex[m.id] = i));

  // debt[i][j] = amount member i owes member j
  const debt = Array(n)
    .fill(null)
    .map(() => Array(n).fill(0));

  for (const exp of expenses) {
    const payerIdx = idToIndex[exp.paidBy];
    if (payerIdx == null) continue;
    const perPerson = exp.amount / n;
    for (let i = 0; i < n; i++) {
      if (i !== payerIdx) {
        debt[i][payerIdx] += perPerson;
      }
    }
  }

  // Cancel mutual debts - pair-wise net
  const pairs = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const net = debt[i][j] - debt[j][i];
      const amount = Math.abs(net);
      if (amount < 0.001) continue; // ignore tiny rounding
      if (net > 0) {
        pairs.push({
          from: members[i],
          to: members[j],
          amount: Math.round(amount * 100) / 100,
        });
      } else {
        pairs.push({
          from: members[j],
          to: members[i],
          amount: Math.round(amount * 100) / 100,
        });
      }
    }
  }

  return pairs;
}

// GET /debts - Get all pair-wise debts (with optional member filter)
// Query: ?member=memberId - filter to show debts involving this member
router.get('/', (req, res) => {
  try {
    const data = readData();
    let debts = calculateDebts(data.members, data.expenses);
    const memberId = req.query.member;
    if (memberId) {
      debts = debts.filter(
        (d) => d.from.id === memberId || d.to.id === memberId
      );
    }
    res.json(debts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
