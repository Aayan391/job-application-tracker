import { FaMagnifyingGlass } from "react-icons/fa6";
import { IoIosMoon } from "react-icons/io";
import { FaBell } from "react-icons/fa6";
import { CiSettings } from "react-icons/ci";

function Navbar(){
    return(
    <header className="w-full flex justify-between shadow-[0px_0px_30px_#ccc] py-2.5 px-2.5">
        <div className="flex items-center gap-3 border border-[#ccc] w-[30%] py-1.25 rounded-[20px]">
        <FaMagnifyingGlass className="text-[#ccc] px-1.25 text-3xl" />
        <input type="text" placeholder="Enter Your Applications..." className="outline-0 w-75"/>
        </div>
        <div className="flex gap-4 text-3xl">
<IoIosMoon className="text-[#1b263a]" />
<FaBell className="text-[#636b78]" />
<CiSettings />
        </div>

    </header>
    )
}

export default Navbar