import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend
} from "recharts";

export default function PieChartComponent({ expenses }) {
  
  const categories = ["Food", "Entertainment", "Travel"];
  const totals = { Food: 0, Entertainment: 0, Travel: 0 };

  expenses.forEach((e) => {
    if (totals[e.category] !== undefined) {
      totals[e.category] += Number(e.price);
    }
  });

  const data = categories.map((c) => ({
    name: c,
    value: totals[c],
  }));

  const COLORS = ["#FF6384", "#36A2EB", "#FFCE56"];

  return (
    <div className="pie-box">
      <h2>Expense Share</h2>

      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            outerRadius={90}
            label={false}
          >
            {data.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>

          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
