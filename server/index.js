const express = require('express');
const cors = require('cors');
const membersRouter = require('./routes/members');
const expensesRouter = require('./routes/expenses');
const debtsRouter = require('./routes/debts');
const transactionsRouter = require('./routes/transactions');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

// Strip /api prefix for Vercel serverless
app.use((req, res, next) => {
  if (req.url.startsWith('/api')) {
    req.url = req.url.replace(/^\/api/, '') || '/';
  }
  next();
});

app.use('/members', membersRouter);
app.use('/expenses', expensesRouter);
app.use('/debts', debtsRouter);
app.use('/transactions', transactionsRouter);

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
