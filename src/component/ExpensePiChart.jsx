import React from "react";
import {
  PieChart,
  Pie,
  Tooltip,
  Cell,
  ResponsiveContainer
} from "recharts";

const CATEGORY_COLORS = {
  Transport: "#06B604",
  Entertainment: "#A855F7",
  Utilities: "#22C55E",
  Shopping: "#F97316",
  Other: "#647488",
  Food: "#FF6384",
  Health: "#00BFFF"
};

const ExpensePiChart = ({ data }) => {
  if (!data || data.length === 0) {
    return <div>No Expense data to display</div>;
  }

  return (
    <div style={{ width: "100%", height: "300px", minHeight: "300px" }}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            dataKey="value"     // ✅ because your data uses "value"
            nameKey="name"      // ✅ category name
            data={data}
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={CATEGORY_COLORS[entry.name] || "#8884d8"}  // ✅ use entry.name
              />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ExpensePiChart;
