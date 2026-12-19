import { useEffect, useState } from 'react';
import {
  createExpense,
  deleteExpense,
  fetchExpenses,
  toggleExpenseSettle,
} from './api/expenses';
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';
import SummaryBar from './components/SummaryBar';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ openTotal: 0, settledTotal: 0 });
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function load() {
    try {
      setError('');
      const data = await fetchExpenses();
      setExpenses(data.expenses || []);
      setSummary(data.summary || { openTotal: 0, settledTotal: 0 });
    } catch (err) {
      setError(err.message || 'Failed to load expenses');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleAdd(payload) {
    try {
      setSubmitting(true);
      setError('');
      await createExpense(payload);
      await load();
    } catch (err) {
      setError(err.message || 'Failed to create expense');
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleStatus(exp) {
    try {
      setError('');
      await toggleExpenseSettle(exp._id);
      await load();
    } catch (err) {
      setError(err.message || 'Failed to toggle settlement status');
    }
  }

  async function handleDelete(id) {
    try {
      setError('');
      await deleteExpense(id);
      await load();
    } catch (err) {
      setError(err.message || 'Failed to delete expense');
    }
  }

  const visibleExpenses = expenses.filter((exp) =>
    filter === 'all' ? true : (exp.status || 'open') === filter
  );

  return (
    <main style={{ maxWidth: 720, margin: '2rem auto', padding: '0 1rem', fontFamily: 'system-ui, sans-serif' }}>
      <h1>SplitLedger</h1>
      <SummaryBar expenses={expenses} summary={summary} />
      <ExpenseForm onAdd={handleAdd} disabled={submitting} />

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem' }}>
        {['all', 'open', 'settled'].map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            style={{ fontWeight: filter === status ? 'bold' : 'normal' }}
          >
            {status.toUpperCase()}
          </button>
        ))}
      </div>

      {error && <p style={{ color: 'crimson' }}>{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ExpenseList
          expenses={visibleExpenses}
          onDelete={handleDelete}
          onToggleStatus={handleToggleStatus}
        />
      )}
    </main>
  );
}
