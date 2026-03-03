import { useState } from 'react';
import { api } from '../api';

function AddExpense({ members, onExpenseAdded }) {
  const [paidBy, setPaidBy] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!paidBy || !amount) 
      return;
    setSubmitting(true);
    setMsg('');
    try {
      await api.addExpense(paidBy, parseFloat(amount), description);
      setAmount('');
      setDescription('');
      await onExpenseAdded?.();
    } catch (err) {
      setMsg(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <h2>Add Expense</h2>
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-row">
          <label>Paid By</label>
          <select
            value={paidBy}
            onChange={(e) => setPaidBy(e.target.value)}
            className="input select"
            disabled={submitting || members.length === 0}
          >
            <option value="">Select member</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-row">
          <label>Amount</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            min="0.01"
            step="0.01"
            className="input"
            disabled={submitting}
          />
        </div>
        <div className="form-row">
          <label>Description</label>
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="e.g. Lunch, Groceries"
            className="input"
            disabled={submitting}
          />
        </div>
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          Add Expense
        </button>
      </form>
      {msg && <p className="form-error">{msg}</p>}
    </div>
  );
}

export default AddExpense;
