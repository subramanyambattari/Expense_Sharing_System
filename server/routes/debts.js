const express = require('express');
const router = express.Router();
const { readData } = require('../utils/storage');


function calculateDebts(members, expenses) {
  const n = members.length;
  const idToIndex = {};
  members.forEach((m, i) => (idToIndex[m.id] = i));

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


  const pairs = [];
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const net = debt[i][j] - debt[j][i];
      const amount = Math.abs(net);
      if (amount < 0.001) continue;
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
