import { useState, useEffect } from 'react';
import { api } from './api';
import Members from './components/Members';
import AddExpense from './components/AddExpense';
import Dashboard from './components/Dashboard';
import MemberFilter from './components/MemberFilter';
import TransactionHistory from './components/TransactionHistory';
import './App.css';

function App() {
  const [members, setMembers] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [debts, setDebts] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [filterMemberId, setFilterMemberId] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setError('');
      const [m, e, d, t] = await Promise.all([
        api.getMembers(),
        api.getExpenses(),
        api.getDebts(filterMemberId || undefined),
        api.getTransactions(),
      ]);
      setMembers(m);
      setExpenses(e);
      setDebts(d);
      setTransactions(t);
    } catch (err) {
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [filterMemberId]);

  const onDataChange = async () => {
    await loadData();
  };

  const onExpenseAdded = async () => {
    await loadData();
  };

  const onFilterChange = (memberId) => {
    setFilterMemberId(memberId || '');
  };

  if (loading) {
    return (
      <div className="app-loading">
        <div className="loader" />
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Expense Sharing</h1>
        <p className="subtitle">Pair-wise Owes Model</p>
      </header>

      {error && (
        <div className="error-banner" role="alert">
          {error}
        </div>
      )}

      <main className="app-main">
        <section className="section members-section">
          <Members members={members} onDataChange={onDataChange} />
        </section>

        <section className="section expense-section">
          <AddExpense members={members} onExpenseAdded={onExpenseAdded} />
        </section>

        <section className="section filter-section">
          <MemberFilter
            members={members}
            filterMemberId={filterMemberId}
            onFilterChange={onFilterChange}
          />
        </section>

        <section className="section dashboard-section">
          <Dashboard debts={debts} members={members} />
        </section>

        <section className="section transactions-section">
          <TransactionHistory transactions={transactions} />
        </section>
      </main>
    </div>
  );
}

export default App;
