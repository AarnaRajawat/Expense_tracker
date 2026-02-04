import React from 'react'
import { useExpenses } from "../context/ExpenseContext";
import { 
  getTotalExpenses, 
  getExpensesCategory, 
  formatCurrency
} from '../utils/express';
import { 
  Wallet, 
  PieChart, 
  Layers,
  TrendingUp,
  TrendingDown
} from "lucide-react";

const ExpenseSummry = () => {
  const { expenses } = useExpenses();

  const totalExpenses = getTotalExpenses(expenses);
  const categoriesData = getExpensesCategory(expenses);

  let highestCategory = {
    name: 'none',
    amount: 0,
  };

  Object.entries(categoriesData).forEach(([category, amount]) => {
    if (amount >= highestCategory.amount) {
      highestCategory = { name: category, amount };
    }
  });

  return (
    <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
      
      {/* Total Expense Card */}
      <div className='bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition'>
        <div className='flex items-center gap-3'>
          <Wallet size={24} className="text-expense" />
          <h2 className="text-xl font-semibold">Total Expenses</h2>
        </div>
        <p className="text-2xl font-bold mt-3">₹{totalExpenses}</p>
      </div>

      {/* Highest Category Card */}
      <div className='bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition'>
        <div className='flex items-center gap-3'>
          <TrendingUp size={20} className="text-green-600" />
          <h2 className="text-xl font-semibold">Highest Spending</h2>
        </div>
        <p className="text-lg font-medium mt-3">{highestCategory.name !== "none"? (<>
        <span>{highestCategory.name}</span>
        <span>{(formatCurrency(highestCategory.amount)
)}</span>
        </>):("none")}</p>
        <p className="text-xl font-bold">₹{highestCategory.amount}</p>
      </div>

      {/* Categories Count Card */}
      <div className='bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition'>
        <div className='flex items-center gap-3'>
          <TrendingDown size={20} className="text-red-600" />
          <h2 className="text-xl font-semibold">Total Expense</h2>
        </div>
        <p className="text-2xl font-bold mt-3">{expenses.length}</p>
      </div>

    </div>
  )
}

export default ExpenseSummry;
