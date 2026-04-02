const fmt = (n) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(n);
 
export default function Balance({ transactions }) {
  const income = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
 
  const expenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
 
  const balance = income - expenses;
 
  const cards = [
    { label: "BALANCE",  value: balance,  color: balance >= 0 ? "var(--income)" : "var(--danger)" },
    { label: "INCOME",   value: income,   color: "var(--income)" },
    { label: "EXPENSES", value: expenses, color: "var(--danger)" },
  ];
 
  return (
    <div className="balance-grid">
      {cards.map(({ label, value, color }) => (
        <div key={label} className="balance-card">
          <div className="balance-label">{label}</div>
          <div className="balance-amount" style={{ color }}>{fmt(value)}</div>
          <div className="balance-bar" style={{ background: color }} />
        </div>
      ))}
    </div>
  );
}
 
