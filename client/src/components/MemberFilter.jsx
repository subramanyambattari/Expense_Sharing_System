function MemberFilter({ members, filterMemberId, onFilterChange }) {
  return (
    <div>
      <h2>Member Filter</h2>
      <p className="section-desc">
        View debts for a specific member
      </p>
      <select
        value={filterMemberId}
        onChange={(e) => onFilterChange(e.target.value || '')}
        className="input select filter-select"
      >
        <option value="">All members</option>
        {members.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default MemberFilter;
