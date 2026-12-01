import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from "react-router";
import Navbar from './components/common/navbar'
import Sidebar from './components/common/sidebar'
import Dashboard from './components/pages/dashboard'
import Applications from './components/pages/applications'
import Form from './components/pages/form'
import Explorejobs from './components/pages/explorejobs'
import { Outlet } from 'react-router'
import Applicationdetails from './components/pages/application-details'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
    <div className='flex min-h-screen items-stretch'>
 <Sidebar/> 
   <div className='flex flex-col w-full'>
   <Navbar/> 
   <Routes>
   <Route element={<Outlet/>}>
  <Route path="/" element={<Dashboard/>}></Route>
  <Route path='/applications' element={<Applications/>}></Route>
  <Route path='/form' element={<Form/>}></Route>
  <Route path='/explore-jobs' element={<Explorejobs/>}></Route>
  <Route path='/explore-jobs/:id' element={<Applicationdetails/>}></Route>
  
</Route> 
    </Routes>
   </div>
    </div>
  
  </BrowserRouter>
    
    </>
  )
}

export default App
