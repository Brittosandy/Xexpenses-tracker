import React from "react";

export default function RecentTransactions({ expenses, setExpenses, setEditData }) {

  function deleteExpense(index) {
    const updated = expenses.filter((_, i) => i !== index);
    setExpenses(updated);
    localStorage.setItem("expenses", JSON.stringify(updated));
  }

  function editExpense(index) {
    // Pass expense data back to parent (to open Edit modal)
    setEditData({ ...expenses[index], index });
  }

  return (
    <div className="recent-box">
      <h3>Recent Transactions</h3>

      {expenses.length === 0 && <p>No transactions yet</p>}

      {expenses.map((item, index) => (
        <div className="transaction" key={index}>
          <div>
            <h4>{item.title}</h4>
            <p>{item.date}</p>
          </div>

          <div className="right-section">
            <h4>₹{item.price}</h4>

            {/* Edit Button */}
            <button className="edit-btn" onClick={() => editExpense(index)}>
              ✏️
            </button>

            {/* Delete Button */}
            <button className="delete-btn" onClick={() => deleteExpense(index)}>
              ❌
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
