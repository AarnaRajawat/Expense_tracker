import React from 'react'
import ExpenseSummry from './ExpenseSummry'
import ExpenseChart from './ExpenseChart'
import ExpenseForm from './ExpenseForm'
import ExpenseList from './ExpenseList'

const Dashboard = () => {
  return (
    <div className='space-y-8'>
      <ExpenseSummry />
      <div className='grid grid-cols-1 lg:grid-cols-3 gap-6'>
        <div className='lg:col-span-2'>
          {/* Expense chart */}
          <ExpenseChart />
        </div>
        <div>
         <ExpenseForm />
        </div>
        <div></div>
      </div>
      <ExpenseList />
    </div>
  )
}

export default Dashboard
