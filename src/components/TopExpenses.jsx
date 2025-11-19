import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";
import PieChartComponent from "./PieChartComponent";

export default function TopExpenses({ expenses }) {
  const categories = ["Food", "Entertainment", "Travel"];

  const totals = { Food: 0, Entertainment: 0, Travel: 0 };

  expenses.forEach((e) => {
    if (totals[e.category] !== undefined) {
      totals[e.category] += Number(e.price);
    }
  });

  const data = categories.map((cat) => ({
    name: cat,
    amount: totals[cat],
  }));

  return (
    <div className="top-expenses-container">
      
      <div className="top-expenses-box">
        <h2>Top Expenses</h2>

        <ResponsiveContainer width="100%" height={250} >
          <BarChart data={data} layout="vertical">
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" />
            <Bar dataKey="amount" fill="#FF8042" barSize={35} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <PieChartComponent expenses={expenses} />
    </div>
  );
}
