import { FaBriefcase } from "react-icons/fa";
import { FaHouse } from "react-icons/fa6";
import { FaFileLines } from "react-icons/fa6";
import { MdOutlineTravelExplore } from "react-icons/md";
import { GoGear } from "react-icons/go";
import { FaRegCircleUser } from "react-icons/fa6";
import { Link } from "react-router";
import { profileContext } from "../../Context/Profileprovider";
import React, { useState } from "react";
import { useContext } from "react";

function Sidebar(){
    let {profile,setprofile}=useContext(profileContext)
   
    return(



    <aside className="w-64 hidden lg:flex  sticky top-0 h-screen shrink-0 bg-[#1b2639]  flex flex-col justify-between px-2.5">
        <div>
            <div className="flex flex-col gap-5">
<div>
    <div className="flex items-center gap-2">
    <FaBriefcase className="text-2xl text-blue-500"/>
    <h4 className="text-white text-xl">Job Tracker</h4>
    </div>
</div>
<div className="text-white flex flex-col gap-4">
    <div className="flex items-center gap-2">
<FaHouse />
<Link to="/">Dashboard</Link>
    </div>
      <div className="flex items-center gap-2">
<FaFileLines />
<Link to='/applications'>Applications</Link>
    </div>
      <div className="flex items-center gap-2">
<MdOutlineTravelExplore />
<Link to='/explore-jobs'>Explore Jobs</Link>
    </div>
      <div className="flex items-center gap-2">
<GoGear />
<Link to='/settings'>Settings</Link>
    </div>
</div>
            </div>
        </div>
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

    </aside>
    )

}

export default Sidebar