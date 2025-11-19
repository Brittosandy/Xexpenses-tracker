import React from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

export default function BarChartComponent({ expenses }) {
  return (
    <div className="chart">
      <h2>Daily Expense Chart</h2>

      <BarChart width={350} height={300} data={expenses}>
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip />
        <Bar dataKey="price" fill="#8884d8" />
      </BarChart>
    </div>
  );
}
