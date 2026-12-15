import React, { useEffect, useState } from 'react'
import { FaArrowLeftLong } from "react-icons/fa6";
import { FaBriefcase } from "react-icons/fa";
import { FaGlobeAmericas } from "react-icons/fa";
import { FaCode } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { FaFileLines } from "react-icons/fa6";
import { LuBookmark } from "react-icons/lu";
import { FaTag } from "react-icons/fa";
import { Link, useNavigate } from 'react-router';
import { useParams } from 'react-router';
import { MdOutlineBookmark } from "react-icons/md";

import { useLocation } from 'react-router';




export default function Applicationdetails() {
  let {id}=useParams()
  console.log(id);
  
  let location=useLocation()
let data=location.state?.job
let joblocation=data?.candidate_required_location

let isSaved=location.state?.isSaved??false

function shortLocation(){
  if(!joblocation) return "Worldwide"
  return joblocation.split(",")[0].trim()

}

let navigate=useNavigate();

  return (
    <>
    {data&&
   <>
<main className='w-full dark:bg-gray-900 py-5 dark:text-white mt-5'>
  <div className='w-45 flex gap-2 items-center border border-[#ccc] px-2.5 py-1 rounded-[10px] text-xl ml-8'>
<FaArrowLeftLong/>
<Link to={`/explore-jobs`}><button>Back To Jobs</button></Link> 
  </div>
  {/* main-content */}
  <div className='w-full max-w-330 justify-center mx-auto flex max-[900px]:flex-col gap-3 mt-3 px-2.5 py-3'>
    {/* left-content */}
    <div className='w-[60%] max-[900px]:w-[95%] max-[900px]:mx-auto border border-[#f1f4fe] px-3 py-3 rounded-[10px]'>
      <div className='flex max-[640px]:flex-col max-[640px]:justify-center items-center gap-3'>
<img src={data.company_logo} alt="" className='w-40'/>
<div>
<h3 className='text-2xl font-bold font-raleway max-[640px]:text-center text-[#010935] dark:text-white'>{data.company_name}</h3>
<h2 className='text-xl font-urbanist py-2.5 max-[640px]:text-center text-[#010935] dark:text-white'>{data.title}</h2>
<div className='flex max-[640px]:flex-col items-center gap-3'>
  <div className='flex items-center gap-2 text-[#1e3aba] bg-[#dae9fc] px-2.5 py-1 rounded-[10px] '>
    <FaBriefcase/>
    <span>{data.job_type}</span>
  </div>
   <div className='flex items-center gap-2 text-[#1e3aba] bg-[#dae9fc] px-2.5 py-1 rounded-[10px]'>
    <FaGlobeAmericas/>
    <span>{shortLocation()}</span>
  </div>
  
   <div className='flex items-center gap-2 text-[#1e3aba] bg-[#dae9fc] px-2.5 py-1 rounded-[10px]'>
    <FaCode/>
    <span>{data.category}</span>
  </div>

  

</div>
<div className='flex max-[640px]:flex-col items-center gap-3 py-2.5 font-urbanist'>
  <div>
    <span className='text-xl text-[#010935] dark:text-white'>{data.salary}</span>
  </div>
  <div className='flex items-center dark:text-white gap-2 text-[#474f7a]'>
<FaCalendarAlt className='text-xl' />
<span className='text-xl'>{new Date(data.publication_date).toLocaleDateString("en-GB")}
</span> 
  </div>

</div>
</div>
</div>
{/* Descrition */}
<div>
<div className='flex items-center  dark:text-white gap-2 max-[640px]:justify-center text-xl py-2.5 font-bold text-[#04103e] font-raleway'>
  <FaFileLines />
  <span>Job Description</span>
</div>
<p dangerouslySetInnerHTML={{
  __html:data?.description
}}></p>
</div>

    </div>
    {/* Right-Content */}
<div className='w-[35%] max-[900px]:w-[95%] max-[900px]:mx-auto border border-[#f1f4fe] px-2.5 py-2.5 rounded-[10px] h-80'>
<div className='flex items-center  justify-center gap-2  bg-[#5483fd] mt-3 px-2.5 py-1.25 rounded-[10px] text-white max-[640px]:text-[15px] text-xl'>
{isSaved? <MdOutlineBookmark/>

:<LuBookmark/>
}


<button onClick={()=>  
{
  if(isSaved){
    navigate('/applications')
  }else{
    navigate('/form',{
      state: {job:data}
    })
  }
  }}>{isSaved? "Remove from Application":"Add To My Applications"}</button>
</div>
<div className='w-full py-2.5'>
  <h4 className='text-xl font-raleway font-bold max-[640px]:text-center'>Job Information</h4>
  <div className='w-full'>
<JobInformation
Icon={FaBriefcase}
category="Job Type :"
Title={data?.job_type}
/>

<JobInformation
Icon={FaGlobeAmericas}
category="Location :"
Title={shortLocation()}
/>
<JobInformation
Icon={FaTag}
category="Category :"
Title={data?.category}
/>
    
  </div>

</div>

 </div>

  </div>

</main>
   </>
}
</> 
  )

}

function JobInformation({Icon,category,Title}){
  return(
    <div className='flex max-[640px]:grid max-[640px]:grid-cols-1   items-center gap-2 py-2.5'>
  <Icon className='text-[#1a2559] text-xl max-[640px]:mx-auto  dark:text-white'/>
  <span className='text-[#222c61] text-xl max-[640px]:mx-auto pl-1 dark:text-white'>{category}</span>
  <span className='text-[#222c61] text-xl max-[640px]:mx-auto dark:text-white'>{Title}</span>
</div>
  )
}