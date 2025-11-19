import React from "react";

export default function ExpenseCard({ expenses, setOpenExpense }) {
  const total = expenses.reduce((sum, e) => sum + Number(e.price), 0);

  return (
    <div className="card">
      <h2>Expenses</h2>
      <h3 className="orange">₹{total}</h3>

      <button
        type="button"
        className="btn-orange"
        onClick={() => setOpenExpense(true)}
      >
        + Add Expense
      </button>
    </div>
  );
}
