export default function ExpenseList({ expenses, onDelete, onToggleStatus }) {
  if (!expenses.length) return <p>No expenses found.</p>;

  return (
    <ul style={{ listStyle: 'none', padding: 0, display: 'grid', gap: '0.5rem' }}>
      {expenses.map((exp) => (
        <li
          key={exp._id}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            border: '1px solid #ddd',
            padding: '0.6rem 0.8rem',
            borderRadius: 6,
            opacity: exp.status === 'settled' ? 0.7 : 1,
          }}
        >
          <div>
            <strong>{exp.title}</strong> — ${Number(exp.amount).toFixed(2)}
            <div style={{ fontSize: '0.85rem', opacity: 0.75 }}>
              Paid by {exp.paidBy} · {exp.category || 'General'} · {exp.status || 'open'}
            </div>
          </div>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="button" onClick={() => onToggleStatus(exp)}>
              {exp.status === 'settled' ? 'Reopen' : 'Settle'}
            </button>
            <button type="button" onClick={() => onDelete(exp._id)}>Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
}
