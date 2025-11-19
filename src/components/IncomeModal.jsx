import React, { useState } from "react";

export default function IncomeModal({ setOpenIncome, setWallet }) {
  const [amount, setAmount] = useState("");

  function handleAdd(e) {
    e.preventDefault();
    if (amount <= 0) return;

    setWallet(prev => prev + Number(amount));
    setOpenIncome(false);
  }

  return (
    <div className="modal-bg">
      <div className="modal">
        <h3>Add Income</h3>

        <form onSubmit={handleAdd}>
          <input
            type="number"
            name="income"
            placeholder="Income Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />

          <button type="submit" className="btn-green">Add Balance</button>
          <button
            type="button"
            className="btn-cancel"
            onClick={() => setOpenIncome(false)}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}
