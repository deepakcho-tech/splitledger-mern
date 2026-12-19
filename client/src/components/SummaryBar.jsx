export default function SummaryBar({ expenses = [], summary }) {
  const openTotal = summary?.openTotal ?? 0;
  const settledTotal = summary?.settledTotal ?? 0;

  const byPerson = expenses.reduce((acc, item) => {
    const who = item.paidBy || 'Unknown';
    acc[who] = (acc[who] || 0) + Number(item.amount || 0);
    return acc;
  }, {});

  return (
    <section style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
      <div><strong>Open:</strong> ${openTotal.toFixed(2)}</div>
      <div><strong>Settled:</strong> ${settledTotal.toFixed(2)}</div>
      <div><strong>Count:</strong> {expenses.length}</div>
      {Object.entries(byPerson).map(([person, total]) => (
        <div key={person}>
          <strong>{person}:</strong> ${total.toFixed(2)}
        </div>
      ))}
    </section>
  );
}
