import React, { createContext, useEffect, useState } from 'react'
export let profileContext=createContext()
export default function Profileprovider({children}) {

let [search,setsearch]=useState('')  
let [profile,setprofile]=useState(
  localStorage.getItem("PROFILE")
  ? JSON.parse(localStorage.getItem("PROFILE"))
  :{
    name:"Aayan",
    role:"FullStack Developer",
    image:'',
    email:'',
    bio:''

  }
)

let [preferences,setpreferences]=useState(
  localStorage.getItem("PREFERENCES")
? JSON.parse(localStorage.getItem("PREFERENCES"))
:
{
notification:{
  jobUpdates:false,
  interviewReminders:false,
  newJobSuggestions:false
},
appearance:"Light",
language:"English"

}
)

let [notification,setnotification]=useState(
  localStorage.getItem("NOTIFICATION")
  ? JSON.parse(localStorage.getItem("NOTIFICATION"))
  :[]

)



let addNotification=(message,type)=>{
let newNotification={
  id:Date.now(),
  message:message,
  type:type,
  read:false,
  date:new Date().toISOString()
}
setnotification((prev)=>[...prev,newNotification])

}




let obj={
  profile,
  setprofile,
  preferences,
  setpreferences,
  notification,
  setnotification,
  addNotification,
  search,
  setsearch
 
}

useEffect(()=>{
localStorage.setItem("PROFILE",JSON.stringify(profile))
},[profile])

useEffect(()=>{
  localStorage.setItem("PREFERENCES",JSON.stringify(preferences))
},[preferences])

useEffect(()=>{
  console.log("currente them",preferences.appearance);
  
  document.documentElement.classList.toggle(
    "dark",
    preferences.appearance==="Dark"
  )
},[preferences.appearance])

useEffect(()=>{
  localStorage.setItem("NOTIFICATION",JSON.stringify(notification))

},[notification])

  return (
    <profileContext.Provider value={obj}>
      {children}
    </profileContext.Provider>
    
   )
}
