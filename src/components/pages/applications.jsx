import React, { useContext } from 'react'
import { FaMagnifyingGlass } from "react-icons/fa6";

import { FiPlus } from "react-icons/fi";
import { FaEdit } from "react-icons/fa";
import { RiDeleteBin6Fill } from "react-icons/ri";

import { useState, useEffect } from 'react';
import { BsArrowLeftCircleFill } from "react-icons/bs";
import { BsArrowRightCircleFill } from "react-icons/bs";
import supabase from '../../supabaseClient'
import { Link,useLocation,useNavigate } from 'react-router';
import { profileContext } from '../../Context/Profileprovider';
import { toast } from 'react-toastify';
export default function Applications() {
  let {search,setsearch}=useContext(profileContext)

  
    let [content, setContent] = useState([])
    const [CurrentPage, SetCurrentPage] = useState(1)
    const [selectedStatus, setSelectedStatus] = useState("All Status")
    const [selectedMonth, setSelectedMonth] = useState("All Months")
    const [selectSort,setSelectSort]=useState("ALL")
   let appContent = async () => {
    

  
    const { data, error } = await supabase
        .from('applications')
        .select('*')

    if (error) {
        console.log("Error:", error)
        return
    }

    setContent(data)

}
    useEffect(() => {
        appContent()

    }, [])


    const filteredApplications=content.filter((obj)=>{
       const searchMatch=obj.company.toLowerCase().includes(search.toLowerCase()) ||
obj.role.toLowerCase().includes(search.toLowerCase())

      const statusMatch=selectedStatus==="All Status" ||
      obj.status===selectedStatus;
      const monthMatch=selectedMonth==="All Months" ||
       new Date(obj.appliedDate).getMonth()===Number(selectedMonth);
       return statusMatch&&monthMatch&&searchMatch;




    })

    useEffect(()=>{
        SetCurrentPage(1)
    },[search])
    


    const sortedApplication=[...filteredApplications].sort((a,b)=>{
        if(selectSort==="Newest"){
            return new Date(b.appliedDate)-new Date(a.appliedDate)
        }else if(selectSort==="Oldest") {
            return new Date(a.appliedDate)-new Date(b.appliedDate)
        }
        return 0;
    })

    

    const itemPerPage = 10;
    const totalPages = Math.ceil(filteredApplications.length / itemPerPage)
    let startIndex = (CurrentPage - 1) * itemPerPage
    const visibleApplications = sortedApplication.slice(
        startIndex,
        startIndex + itemPerPage
    )





    return (
        <>
        <div className='dark:bg-gray-900'>
        <div className='w-full  max-w-292.5 mx-auto mt-3 px-3 lg:hidden'>
    <div className='flex items-center gap-3 border border-[#ccc] rounded-full px-4 py-3 bg-white'>
        <FaMagnifyingGlass className='text-gray-400' />
        <input
            value={search}
            onChange={(e) => setsearch(e.target.value)}
            type="text"
            placeholder="Enter Your Applications..."
            className='outline-none w-full'
        />
    </div>
</div>
            <main className='w-full max-w-292.5 flex lg:flex-row  max-[900px]:flex-col  mt-7.5 justify-center items-center gap-5'>
                <div className='basis-[20%] max-[900px]:w-[95%] '>
                    <select name="" id="" value={selectedStatus} onChange={(e) => { setSelectedStatus(e.target.value); SetCurrentPage(1) }} className='w-full border border-[#ccc] dark:bg-gray-900 dark:text-white outline-0 py-1.25 px-1.25 rounded-[20px]'>
                        <option value="All Status">All Status</option>
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
                <div className='basis-[20%] max-[900px]:w-[95%] '>
                    <select name="" id="" value={selectedMonth} onChange={(e) => { setSelectedMonth(e.target.value); SetCurrentPage(1) }} className='w-full border  border-[#ccc] dark:bg-gray-900 dark:text-white outline-0 py-1.25 px-1.25 rounded-[20px]'>
                        <option value="All Months">All Months</option>
                        <option value="0">January</option>
                        <option value="1">February</option>
                        <option value="2">March</option>
                        <option value="3">April</option>
                        <option value="4">May</option>
                        <option value="5">June</option>
                        <option value="6">July</option>
                        <option value="7">August</option>
                        <option value="8">September</option>
                        <option value="9">October</option>
                        <option value="10">November</option>
                        <option value="11">December</option>
                    </select>
                </div>

                <div className='basis-[20%] max-[900px]:w-[95%] '>
                    <select name="" id="" value={selectSort} onChange={(e)=>{setSelectSort(e.target.value);SetCurrentPage(1)}} className='w-full border border-[#ccc] dark:bg-gray-900 dark:text-white outline-0 py-1.25 px-1.25 rounded-[20px]'>
                        <option value="ALL">ALL</option>
                        <option value="Newest">Date(Newest)</option>
                        <option value="Oldest">Date(Oldest)</option>
                    </select>
                </div>
                <div className='basis-[25%] max-[900px]:w-[95%] '>
                     <Link to='/form'>
                    <button className='w-full flex gap-4 items-center bg-[#2c70fd] py-2.5 text-white justify-center text-2xl px-1.25 rounded-[20px] font-raleway'>
                    <FiPlus />  Add Application
                    </button>
                    </Link>   
                </div>
            </main>
            <section className='w-full  overflow-x-auto mt-5'>
                <table className='w-full  mx-auto border-collapse'>
                    <thead>
                        <tr className='bg-[#f7f9fb] dark:bg-gray-900 text-[#1b2639] dark:text-white text-left'>
                            <th className='px-4 py-4 sticky left-0 bg-white dark:bg-gray-900 dark:text-white'>Company</th>
                            <th className='px-4 py-4' >Role</th>
                            <th className='px-4 py-4' >Status</th>
                            <th className='px-4 py-4'>Applied Date</th>
                            <th className='px-4 py-4'>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                       { visibleApplications.length===0
                       ? (<tr>
                        <td colSpan="5" className='text-center py-3 text-3xl dark:text-white'>No Application Found</td>
                       </tr>
                       )
                       :visibleApplications.map((obj, ind) => {
                            console.log(obj);

                            return (

                                <AppContent
                                    key={obj.id}
                                    id={obj.id}
                                    image={obj.logo}
                                    cName={obj.company}
                                    role={obj.role}
                                    status={obj.status}
                                    appDate={obj.appliedDate}
                                    onDeleted={() => setContent(prev => prev.filter(item => item.id !== obj.id))}


                                />
                            )

})
                    }


                    </tbody>
                </table>
            </section>
            {/* pagination */}
            <div className='w-full flex justify-end gap-2 text-2xl p-4'>
                <button disabled={CurrentPage === 1} onClick={() => SetCurrentPage(CurrentPage - 1)} className='text-gray-400'><BsArrowLeftCircleFill /></button>
                {Array.from({ length: totalPages }, (_, index) => (
                    <button
                        key={index}
                        onClick={() => SetCurrentPage(index + 1)}
                        className={`w-8 h-8 rounded-md ${CurrentPage === index + 1
                            ? "bg-blue-600 text-white border-blue-600"
                            : "bg-white text-gray-600 border-gray-200"
                            }`}
                    >
                        {index + 1}
                    </button>

                ))}


                <button disabled={CurrentPage === totalPages || totalPages === 0} onClick={() => SetCurrentPage(CurrentPage + 1)} className='text-gray-400'><BsArrowRightCircleFill /></button>
            </div>

</div>
        </>
    )
}


function AppContent({ id, image, cName, role, status, appDate, onDeleted }) {

const navigate=useNavigate()
const location=useLocation()

let deleteComponent = async () => {
const confirmDelete=window.confirm(
       "Are you sure you want to delete this application?"

)

if(!confirmDelete) return;
    try {
        const { error } = await supabase
            .from('applications')
            .delete()
            .eq('id', id)

        if (error) {
            console.log("Error:", error)
            toast.error("Failed to delete application!")
            return
        }

         onDeleted()
         toast.success("Application deleted successfully")

    } catch (error) {
        console.log("error", error)
    }
}



    const statusStyle = {
        "Applied": "bg-[#cfe0fe] text-[#5c92f9]",
        "Interview": "bg-[#feeeaf] text-[#ba8554]",
        "Offer": "bg-[#b4f0d2] text-[#24775f]",
        "Rejected": "bg-[#fecbc9] text-[#eb5358]",
        "Under Review": "bg-[#feeeaf] text-[#ba8554] max-[675px]:text-[10px]"
    }

    return (
        <tr>
            <td className='flex gap-3 px-4 py-4 sticky left-0 bg-white dark:bg-gray-900 dark:text-white max-[640px]:px-8'>
                <img src={image} alt="" className='w-8' />
                <h4>{cName}</h4>
            </td>

            <td className='px-4 py-4 dark:text-white'>
                <h4>{role}</h4>

            </td>
            <td className='py-4'>
                <button className={`${statusStyle[status]} px-4  py-1.25 rounded-[20px]`}>{status}</button>
            </td>
            <td className='px-4 py-4 dark:text-white'>
                <span>{appDate}</span>
            </td>
            <td className='flex gap-4 px-4 py-4'>
                <FaEdit onClick={()=>navigate('/form',{state:{id:id}})
                 } className='text-xl text-[#95a5bb]' />
                <RiDeleteBin6Fill onClick={deleteComponent} className='text-xl text-red-500' />
            </td>
        </tr>

    )
}