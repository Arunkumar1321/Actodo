import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
const Login = (props)=>{
    const navigate=useNavigate()
    const users=props.users
    const [euser,seteuser]=useState()
    const [epass,setepass]=useState()
    const [ruser,setruser]=useState(true)
    const handleUser=()=>{
        console.log(users)
         var userfound=false
        users.forEach(function(item){
            
            if(item.username===euser&&item.pass===epass){
                console.log("log in Sucessful") 
                userfound=true
                navigate("/landing",{state:{user:euser}})
            }
            
        })
        if(userfound===false){
            console.log("log In failed")
            setruser(false)
        }
       
    }
    const handleUinput=(event)=>{
         seteuser(event.target.value)
    }
    const handlePinput=(event)=>{
        setepass(event.target.value)
    }
    return(
       <div className="bg-black px-24 py-10">
              <div className="bg-[#EFEFEF] p-10 border rounded-md">
                  <h1 className="text-3xl font-medium">Hey Hii 😀</h1>
                  { ruser?<p className="py-2">I help you to manage your activities once you Log In 😼</p>:<p className="text-red-500 py-2">Please Sign Up before u Log In</p>}
                  <div className="flex flex-col gap-2">
                      <input onChange={handleUinput} type="text" placeholder="Username"
                      className="w-52 border-black border rounded-md focus:outline-none bg-transparent p-2" >
                      </input>
                      <input onChange={handlePinput} type="text" placeholder="Password"
                      className="w-52 border-black border rounded-md focus:outline-none bg-transparent p-2" >
                      </input>
                      <button onClick={handleUser} className="bg-[#8272DA] p-2 w-24 rounded-md text-white hover:bg-[#655c96] cursor-pointer transition-all duration-200">Log In</button>
                      <p>Don't Have an Account ? Then <Link to={"/signup"} className="text-green-500 underline">Sign Up</Link>🥰</p>
                  </div>
      
              </div>
      
             </div>
    )
}
export default Login