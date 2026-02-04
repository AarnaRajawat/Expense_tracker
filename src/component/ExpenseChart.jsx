import React, { useState } from 'react'
import { useExpenses } from '../context/ExpenseContext'
import { getCharData, getExpensesBymonth } from '../utils/express';
import { BarChart, PieChart } from 'lucide-react';
import ExpensePiChart from './ExpensePiChart';
import ExpenseBarChart from './ExpenseBarChart';

const ExpenseChart = () => {
    const { expenses } = useExpenses()
    const [ChartType, setChartType] = useState("pie");

    const chartData = getCharData(expenses)
    const monthlyData = getExpensesBymonth(expenses);

    if (expenses.length === 0) {
        return (
            <div className='bg-white rounded-lg shadow-md p-6 text-center'>
                <h2 className='text-2xl font-semibold text-expense-dark mb-4'>Expenses Analytics</h2>

                <div className='flex justify-center mb-6 space-x-4'>
                    <button
                        onClick={() => setChartType("pie")}
                        className={`flex items-center px-4 py-2 rounded-md transition-all ${
                            ChartType === "pie" ? "bg-expense text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                        <PieChart size={18} className='mr-2' />
                        <span>Pie Chart</span>
                    </button>

                    <button
                        onClick={() => setChartType("bar")}
                        className={`flex items-center px-4 py-2 rounded-md transition-all ${
                            ChartType === "bar" ? "bg-expense text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                    >
                        <BarChart size={18} className='mr-2' />
                        <span>Bar Chart</span>
                    </button>
                </div>

                <p className='text-gray-500'>Add some expenses to see your analytics.</p>
            </div>
        );
    }

    return (
        <div className='bg-white rounded-lg shadow-md p-6'>
            <h2 className='text-2xl font-semibold text-expense-dark mb-4'>Expenses Analytics</h2>

            <div className='flex justify-center mb-6 space-x-4'>
                <button
                    onClick={() => setChartType("pie")}
                    className={`flex items-center px-4 py-2 rounded-md transition-all ${
                        ChartType === "pie" ? "bg-expense text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                >
                    <PieChart size={18} className='mr-2' />
                    <span>Pie Chart</span>
                </button>

                <button
                    onClick={() => setChartType("bar")}
                    className={`flex items-center px-4 py-2 rounded-md transition-all ${
                        ChartType === "bar" ? "bg-expense text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                >
                    <BarChart size={18} className='mr-2' />
                    <span>Bar Chart</span>
                </button>
            </div>

            {/* Chart Wrapper MUST have height */}
            <div className="w-full h-[350px]">
  {ChartType === "pie" ? (
    <ExpensePiChart data={chartData} />
  ) : (
    <ExpenseBarChart data={monthlyData} />
  )}
</div>

        </div>
    )
}

export default ExpenseChart
