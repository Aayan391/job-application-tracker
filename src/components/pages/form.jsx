import React, { useState,useEffect,useContext } from 'react'

import { useNavigate,useLocation } from 'react-router'
import supabase from '../../supabaseClient'
import { profileContext } from '../../Context/Profileprovider'
import { toast } from 'react-toastify'
export default function Form() {
let {addNotification,preferences}=useContext(profileContext)

let [company,setCompany]=useState('')
let [role ,setRole]=useState('')
let [salary,setSalary]=useState('')
let [status,setStatus]=useState('Applied')
let [appliedDate,setAppliedDate]=useState('')
let [notes,setNotes]=useState('')

const navigate = useNavigate()
const location =useLocation()
const editId=location.state?.id;
const job=location.state?.job;
useEffect(()=>{
  if(editId){
   getApplication()
  }
else if(job){
  setCompany(job.company_name)
  setRole(job.title)
  setSalary(job.salary)
}

},[editId],[job])

let getApplication=async()=>{
  try{
 const { data, error } = await supabase
    .from('applications')
    .select('*')
    .eq('id', editId)
    .single()

if (error) {
    console.log("error", error)
    return
}

setCompany(data.company)
setRole(data.role)
setSalary(data.salary)
setStatus(data.status)
setAppliedDate(data.appliedDate)
setNotes(data.notes)

 
 
  }
  
  catch(error){
    console.log("error",error);
    
  }

}



const handleSubmit=async()=>{
  if(!company||!role||!appliedDate){
  alert("Please filled all required fields")
  return
}
const newApplication={
company,
role ,
salary,
status,
appliedDate,
notes,
logo:`https://www.google.com/s2/favicons?domain=${company}.com&sz=128`,
...(job&&{remotiveJobId:job.id})
}


try {
 let response;

if (editId) {
    response = await supabase
        .from('applications')
        .update(newApplication)
        .eq('id', editId)
} else {
    response = await supabase
        .from('applications')
        .insert([newApplication])
}

if (response.error) {
    console.log("error", response.error)
    return
}
if(editId){
  toast.success("Application updated successfully!")
}else{
  toast.success("Application added successfully!")
}


if(!editId&&preferences.notification.jobUpdates){
  addNotification(
    `${newApplication.company} application added sucessfully`,
    "application"
  )
}

navigate('/applications')



}catch(error){
  console.log("error",error);
  

}

}

  return (
  <>
  <div className='w-full max-w-270 shadow-[0px_0px_30px_#ccc] mx-auto '>
  <h2 className='text-3xl max-[640px]:text-xl font-bold pl-3 py-4 text-[#202f56]'>{editId?"Edit Applications":"Add New Applications"}</h2>
  <div className='px-3 py-3'>
    <label htmlFor="" className='py-2.5 text-gray-900'>Company Name <span>*</span></label>
    <input type="text" value={company} onChange={(e)=>setCompany(e.target.value)} className='w-full outline-0 border border-[#ccc] px-2.5 py-1.25 rounded-[5px] placeholder="eg.Google" '/>
  </div>
    <div className='px-3 py-3'>
    <label htmlFor="" className='py-2.5 text-gray-900'>Job Role <span>*</span></label>
    <input type="text" value={role} onChange={(e)=>setRole(e.target.value)}  className='w-full outline-0 border border-[#ccc] px-2.5 py-1.25 rounded-[5px] placeholder="eg.Software-Engineer" '/>
  </div>
  <div className='flex max-[640px]:flex-col w-full gap-7.5 py-3 px-3 '>
    <div className='basis-[45%] '>
    <label htmlFor="" className='py-2.5 text-gray-900'>Salary Range</label>
    <div>
    <input type="text" value={salary} onChange={(e)=>setSalary(e.target.value)}  className='w-full outline-0 border border-[#ccc] px-2.5 py-1.25 rounded-[5px] placeholder="eg.Software-Engineer" '/>
  </div>
  </div>
  <div className='basis-[45%]'>
    <label htmlFor="" className='py-2.5 text-gray-900'>Application Status</label>
    <div>
        <select name="" value={status} onChange={(e)=>setStatus(e.target.value)} id="" className='w-full outline-0 border border-[#ccc] px-2.5 py-1.25 rounded-[5px]'>
            <option value="Applied">Applied</option>
            <option value="Interview">Interview</option>
            <option value="Offer">Offer</option>
            <option value="Rejected">Rejected</option>
                 <option value="Under Review">Under Review</option>
        </select>
    </div>
  </div>
  </div>
  <div className='flex max-[640px]:flex-col w-full gap-7.5 mx-auto px-3 py-3'>
    <div className='basis-[45%] '>
 <label htmlFor="" className='py-2.5 text-gray-900'>Applied Date<span>*</span> </label>
 <div>
    <input type="date" value={appliedDate} onChange={(e)=>setAppliedDate(e.target.value)} className='w-full outline-0 border border-[#ccc] px-2.5 py-1.25 rounded-[5px]'/>
 </div>
    </div>
    <div className='basis-[45%]'>
<label htmlFor="" className='py-2.5 text-gray-900'>Notes</label>
<div>
    <textarea name="" value={notes} onChange={(e)=>setNotes(e.target.value)}    id="" className='w-full border border-[#ccc] outline-0 resize-none h-50 rounded-[5px]'></textarea>
</div>
<div className='flex w-full justify-between px-3 py-3'>
    <button type='button' className='w-[40%] bg-[#f0f3f8] text-[#3f4e70] px-1.25 py-2.5 rounded-[5px] font-bold' onClick={()=>navigate('/applications')}  >Cancel</button>
    <button onClick={handleSubmit} type='button' className='bg-[#2b70fc] w-[50%] text-white rounded-[5px] font-bold px-1.25 py-2.5'>{editId?"Update":"Save"}</button>
</div>
    </div>
  </div>

  </div>
  
  </>
  )
}
