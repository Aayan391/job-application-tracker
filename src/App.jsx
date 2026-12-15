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
import Settings from './components/pages/Settings'
import Mobilesidebar from './components/common/Mobilesidebar'
import NotFound from './components/pages/NotFound'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [open,setopen]=useState(false)
  return (
    <>
        <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />
    <BrowserRouter>
    <div className='flex min-h-screen items-stretch'>
 <Sidebar/> 
 <Mobilesidebar open={open} setopen={setopen}/>
   <div className='flex flex-col w-full'>
   <Navbar open={open} setopen={setopen} /> 
   <Routes>
   <Route element={<Outlet/>}>
  <Route path="/" element={<Dashboard/>}></Route>
  <Route path='/applications' element={<Applications/>}></Route>
  <Route path='/form' element={<Form/>}></Route>
  <Route path='/explore-jobs' element={<Explorejobs/>}></Route>
  <Route path='/explore-jobs/:id' element={<Applicationdetails/>}></Route>
 <Route path='/settings' element={<Settings/>} ></Route>
 <Route path='*' element={<NotFound/>}></Route>
  
</Route> 
    </Routes>
   </div>
    </div>
  
  </BrowserRouter>
    
    </>
  )
}

export default App
