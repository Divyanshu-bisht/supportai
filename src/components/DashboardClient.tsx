'use client'
import axios from "axios"
import {motion} from "motion/react"
import { useRouter } from "next/navigation"
import React, { useEffect, useState } from 'react'
import "./dashboardclient.css"


function DashboardClient({ownerId}:{ownerId:string}) {

  const navigate = useRouter()
  const[businessName,setBusinessName]= useState("")
  const[supportEmail,setSupportEmail]= useState("")
  const[knowledge,setknowledge]= useState("")
  const [loading, setLoading]= useState(false)
  const [saved, setSaved]= useState(false)

  const handlSettings=async()=>{
    setLoading(true)
    try {
      const result =await axios.post("/api/settings",{ownerId,businessName,supportEmail,knowledge})
      setLoading(false)
      setSaved(true)
      setTimeout(() => {
        setSaved(false)
      }, 3000);
    } catch (error) {
      setLoading(false)
      console.log(error)
    }
  }

  useEffect(()=>{
    if(ownerId){const handleGetDetails = async()=>{
    try {
      const result =await axios.post("api/settings/get",{ownerId})
      setBusinessName(result.data.businessName)
      setSupportEmail(result.data.supportEmail)
      setknowledge(result.data.knowledge)
    } catch (error) {
      console.log(error)
    }
    
    }
  handleGetDetails()}
  
  },[ownerId])

  return (
    <div className="dashboard">
      <motion.div
      className='Nav'
      initial={{y:-50}}
      animate={{y:0}}
      transition={{duration:0.6}}
      >
        <div className="dashnav">
            <div className="dashnav-logo" onClick={()=>navigate.push("/")}>Support<span>AI</span></div>
            <button className="dashnav-embed-btn" onClick={()=>navigate.push("/embed")}>Embed Chatbot</button>
        </div>
      </motion.div>

      <div className="dashmain">
        <motion.div className="dashcard">
          <div className="dashcard-header">
            <h1>Chatbot Settings</h1>
            <p>Manage your AI chatbot knowledge and business details</p>
          </div>

          <div className="dashsection-cont">
            <div className="dashsection">
            <h2>Business Details</h2>
            <div className="dashsection-fields">
              <input type="text" className="dashinput" placeholder="Business Name (e.g. Acme Store)" onChange={(e)=>setBusinessName(e.target.value)} value={businessName}/>
              <input type="text" className="dashinput" placeholder="Support Email (e.g. support@acme.com)" onChange={(e)=>setSupportEmail(e.target.value)} value={supportEmail}/>
            </div>
          </div>
          <div className="dashsection">
            <h2>Knowledge Base</h2>
            <p className="dashsection-subtext">Add FAQs, policies, delivery info, refunds, etc.</p>
            <div className="dashsection-fields">
              <textarea className="dashtextarea" placeholder={`Example:
▫ Refund policy: 7 days return available
▫ Delivery time: 3-5 working days
▫ Cash on Delivery available
▫ Support hours`}  onChange={(e)=>setknowledge(e.target.value)} value={knowledge}/>
            </div>
          </div>
          </div>

          <div className="dashbtns">
                <motion.button
                className="dashsave-btn"
                whileHover={{scale:1.03}}
                whileTap={{scale:0.97}}
                disabled={loading}
                onClick={handlSettings}
                >{loading?"Saving...":"Save Changes"} </motion.button>
                {saved && <motion.span
                className="dashsaved-msg"
                initial={{opacity:0,y:6}}
                animate={{opacity:1,y:0}}>
                  ✔ Settings Saved</motion.span>}

          </div>
        </motion.div>
      </div>

    </div>
  )
}

export default DashboardClient