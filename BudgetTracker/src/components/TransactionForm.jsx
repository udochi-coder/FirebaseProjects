import { useState } from "react";

const CATEGORIES  = ["Rent","Food","Transport","Electricity","Fun","Loan","Savings","EmergencyFund"];


export default function TransactionForm( {onAdd}){
    const today = new Date().toISOString().split("T")[0];
    const[form,setForm]=useState({
        description: "", amount: "",category: "", type: "expense", date: today
    });
    const [error,setError]= useState("");
    const set=(key,val) => setForm(f => ({...f,[key]: val}));

    const handleSubmit=(event) =>{
        event.preventDefault();
        const amt=parseFloat(form.amount);
        if(!form.description.trim()) {setError("Please enter a description,") ;return;}
        if(/[A-Z]/.test(form.description) && /[0-9]/.test(form.description)) {setError("Please enter a valid description."); return;}
        if(!form.amount || isNaN(amt) || amt <= 0) {setError("Please enter a valid amount."); return;}
        setError("");


        onAdd({
            id:Date.now(),
            description: form.description.trim(),
            amount: amt,
            category: form.category,
            type:form.type,
            date: form.date,
        })
        setForm({description: "",amount: "",category: "", type: "expense", date: today

        });
    }
    return(
        <div className="txn-form-card">
            <div className="txn-form-title">NEW TRANSACTION +</div>
            <form onSubmit={handleSubmit}>
                {error && <div className="form-error">{error}</div>}

                <div className="type-toggle">
                    <button
                    type="button"
                    className={form.type === "income" ? "active-income" : ""}
                    onClick={() => set("type","income")}
                    >
                    INCOME  ⬆️
                    </button>
                    <buttton
                    type="buttton"
                    className={form.type === "expense" ? "active-expense" : ""}
                    onClick={() => set("type","expense")}
                    >
                        EXPENSE ⬇️
                    </buttton>
                </div>
                <div className="txn-form-grid">
                    <div className="full-width">
                        <label className="form-label">DESCRIPTION</label>
                        <input
                        className="form-input"
                        placeholder="What is it for"
                        value={form.description}
                        onChange={event => set("description",event.target.value)}
                        />
                    </div>
                    <div>
                        <label className="form-label">AMOUNT (NAIRA)</label>
                        <input
                        className="form-input"
                        type="number"
                        placeholder="0.00"
                        value={form.amount}
                         onChange={event => set("amount",event.target.value)}
                        />
                    </div>
                    <div>
                        <label className="form-label">DATE</label>
                        <input
                        className="form-input"
                        type="date"
                        value={form.date}
                         onChange={event => set("date",event.target.value)}
                        />
                    </div>
                    {form.type === "expense" && (
                        <div className="full-width">
                            <label className="form-label">CATEGORY</label>
                            <select
                            className="form-input"
                            value={form.category}
                         onChange={event => set("category",event.target.value)}
                         >
                            {CATEGORIES.map(c => (
                                <option key={c} style={{background: "#0f1117"}}>{c}</option>
                            ))}
                         </select>
                        </div>
                    )}
                </div>
                <button type="submit" className="btn-save">
                    SAVE TRANSACTION →
                                    </button>
            </form>
        </div>
    );
};
