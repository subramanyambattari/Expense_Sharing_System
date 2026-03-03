const API_BASE = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '');

async function request(path, options = {}) {
  const hasBody = options.body !== undefined && options.body !== null;
  const headers = hasBody
    ? { 'Content-Type': 'application/json', ...options.headers }
    : { ...options.headers };
  const res = await fetch(`${API_BASE}${path}`, {
    headers,
    cache: 'no-store',
    ...options,
  });
  const text = await res.text();
  let data = {};
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = {};
  }
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

export const api = {
  getMembers: () => request('/members'),
  addMember: (name) => request('/members', { method: 'POST', body: JSON.stringify({ name }) }),
  deleteMember: (id) =>
    request(`/members/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  getExpenses: () => request('/expenses'),
  addExpense: (paidBy, amount, description) =>
    request('/expenses', {
      method: 'POST',
      body: JSON.stringify({ paidBy, amount, description }),
    }),
  getDebts: (memberId) =>
    request(memberId ? `/debts?member=${memberId}` : '/debts'),
  getTransactions: () => request('/transactions'),
};
