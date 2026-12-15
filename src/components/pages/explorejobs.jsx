import React, {useState ,useEffect } from 'react'
import { FaMagnifyingGlass } from "react-icons/fa6";
import { LuBookmark } from "react-icons/lu";
import { MdOutlineBookmark } from "react-icons/md";
import { FaBriefcase } from "react-icons/fa";
import { FaGlobeAmericas } from "react-icons/fa";
import { FaCode } from "react-icons/fa";
import { FaCalendarAlt } from "react-icons/fa";
import { FaArrowRight } from "react-icons/fa6";
import axios from 'axios';
import { Link} from 'react-router';
import supabase from '../../supabaseClient';

function shortLocation(location){
    if(!location) return "Worldwide"
    return location.split(",")[0].trim();

}

export default function Explorejobs() {
    

    
let [expolrejobs,setexpolrejobs]=useState([]);
let [alljobs,setalljobs]=useState([])
let [searchtext,setsearchtext]=useState('')
let [jobtype,setjobtype]=useState('')
let [location,setlocation]=useState('')
let [category,setcategory]=useState('')
let [sort,setsort]=useState('Latest')
let [savejob,setsavejob]=useState([])
let getJobs=async()=>{
    let apiRes=await axios.get(`https://remotive.com/api/remote-jobs`)
    let {data}=apiRes
  let {jobs}=data;
  
  setexpolrejobs(jobs)
  setalljobs(jobs)
    
    


}


function applyFilter(){
let filterdjobs=[...alljobs]
//search
if(searchtext){
    filterdjobs=filterdjobs.filter((job)=>{
     return   job.title.toLowerCase().includes(searchtext.toLowerCase())||
        job.company_name.toLowerCase().includes(searchtext.toLowerCase())
    })
}
    if(jobtype){
        filterdjobs=filterdjobs.filter((job)=>{
          return  job.job_type===jobtype

        })
    
    }
    // loaction
    if(location){
        filterdjobs=filterdjobs.filter((job)=>{
           return shortLocation(job.candidate_required_location).toLowerCase()===location.toLowerCase()
        })
    }

    // category
    if(category){
        filterdjobs=filterdjobs.filter((job)=>{
         return  job.category===category
        })
    }

  
filterdjobs.sort((a,b)=>{
    if(sort==="Latest"){
     return new Date(b.publication_date)-new Date(a.publication_date)
    }else if(sort==="Oldest"){
        return new Date(a.publication_date)-new Date(b.publication_date)
    }
    return 0
})
    
    
    setexpolrejobs(filterdjobs)





}

useEffect(()=>{
getJobs();
getsaveJobId();


},[])
 
let getsaveJobId=async()=>{
    const {data,error}=await supabase
    .from('applications')
    .select('remotiveJobId')

    if(error){
        console.log(error);
        return
        
    }

    let ids=data.map((item)=>item.remotiveJobId)
    setsavejob(ids)

}


  return (
   <>
<div className='w-full mt-3 dark:bg-gray-900  bg-[#f0f4fd]'>
<h2 className='text-3xl max-[640px]:text-2xl max-[640px]:text-center font-bold px-3 font-raleway dark:text-white text-[#323f5a]'>Explore Remote Jobs</h2>
<p className='text-xl max-[640px]:text-center px-3 font-urbanist text-[rgb(154,166,184)] dark:text-white'>Find Your Next Opportunity Save Your Jobs To Your Tracker</p>
<div className='w-full max-w-330 flex max-[900px]:flex-col mt-7.5 items-center mx-auto px-3 gap-3'>
    <div className='basis-[30%] max-[900px]:w-[95%]  flex items-center gap-3 border border-[#ccc] px-2.5 py-1.25 rounded-[10px]'>
         <FaMagnifyingGlass className='text-[#ccc] text-xl'/>
        <input value={searchtext} onChange={(e)=>setsearchtext(e.target.value)} type="text"  placeholder='Search by job title or company' className='outline-0 dark:placeholder:text-white dark:text-white w-full min-w-0'/>
    </div>
    <div className='basis-[15%] max-[900px]:w-[95%]'>
    <select name="" id="" value={jobtype} onChange={(e)=>setjobtype(e.target.value)} className='w-full dark:text-white outline-0 border border-[#ccc] dark:bg-gray-900 px-2.5 py-1.25 rounded-[10px]'>
   <option value="">ALL Job Type</option>
   <option value="full_time">fullTime</option>
   <option value="part_time">partTime</option>
   <option value="contract">Contract</option>
   <option value="freelance">Freelance</option>

    </select>
    </div>
    <div className='basis-[15%] max-[900px]:w-[95%]'>
        <select name="" id="" value={location} onChange={(e)=>setlocation(e.target.value)} className=' w-full dark:text-white outline-0 border border-[#ccc] dark:bg-gray-900 px-2.5 py-1.25 rounded-[10px]'>
            <option value="">All Locations</option>
            <option value="Worldwide">Worldwide</option>
            <option value="USA">USA</option>
            <option value="LATAM">LATAM</option>
            <option value="Europe">Europe</option>
    
        </select>
    </div>
    <div className='basis-[15%] max-[900px]:w-[95%]'>
        <select name="" id="" value={category} onChange={(e)=>setcategory(e.target.value)} className='outline-0 dark:text-white border border-[#ccc] dark:bg-gray-900 px-2.5 py-1.25 rounded-[10px] w-full'>
            <option value="">All Categories</option>
            <option value="Software Development">Software Development</option>
            <option value="Marketing">Marketing</option>
            <option value="Data and Analytics">Data and Analytics</option>
            <option value="Customer Service">Customer Service</option>
            <option value="Information Technology">Information Technology</option>
            <option value="Writing">Writing</option>
            <option value="Sales">Sales</option>
            <option value="Artificial Intelligence">Artificial Intelligence</option>
             <option value="All others">All others</option>
          
        </select>
    </div>
<div className='basis-[15%] max-[900px]:w-[95%]'>
    <select name="" id=""  value={sort} onChange={(e)=>setsort(e.target.value)} className='outline-0 dark:text-white dark:bg-gray-900 max-[900px]:w-full border border-[#ccc] px-2.5 py-1.25 rounded-[10px]'>
        <option value="Latest">Latest</option>
        <option value="Oldest">Oldest</option>
       </select>
</div>
<div className='w-full flex items-center bg-[#2378fe]  basis-[15%] rounded-[10px] px-2.5 py-1'>
    <FaMagnifyingGlass className='text-white text-xl'/>
  <button onClick={applyFilter} className='w-full text-white text-xl'>Apply Filter</button>
</div>
</div>
<main className='w-full justify-center  mx-auto gap-4 max-w-330  lg:flex  grid grid-cols-1 sm:grid-cols-2  lg:flex-wrap mt-7.5 py-5'>
  
   {expolrejobs.map((obj,ind)=>{
    return(
  <ExporeJobs
  id={obj.id}
  job={obj}
  img={obj.company_logo}
  cname={obj.company_name}
  jtype={obj.job_type}
  location={obj.candidate_required_location}
  salary={obj.salary}
  category={obj.category}
  isSaved={savejob.includes(obj.id)}
  PubDate={new Date(obj.publication_date).toLocaleDateString("en-GB")}
  />
    )
   

    
  
   })}


</main>
</div>



   </>
  )
}


function ExporeJobs({img,cname,jtype,location,salary,category,id,job,PubDate,isSaved}){
      
    return(
    <div className='lg:w-[30%] w-[97%] dark:bg-white sm:w-[97%] mx-auto min-w-0 shadow-[0px_0px_30px_#ccc] rounded-[10px] px-4 py-2.5'>
        <div className='flex justify-between'>
            <div className='flex items-center gap-2'>
            <img src={img} alt="" className='w-15' /> 
            <div className='min-w-0'>
                <h4 className='text-xl font-bold py-1.25'>{cname}</h4>
                <div className='flex items-center gap-2'>
                <p>{jtype}</p>
                <span className='w-2 h-2 bg-[#223467] inline-block rounded-full dark:text-white'></span>
                <p>{shortLocation(location)}</p>
                </div>
 
            </div>
            </div>
               <div>
                {
isSaved?( <MdOutlineBookmark className='text-2xl text-blue-600'/>
):
(<LuBookmark className='text-2xl'/>
)}
                </div>
        </div>
         <h4 className='py-2.5  font-semibold'>{category}</h4>
         <div className='flex gap-2 items-center flex-wrap py-1.25'>
            <div className='flex items-center gap-2 min-w-0  text-[#1740af] bg-[#d9e9fd] rounded-[10px]'>
<FaBriefcase/>
<p>{jtype}</p>
            </div>
                      <div className='flex items-center gap-2  text-[#1740af] bg-[#d9e9fd] rounded-[10px]'>
<FaGlobeAmericas />
<p>{shortLocation(location)}</p>
            </div>
                      <div className='flex items-center gap-3 text-[#1740af] bg-[#d9e9fd] rounded-[10px]'>
<FaCode />
<p>{category}</p>
            </div>

         </div>
         <p className='py-2.5 text-xl text-[#050b32] font-semibold '>{salary}</p>
         <div className='flex items-center gap-2 justify-between'>
            <div className='flex  gap-2 flex-1 min-w-0'>
<FaCalendarAlt className='text-[#152563] text-2xl '/>
<span className='text-[#1e285f] font-semibold'>{PubDate}</span>
            </div>
            <div className='flex items-center gap-2 bg-[#edf3fd] border border-[#92b9fb] text-[#1d5cfa] px-2.5 py-1.25 rounded-[10px]'>
  <Link to={`/explore-jobs/${id}`}
  state={{job:job,isSaved:isSaved}}
  ><button className='text-[#1d5cfa] font-bold'>View Details</button></Link>
<FaArrowRight/>
            </div>

         </div>
    </div>
    )
}