import React, { useState } from "react";

export default function ExpenseModal({ setOpenExpense, setExpenses, wallet, setWallet }) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  function handleAdd(e) {
    e.preventDefault();

    const amount = Number(price);

    if (amount > wallet) {
      alert("Not enough wallet balance!");
      return;
    }

    const newExpense = { title, price: amount, category, date };

    // save expense
    setExpenses(prev => [...prev, newExpense]);

    // 🔥 reduce wallet balance
    setWallet(wallet - amount);

    setOpenExpense(false);
  }

  return (
    <div className="modal-bg">
      <div className="modal">
        <h3>Add Expense</h3>

        <form onSubmit={handleAdd}>
          <input
            type="text"
            name="title"
            placeholder="Title"
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <input
            type="number"
            name="price"
            placeholder="Price"
            onChange={(e) => setPrice(e.target.value)}
            required
          />

          <input
            type="date"
            name="date"
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <select
            name="category"
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Select Category</option>
            <option>Food</option>
            <option>Entertainment</option>
            <option>Travel</option>

          </select>

          <button type="submit" className="btn-orange">Add Expense</button>

          <button
            type="button"
            className="btn-cancel"
            onClick={() => setOpenExpense(false)}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}
