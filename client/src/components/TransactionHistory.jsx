function TransactionHistory({ transactions }) {
  const formatDate = (iso) => {
    const d = new Date(iso);
    return d.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div>
      <h2>Transaction History</h2>
      <ul className="transaction-list">
        {transactions.length === 0 && (
          <li className="transaction-item empty">No expenses recorded yet.</li>
        )}
        {transactions.map((t) => (
          <li key={t.id} className="transaction-item">
            <div className="tx-main">
              <span className="tx-payer">{t.paidByName}</span>
              <span className="tx-amount">Rs {t.amount.toFixed(2)}</span>
            </div>
            {t.description && <div className="tx-desc">{t.description}</div>}
            <div className="tx-date">{formatDate(t.date)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionHistory;
