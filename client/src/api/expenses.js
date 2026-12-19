const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || `Request failed (${res.status})`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export function fetchExpenses() {
  return request('/expenses');
}

export function createExpense(payload) {
  return request('/expenses', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function toggleExpenseSettle(id) {
  return request(`/expenses/${id}/settle`, { method: 'PATCH' });
}

export function deleteExpense(id) {
  return request(`/expenses/${id}`, { method: 'DELETE' });
}
