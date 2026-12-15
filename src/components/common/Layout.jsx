import React from 'react'
import Sidebar from './sidebar'
import Navbar from './navbar'
export default function Layout() {
  
  return (
   <>
    <div className='flex min-h-screen items-stretch bg-white text-gray-900 dark:bg-gray-950 dark:text-white'>
 <Sidebar/> 
   <div className='flex flex-col w-full'>
   <Navbar/> 
   <Outlet/>
   </div>
   </div>
   </>
  )
}
