import React from 'react'
import { FaBriefcase } from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";
import { FaFileLines } from "react-icons/fa6";
import { MdOutlineTravelExplore } from "react-icons/md";
import { GoGear } from "react-icons/go";
import { FaRegCircleUser } from "react-icons/fa6";
import { useState } from 'react';
import { Link } from 'react-router';
import { profileContext } from "../../Context/Profileprovider";
import { useContext } from "react";

export default function Mobilesidebar({open,setopen}) {
        let {profile,setprofile}=useContext(profileContext)
    
  return (
   <>
   {open&&
   <aside className='w-[70%] min-h-screen fixed left-0 top-0 z-100 flex flex-col justify-between bg-[#16233a] lg:hidden'>

<div>
 <div className='flex justify-between items-center px-3 py-3 border-b border-white'>
  <div className='flex items-center gap-2'>
    <FaBriefcase className='text-2xl text-blue-500'/>
    <h4 className='text-white text-2xl'>Job Tracker</h4>
    </div>  
    <span onClick={()=>setopen(false)} className='text-2xl font-bold text-white'>&times;</span>
 </div>
 <div>
    <div className="text-white flex flex-col gap-4 px-2.5 py-2.5">
    <div className="flex items-center gap-2">
<FaHouse />
<Link to="/" onClick={()=>setopen(false)}>Dashboard</Link>
    </div>
      <div className="flex items-center gap-2">
<FaFileLines />
<Link to='/applications' onClick={()=>setopen(false)}>Applications</Link>
    </div>
      <div className="flex items-center gap-2">
<MdOutlineTravelExplore />
<Link to='/explore-jobs' onClick={()=>setopen(false)}>Explore Jobs</Link>
    </div>
      <div className="flex items-center gap-2">
<GoGear />
<Link to='/settings' onClick={()=>setopen(false)}>Settings</Link>
    </div>
</div>

            </div>
            </div>
            <div className='px-2.5 py-2.5 border-t border-white'>
                 <div className="flex items-center text-white gap-3">
                   {profile.image?(
                    <img src={profile.image} alt="" className="w-10 h-10 rounded-full" />  
                   )
            :(
            <FaRegCircleUser  className="text-3xl"/>
            )}
            <div>
                <h4>Hi,{profile.name}</h4>
                <p>{profile.role}</p>
            </div>
                    </div>
              </div>      


   </aside>
}

   </>
  )
}
