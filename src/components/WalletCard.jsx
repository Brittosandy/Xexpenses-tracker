import React from "react";

export default function WalletCard({ wallet, setOpenIncome }) {
  return (
    <div className="card">
      <h2>Wallet Balance</h2>
      <h3 className="green">₹{wallet}</h3>

      <button
        type="button"
        className="btn-green"
        onClick={() => setOpenIncome(true)}
      >
        + Add Income
      </button>
    </div>
  );
}
