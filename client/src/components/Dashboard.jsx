function Dashboard({ debts, members }) {
  return (
    <div>
      <h2>Debts (Pair-wise)</h2>
      <p className="section-desc">
        Red = owes • Green = receives
      </p>
      <ul className="debt-list">
        {debts.length === 0 && (
          <li className="debt-item empty">
            No debts. Add members and expenses to see who owes whom.
          </li>
        )}
        {debts.map((d, i) => (
          <li key={i} className="debt-item">
            <span className="debt-from owes">{d.from.name}</span>
            <span className="debt-arrow"> owes </span>
            <span className="debt-to receives">{d.to.name}</span>
            <span className="debt-amount">₹{d.amount.toFixed(2)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
