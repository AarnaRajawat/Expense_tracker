import React, { useState } from "react";
import { useExpenses } from "../context/ExpenseContext";
import toast from "react-hot-toast";

const ExpenseList = () => {
  const { expenses, deleteExpenses } = useExpenses();
  const [categoryFilter, setCategoryFilter] = useState("all");

  const categoryOptions = [
    { value: "all", label: "All Categories" },
    { value: "food", label: "Food & Dining" },
    { value: "transport", label: "Transport" },
    { value: "entertainment", label: "Entertainment" },
    { value: "shopping", label: "Shopping" },
    { value: "utilities", label: "Utilities" },
    { value: "health", label: "Health & Medical" },
    { value: "other", label: "Other" },
  ];

  const filteredExpenses =
    categoryFilter === "all"
      ? expenses
      : expenses.filter((exp) => exp.category === categoryFilter);

  const sortedExpenses = [...filteredExpenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold">Expense History</h2>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-1 border rounded-md"
        >
          {categoryOptions.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      {sortedExpenses.length === 0 ? (
        <p className="text-gray-500">No expenses found.</p>
      ) : (
        sortedExpenses.map((exp) => (
          <div
            key={exp.id}
            className="flex justify-between items-center p-3 bg-white rounded-md shadow mb-2"
          >
            <div>
              <p className="font-semibold">{exp.description}</p>
              <p className="text-sm text-gray-600">
                ₹{exp.amount} • {exp.category} • {exp.date}
              </p>
            </div>

            <button
              onClick={() => {
                deleteExpenses(exp.id);
                toast.success("Deleted Successfully");
              }}
              className="text-red-500"
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default ExpenseList;
