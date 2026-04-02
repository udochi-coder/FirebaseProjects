// src/pages/Dashboard.jsx
import { useState, useEffect } from "react";
import { signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";
import { auth, db } from "../firebase";
import Balance from "../components/Balance";
import TransactionForm from "../components/TransactionForm";
import TransactionList from "../components/TransactionList";

export default function Dashboard({ user }) {
  const [transactions, setTransactions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    const txnRef = collection(db, "users", user.uid, "transactions");
    const q = query(txnRef, orderBy("date", "desc"));

    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({
        id: doc.id,         
        ...doc.data(),      
      }));
      setTransactions(data);
      setLoading(false);
    });

    
    return unsubscribe;
  }, [user.uid]);

  const addTransaction = async (txn) => {
    try {
      const txnRef = collection(db, "users", user.uid, "transactions");
      await addDoc(txnRef, {
        description: txn.description,
        amount: txn.amount,
        category: txn.category,
        type: txn.type,
        date: txn.date,
      });
      setShowForm(false);
    } catch (e) {
      console.error("Error adding transaction:", e);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      const txnDoc = doc(db, "users", user.uid, "transactions", id);
      await deleteDoc(txnDoc);
    } catch (e) {
      console.error("Error deleting transaction:", e);
    }
  };

  const filtered = filter === "all"
    ? transactions
    : transactions.filter(t => t.type === filter);

  const handleSignOut = async () => {
    try { await signOut(auth); } catch (e) { console.error(e); }
  };

  const currentMonth = new Date()
    .toLocaleString("en-US", { month: "long", year: "numeric" })
    .toUpperCase();

  return (
    <div className="dashboard-root">
      <div className="dashboard-header">
        <div>
          <div className="header-logo">
            <span>BUDGET TRACKER</span>
          </div>
          <div className="header-date">{currentMonth}</div>
        </div>
        <div className="header-actions">
          <div className="header-user">
            {user.displayName || user.email}
          </div>
          <button className="btn-add" onClick={() => setShowForm(v => !v)}>
            {showForm ? "✕ CANCEL" : "+ ADD"}
          </button>
          <button className="btn-signout" onClick={handleSignOut}>
            SIGN OUT
          </button>
        </div>
      </div>

      <div className="dashboard-body">
        <Balance transactions={transactions} />

        {showForm && <TransactionForm onAdd={addTransaction} />}

        <div className="filter-bar">
          {["all", "income", "expense"].map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f.toUpperCase()}
            </button>
          ))}
          <span className="filter-count">{filtered.length} ENTRIES</span>
        </div>

        
        {loading
          ? <div style={{ textAlign: "center", color: "var(--text-dim)", padding: "40px", fontSize: "12px", letterSpacing: "0.1em" }}>LOADING TRANSACTIONS...</div>
          : <TransactionList transactions={filtered} onDelete={deleteTransaction} />
        }
      </div>
    </div>
  );
}