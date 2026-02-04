import React from 'react'
import Toaster from "react-hot-toast"
const Dashboardlayout = ({children}) => {
  return (
    <div className='bg-h-screen bg-gray-50'>
      <Toaster position="top-right" toastOptions={{
        duration: 3000,
        style:{
          background: "#363636",
          color: "#fff",
          borderRadius: "8px",


        }, success: {
          iconsTheme: {
            primary : "#10b981", 
            secondary : "#fff"
          }
        }, error: {
          iconsTheme : {
            primary: "#10b981",
            secondary: "#fff",

          },

        }
      }} />

      <header className='bg-white shadow-sm '>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'> 
        <div className='flex justify-center md:justify-between items-center'>
            <h1 className='text-3xl font-bold text-expense  '>
                budjet Wwo Tracker
            </h1>
            <p className='hidden md:block text-gray-500'>Track your expenses with ease</p>
        </div>
        </div>

      </header>
      <main className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>{children}</main>
      <footer className='bg-white shadow-[0_4px_6px_1px_rgba(0,0,0,0,1)]'>
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4'>
            <p className='text-center text-gray-500 text-sm'>budget Wow Tracker &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  )
}

export default Dashboardlayout
