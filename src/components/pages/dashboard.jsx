
import { IoIosArrowDropdownCircle } from "react-icons/io";
import { useState,useEffect } from "react"
import { Link } from "react-router"
import supabase from '../../supabaseClient'

function Dashboard() {
const [Application,SetApplication]=useState([])
useEffect(() => {
    const getApplications = async () => {
     

    
        const { data, error } = await supabase
            .from('applications')
            .select('*')

        if (error) {
            console.log("error", error)
            return
        }

        SetApplication(data)
          
    }

    getApplications()
}, [])

let total=Application.length
  let applied = Application.filter(app => app.status === "Applied").length
  let interview = Application.filter(app => app.status === "Interview").length
  let offer = Application.filter(app => app.status === "Offer").length
  let rejected = Application.filter(app => app.status === "Rejected").length
  let underReview = Application.filter(app => app.status === "Under Review").length

  let appliedPercent = total ? applied / total * 100 : 0
  let interviewPercent = total ? interview / total * 100 : 0
  let offerPercent = total ? offer / total * 100 : 0
  let rejectedPercent = total ? rejected / total * 100 : 0
  let underReviewPercent = total ? underReview / total * 100 : 0

  let interviewEnd = appliedPercent + interviewPercent
  let offerEnd = interviewEnd + offerPercent
  let rejectedEnd = offerEnd + rejectedPercent

    return (
        <>
        <div className="dark:bg-gray-900">
            <main className="w-full  mt-5 py-5">
                <h2 className="px-2.5 text-3xl font-bold font-raleway dark:text-white">Welcome Back, Aayan!</h2>
                <p className="px-2.5 text-xl dark:text-white">Here Your Job Application Overview</p>
                <div className="max-w-292.5 justify-center mx-auto grid lg:grid-cols-4 max-[640px]:grid-cols-1 sm:grid-cols-2 px-2.5 mt-7.5 gap-3">
                <OverviewContent
                heading="Total Applications"
                count={Application.length}
                week="+2 this week"
                bgstyle="bg-[#e3edfa]"
                hstyle="text-[#112551]"
                pstyle="text-[#1d315d]"
                spanstyle="text-[#6792dd] "
                   />
            <OverviewContent
             heading="Interviews"
                count={Application.filter((app)=>app.status==="Interview").length}
                week="+1 this week"
                bgstyle="bg-[#fdf6e2]"
                hstyle="text-[#b96a25]"
                pstyle="text-[#b96a25] "
                spanstyle="text-[#9f9c99]  "
             />
            <OverviewContent
             heading="Offers"
                count={Application.filter((app)=>app.status==="Offer").length}
                week="+1 this week"
                bgstyle="bg-[#e4f7f2]"
                hstyle="text-[#488b7c]"
                pstyle="text-[#154635] "
                spanstyle="text-[#71ba9e]  "
         />
            <OverviewContent
            
             heading="Response Rate"
                count={`${(Application.filter((app)=>app.status!=="Applied").length/Application.length*100).toFixed(1)}%`}
                week="+12%"
                bgstyle="bg-[#f4f1fe] "
                hstyle="text-[#6667d1#112551]"
                pstyle="text-[#2732a1] "
                spanstyle="text-[#838de3]  "
              />

                </div>
                <div>

                </div>



            </main>

            <section className="w-full mt-7.5">
                <div className="max-w-292.5 flex lg:flex-row max-[640px]:flex-col sm:flex-col md:flex-row mx-auto justify-center gap-20 overflow-hidden py-3 px-3">
                    <div className="shadow-[0px_0px_30px_#ccc] basis-[40%]   h-70 transition duration-300 hover:-translate-y-1.75  dark:bg-white rounded-[20px]">
                        <h2 className="py-2.5 px-2.5 text-[#3e4c6a] text-2xl font-bold font-raleway max-[640px]:text-center sm:text-center">Application Status</h2>
                        <div className="flex max-[640px]:flex-col  items-center gap-10 px-3 py-4">
                            <div className="w-50 h-50 rounded-full  flex  items-center justify-center"   style={{
    background: total === 0
      ? "#e5e7eb"
      : `conic-gradient(
          #3b82f6 0% ${appliedPercent}%,
          #22c55e ${appliedPercent}% ${interviewEnd}%,
          #fbbf24 ${interviewEnd}% ${offerEnd}%,
          #ef4444 ${offerEnd}% ${rejectedEnd}%,
          #9ca3af ${rejectedEnd}% 100%
        )`
  }}>

                                <div className="w-30 h-30 rounded-full bg-white flex flex-col items-center justify-center">
                                    <h3 className="text-3xl font-bold">{Application.length}</h3>
                                    <p className="text-xl ">Total</p>
                                </div>
                            </div>
                            {/* chart right side */}
                            <div className="flex flex-col ">
                                <div className="flex  justify-between ">

                                    <Chartcontent
                                    color="bg-blue-500"
                                    text1="Applied"
                                    text2={Application.filter((app)=>app.status==="Applied").length}
                                    />

                                </div>

                                <div className="flex justify-between">

                                    <Chartcontent 
                                     color="bg-green-500"
                                    text1="Interview"
                                    text2={Application.filter((app)=>app.status==="Interview").length}
                                    
                                    />

                                </div>
                                 <div className="flex justify-between">

                                    <Chartcontent
                                          color="bg-yellow-500"
                                    text1="Offer"
                                    text2={Application.filter((app)=>app.status==="Offer").length}
                                    
                                    
                                    />

                                </div>
                                 <div className="flex justify-between">

                                    <Chartcontent
                                color="bg-red-500"
                                    text1="Rejected"
                                    text2={Application.filter((app)=>app.status==="Rejected").length}
                                    />

                                </div>


                            </div>

                        </div>

                    </div>
                    {/* upcoming-interview */}
                    <div className="basis-[40%]  h-70 overflow-hidden shadow-[0px_0px_30px_#ccc] dark:bg-white hover:-translate-y-1.75 transition duration-300 rounded-[20px]">
                        <h2 className="text-2xl py-2.5 px-2.5 text-[#47516b] font-bold font-raleway max-[640px]:text-center sm:text-center">Upcoming Interviews</h2>
                        <div className="flex flex-col gap-6 overflow-y-auto max-h-55 px-2.5 pb-2">

                         {Application.filter((app)=>app.status==="Interview")
                         .map((app)=>(


                           <IntervieContent
                           image={app.logo}
                           heading={`${app.company} - ${app.role}`}
                           para={app.interviewDate}
                           />
                      

                         ))
                         
                         
                         }

                         
                         

                        </div>

                    </div>

                </div>

            </section>

            <section className="w-full mt-7.5 px-10 max-[640px]:px-2 mb-7.5 ">
                <div className="w-full  transition duration-300 hover:-translate-y-1.75 max-w-292.5 mx-auto shadow-[0px_0px_30px_#ccc] px-6 rounded-[20px] dark:bg-white">

                
            <div className=" flex  justify-between max-[400px]:flex-col max-[400px]:justify-center   py-5">
                <h2 className="text-2xl font-bold font-raleway max-[400px]:text-center text-[#757a88]">Recent Applications</h2>
              
               <Link to="/applications"><button className="flex items-center max-[400px]:mx-auto gap-2 text-xl font-raleway font-bold max-[400px]:flex-row  text-[#2b2eb3]">view All <IoIosArrowDropdownCircle /></button></Link>
                 
            </div>

            <div className="w-full  max-w-292.5 mt-3 flex flex-col gap-2 ">

             {Application.slice(0,3).map((app)=>

          
               <RecentApp
               image4={app.logo}
               h4={app.role}
               span={`Applied ${app.appliedDate}`}
               btntext={app.status}
               btnstyling={
                app.status==="Applied"
                ? "text-[#658cf6] bg-[#d9e8fd] font-urbanist"
                :app.status==="Rejected"
                ? "text-[#e04952] bg-[#fecdca] font-urbanist"
                :app.status==="Interview"
                ? "text-[#b0774b] bg-[#fdedb8] font-urbanist"
                :app.status==="Offer"
                ? "text-[#2b7e5f] bg-[#b4f2d5] font-urbanist"
                :app.status==="Under Review"
                ?"text-[#c69056] bg-[#fdedb8] font-urbanist"
                :"text-red-500 bg-red-100"
               }
        
               />
                  )
             }
              
                     </div>
            
            </div>

            </section>
            </div>

        </>
    )
}

export default Dashboard




function OverviewContent({heading,count,week,bgstyle,hstyle,pstyle,spanstyle}){

return(

    <div className={`shadow-[0px_0px_30px_#ccc] rounded-[20px] px-3 py-3 ${bgstyle} hover:-translate-y-1.75 transition duration-300`}>
                        <h4 className={`text-2xl font-bold font-raleway py-1.25 ${hstyle}`}>{heading}</h4>
                        <p className={`text-4xl ${pstyle} py-1.25 font-bold`}>{count}</p>
                        <span className={`text-2xl ${spanstyle} font-urbanist font-semibold py-1.25`}>{week}</span>

                    </div>

)

}




function Chartcontent({color,text1,text2}) {
    return (
        <div className="w-full flex  items-center gap-3 py-2.5">
            <span className={`w-2 ${color} h-2 rounded-full`}></span>
            <span>{text1}</span>
            <div>
                <h4>{text2}</h4>
            </div>
        </div>

    )
}


function IntervieContent({image,heading,para}){
    return(
        <div className="flex items-center gap-3 px-2.5">
                             <img src={image} alt="" className="w-10" />   
                             {/* interview-content */}
                             <div>
                              <h4 className="text-gray-900 text-xl">{heading}</h4>
                              <p className="text-[#a2aab5]">{para}</p>
                             </div>
                            </div>
    )
}

function RecentApp({image4,h4,span,btntext,btnstyling}){
    return(
 <div className="flex justify-between  max-[400px]:flex-col  max-[640px]:py-2.5 items-center">
                <div className="flex gap-2 max-[640px]:gap-3  py-2.5">
                    <img src={image4} alt=""  className="w-15 h-15"/>
                    <div className="flex flex-col">
                        <h4>{h4}</h4>
                        <span>{span}</span>
                    </div>
                </div>
                <button className={`${btnstyling} w-30 px-1  py-1 rounded-[20px] font-bold`}>{btntext}</button>
                </div>

    )
}