const express = require('express');
const cors = require('cors');
const membersRouter = require('./routes/members');
const expensesRouter = require('./routes/expenses');
const debtsRouter = require('./routes/debts');
const transactionsRouter = require('./routes/transactions');

const app = express();
const PORT = process.env.PORT || 5001;

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

function isAllowedOrigin(origin) {
  if (!origin) return true;
  const normalized = origin.replace(/\/+$/, '');
  if (allowedOrigins.includes(normalized)) return true;
  if (/^https:\/\/.*\.vercel\.app$/i.test(normalized)) return true;
  if (normalized === 'http://localhost:3000') return true;
  return false;
}

app.use(
  cors({
    origin: (origin, cb) => {
      if (isAllowedOrigin(origin)) return cb(null, true);
      return cb(new Error('CORS not allowed for this origin'));
    },
  })
);
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'expense-sharing-api' });
});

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
