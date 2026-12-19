import { useState } from 'react';

export default function ExpenseForm({ onAdd, disabled }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [category, setCategory] = useState('General');

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !amount || !paidBy.trim()) return;

    await onAdd({
      title: title.trim(),
      amount: Number(amount),
      paidBy: paidBy.trim(),
      category: category.trim() || 'General',
    });

    setTitle('');
    setAmount('');
    setPaidBy('');
    setCategory('General');
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="number"
        step="0.01"
        min="0"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <input
        placeholder="Paid by"
        value={paidBy}
        onChange={(e) => setPaidBy(e.target.value)}
        required
      />
      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />
      <button type="submit" disabled={disabled}>Add Expense</button>
    </form>
  );
}
