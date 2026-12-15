import React from 'react'
import img1 from "../../assets/images/Amazon Logo with Orange Smile Arrow.png"
import { useState } from 'react'
import { profileContext } from '../../Context/Profileprovider'
import { useContext } from 'react'
export default function Settings() {
    let { profile, setprofile,preferences,setpreferences } = useContext(profileContext)
     let [formdata,setformdata]=useState(profile)
    let handleSubmit = (e) => {
        e.preventDefault()
        setprofile(formdata)

    }

    let handleImage = (e) => {
        let files = e.target.files[0]
        if (files) {
            let reader = new FileReader()
            reader.onloadend = () => {
                setformdata({
                    ...formdata, image: reader.result
                })
            }

            reader.readAsDataURL(files)

        }

    }

let handleApperance=(e)=>{
    setpreferences({
        ...preferences,
        appearance:e.target.value
    })
}


    return (
        <>
     
            <main className='w-full dark:bg-gray-900  py-5'>
                <h2 className='text-2xl font-bold text-[#404e6f] max-[768px]:text-center dark:text-white  font-raleway px-11'>Settings</h2>
                <p className='text-xl max-[768px]:text-center font-urbanist px-10 dark:text-white'>Manage your profile and app preferences</p>
                <div className='w-full max-w-292.5 flex max-[768px]:flex-col justify-center gap-5 py-5'>
                    {/* left-content */}
                    <div className='basis-[45%] dark:bg-white max-[768px]:w-[97%] max-[768px]:mx-auto shadow-[0px_0px_30px_#ccc] px-3 py-3 rounded-[15px]'>
                        <h4 className='text-2x font-bold text-[#65768f]  '>Profile Information</h4>
                        <form onSubmit={handleSubmit}>
                            <div className='flex gap-3 items-center py-2.5'>
                                <img src={formdata.image || img1} alt="" className='w-14 h-14 rounded-full' />
                                <label className='border border-[#a5c0f7] w-30 h-10 px-2 py-2 rounded-[5px]  text-[#6195f7]'>
                                    Choose Photo
                                    <input type="file" accept='image/*' hidden onChange={handleImage} />
                                </label>
                            </div>
                            <div className='flex flex-col py-2.5 '>
                                <label htmlFor="" className='py-2 font-semibold text-[#65768f]  '>FullName</label>
                                <input type="text" value={formdata.name} onChange={(e) => setformdata({ ...formdata, name: e.target.value })} className='outline-0 border border-[#ccc] py-1.25 rounded-[5px] px-2' />
                            </div>
                            <div className='flex flex-col py-2.5'>
                                <label htmlFor="" className='py-2 font-semibold text-[#65768f]  '>Role</label>
                                <input type="text" value={formdata.role} onChange={(e) => setformdata({ ...formdata, role: e.target.value })} className='outline-0 border border-[#ccc] py-1.25 rounded-[5px] px-2' />
                            </div>
                            <div className='flex flex-col py-2.5'>
                                <label htmlFor="" className='py-2 font-semibold text-[#65768f]  '>Email</label>
                                <input type="email" placeholder='aayan123@gmail.com' value={formdata.email} onChange={(e) => setformdata({ ...formdata, email: e.target.value })} className='outline-0 border border-[#ccc] py-1.25 rounded-[5px] px-2' />
                            </div>
                            <div className='flex flex-col py-2.5'>
                                <label htmlFor="" className='py-2 font-semibold text-[#65768f]  '>Bio</label>
                                <textarea name="" id="" placeholder='Hello I am a fullStack Devloper i am passinate about building modern web applications' value={formdata.bio} onChange={(e) => setformdata({ ...formdata, bio: e.target.value })} className='w-full h-50 resize-none outline-0 border border-[#ccc]  rounded-[10px] px-2 py-2'></textarea>
                            </div>
                            <div className='w-full py-2.5'>
                                <button type='submit' className='w-full bg-[#2267fa] text-white py-2.5 rounded-[5px] '>Save Changes</button>
                            </div>
                        </form>
                    </div>
                    {/* preferences */}
                    <div className='basis-[45%] dark:bg-white max-[768px]:w-[97%] max-[768px]:mx-auto h-80 shadow-[0px_0px_30px_#ccc] rounded-[15px] px-3 py-3'>
                        <h4 className='text-[#435270] text-xl font-bold  '>Preferences</h4>
                        <h4 className='text-[#435270] font-semibold py-2  '>Notifications</h4>
                        <div className='w-full flex flex-col'>
                            <Notification
                                heading="Job updates"
                                checked={preferences.notification.jobUpdates}
                                onChange={(value)=>
                                  setpreferences({
                                    ...preferences,
                                    notification:{
                                    ...preferences.notification,
                                    jobUpdates:value
                                    }

                                  })  
                                }
                            />
                            
                        </div>
                        <div className='mt-10'>
                            <h4>Apperance</h4>
                            <div className='w-full flex gap-5 justify-evenly py-3'>
                                <Apperance
                                    heading="Light"
                                    value="Light"
                                    checked={preferences.appearance==="Light"}
                                    onChange={handleApperance}
                                />
                                <Apperance
                                    heading="Dark"
                                    value="Dark"
                                      checked={preferences.appearance==="Dark"}
                                    onChange={handleApperance}
                                />
                               

                            </div>
                        </div>
                        {/* languages */}
                      
                    </div>
                </div>
            </main>
        </>
    )
}

function Notification({ heading,checked,onChange }) {
    return (
        <>
            <div className='flex justify-between items-center py-3'>
                <div className='flex gap-2 items-center'>
               
                    <h4>{heading}</h4>
                </div>
                <label className='relative inline-flex items-center cursor-pointer'>
                    <input type="checkbox" checked={checked} onChange={(e)=>onChange(e.target.checked)} className='sr-only peer' />
                    <div className='w-11 h-6 bg-gray-300 rounded-full peer-checked:bg-blue-600 transition-colors'></div>
                    <span className='absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform peer-checked:translate-x-5'></span>
                </label>
            </div>


        </>
    )

}

function Apperance({ heading,value,onChange ,checked}) {
    return (
        <div className='flex gap-4 items-center w-30 border border-[#ccc] justify-center rounded-[5px] py-1.25 px-1.25'>
            <input type="radio" value={value} checked={checked} onChange={onChange}  className='w-5 h-5 rounded-full appearance-none border-2 border-[#ccc] checked:bg-blue-600 ' />
            <span className='text-xl'>{heading}</span>
        </div>
    )
}