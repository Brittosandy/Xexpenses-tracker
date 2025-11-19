import React, { useState, useEffect } from "react";
import WalletCard from "./components/WalletCard";
import ExpenseCard from "./components/ExpenseCard";
import IncomeModal from "./components/IncomeModal";
import ExpenseModal from "./components/ExpenseModal";
import RecentTransactions from "./components/RecentTransactions";
import TopExpenses from "./components/TopExpenses";
import "./styles.css";

export default function App() {
  const [wallet, setWallet] = useState(5000);
  const [expenses, setExpenses] = useState([]);

  const [openIncome, setOpenIncome] = useState(false);
  const [openExpense, setOpenExpense] = useState(false);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("expenses")) || [];
    setExpenses(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <div className="cards-row">
        <WalletCard wallet={wallet} setOpenIncome={setOpenIncome} />
        <ExpenseCard expenses={expenses} setOpenExpense={setOpenExpense} />
      </div>

      <div className="bottom-section">
        <RecentTransactions expenses={expenses} setExpenses={setExpenses} />
        <TopExpenses expenses={expenses} />
      </div>

      {openIncome && (
        <IncomeModal setOpenIncome={setOpenIncome} setWallet={setWallet} />
      )}

      {openExpense && (
            <ExpenseModal
            setOpenExpense={setOpenExpense}
            setExpenses={setExpenses}
            setWallet={setWallet}
            wallet={wallet}
            />      
            )}
    </div>
  );
}
