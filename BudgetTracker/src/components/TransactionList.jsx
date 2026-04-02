const ICONS = {
  Rent: "🏠",
  Food: "🥗",
  Transport: "🚌",
  Electricity: "⚡",
  Fun: "🥳",
  Loan: "💰",
  Savings: "🏦",
  EmergencyFund: "📝",
};

const COLORS = {
  Rent: "#10b981",
  Food: "#8b5cf6",
  Transport: "#6b7280",
  Electricity: "#f59e0b",
  Fun: "#8b5cf6",
  Loan: "#ec4899",
  Savings: "#6b7280",
  EmergencyFund: "#f97316",
};

const fmt = (n) =>
  new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN" }).format(n);

export default function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="txn-empty">
        NO TRANSACTIONS YET
        <span>Add your first transaction</span>
      </div>
    );
  }

  const sorted = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="txn-list">
      {sorted.map(t => (
        <div key={t.id} className="txn-row">

        
          {t.type === "expense" && (
            <div
              className="txn-icon"
              style={{ background: (COLORS[t.category] || "#6b7280") + "18" }}
            >
              {ICONS[t.category] || "📦"}
            </div>
          )}

          
          <div className="txn-info">
            <div className="txn-description">{t.description}</div>
            <div className="txn-meta">
              {t.type === "expense" && (
                <span
                  className="txn-category"
                  style={{ color: COLORS[t.category] || "#6b7280" }}
                >
                  {t.category}
                </span>
              )}
              <span className="txn-date-change">{t.date}</span>
            </div>
          </div>


          <div
            className="txn-amount"
            style={{ color: t.type === "income" ? "var(--income)" : "var(--danger)" }}
          >
            {t.type === "income" ? "+" : "-"}{fmt(t.amount)}
          </div>

          
          {onDelete && (
            <button
              className="btn-delete"
              onClick={() => onDelete(t.id)}
              title="Delete transaction"
            >
              ×
            </button>
          )}

        </div>
      ))}
    </div>
  );
}