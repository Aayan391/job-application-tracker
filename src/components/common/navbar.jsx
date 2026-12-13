import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoIosMoon } from "react-icons/io";
import { FaBell } from "react-icons/fa6";
import { CiSettings } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { Link } from "react-router";
import { profileContext } from "../../Context/Profileprovider";
import { useContext, useState } from "react";
import { HiMiniBars3CenterLeft } from "react-icons/hi2";

function Navbar({open,setopen}){
    let {search,setsearch}=useContext(profileContext)
    let {preferences,setpreferences,notification,setnotification}=useContext(profileContext)
    let [shownotification,setshownotification]=useState(false)
    let unreadCount=notification.filter((item)=>item.read===false).length
    let markRead=(id)=>{
        setnotification((prev)=>
        prev.map((item)=>
            item.id===id
        ? {...item,read:true}
        :item
        )
        )
    }

let deletenotification=(id)=>{
    setnotification((prev)=>
    prev.filter((item)=>item.id!==id)
    )
}

    let handlePreferences=()=>{
        setpreferences({
            ...preferences,
          appearance:preferences.appearance==="Dark"?"Light":"Dark"
        })
    }
    return(
    <header className="w-full flex sticky bg-white dark:bg-white top-0 z-50 justify-between  shadow-[0px_0px_30px_#ccc] py-2.5 px-2.5">
              <div className="lg:hidden">
<HiMiniBars3CenterLeft onClick={()=>setopen(!open)} className="text-2xl font-bold "/>
</div>

        <div className="flex hidden lg:flex items-center gap-3 border border-[#ccc] w-[30%] py-1.25 rounded-[20px]">

        <FaMagnifyingGlass className="text-[#ccc] px-1.25 text-3xl" />
        <input value={search} onChange={(e)=>setsearch(e.target.value)} type="text" placeholder="Enter Your Applications..." className="outline-0 w-75"/>
        </div>
  
        
        <div className="flex gap-4 text-3xl">
<IoIosMoon onClick={handlePreferences} className="text-[#1b263a]" />
<div className="relative">
<FaBell onClick={()=>setshownotification(!shownotification)} className="text-[#636b78] cursor-pointer" />
  {
    unreadCount>0&&(
        <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-[5px] flex item-center justify-center">
            {unreadCount}
        </span>
    )
  }


        
            <div className={`absolute right-0 top-10 w-80 bg-white shadow-lg rounded-lg p-4 z-50 text-black origin-top transform transition-all duration-300 ease-out ${
                shownotification? "scale-y-100 opacity-100 visible"
                : "scale-y-0 opacity-0 invisible pointer-events-none"
            }`}>

                <h2 className="font-bold text-lg">Notifications</h2>

                {notification.length === 0 ? (
                    <p className="text-gray-500 mt-3">No notifications yet</p>
                ) : (
                    <div className="mt-3 space-y-3">
                        {notification.map((item) => (
                            <div key={item.id} onClick={()=>markRead(item.id)} className={`border-b border-gray-200 pb-3 cursor-pointer ${
                                item.read ? "bg-white" : "bg-blue-50 px-2.5 py-1.25"
                            }`}>
                                <div className="flex justify-between item-center">
                                <p className="font-medium text-sm">{item.message}</p>
                                  <MdDelete onClick={(e)=>{e.stopPropagation(), deletenotification(item.id)}} 
                                    className="text-red-500 cursor-pointer shrink-0"
                                    />
                                 
                                  </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    {new Date(item.date).toLocaleDateString()}
                                </p>
                            </div>
                        ))}
                    </div>
                )}

            </div>
         
    </div>
<Link to='/settings'><CiSettings /></Link>
        </div>

    </header>
    )
}

export default Navbar