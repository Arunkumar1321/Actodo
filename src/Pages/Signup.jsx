import { Link } from "react-router-dom"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
const Signup = (props)=>{
    const navigate=useNavigate()
    const users =props.users
    const setusers=props.setusers
     const [euser,seteuser]=useState()
    const [epass,setepass]=useState()
    const [cpass,setcpass]=useState()
   const [rpass,setrpass]=useState(true)
    const handleUinput=(event)=>{
         seteuser(event.target.value)
    }
    const handlePinput=(event)=>{
        setepass(event.target.value)
    }
    const handleCpinput= (event) =>{
        setcpass(event.target.value)
    }
    const addUser = () =>{
        if(epass===cpass){
            setusers([...users,{username:euser,pass:epass}])
            navigate("/")
               
        }else{
            setrpass(false)
        }
    }
    return(
         <div className="bg-black px-24 py-10">
        <div className="bg-[#EFEFEF] p-10 border rounded-md">
            <h1 className="text-3xl font-medium">Hey Hii 😀</h1>
           {rpass?<p className="py-2">Please Sign Up Here 😇</p>:<p className="py-2 text-red-500">Password should be Same</p> }
            <div className="flex flex-col gap-2">
                <input onChange={handleUinput} type="text" placeholder="Username"
                className="w-52 border-black border rounded-md focus:outline-none bg-transparent p-2" >
                </input>
                <input value={epass} onChange={handlePinput} type="text" placeholder="Password"
                className="w-52 border-black border rounded-md focus:outline-none bg-transparent p-2" >
                </input>
                <input onChange={handleCpinput}  value={cpass} type="text" placeholder="Confirm Password"
                className="w-52 border-black border rounded-md focus:outline-none bg-transparent p-2" >
                </input>
                <button onClick={addUser} className="bg-[#FCA201] p-2 w-24 rounded-md text-white hover:bg-[#c58311] cursor-pointer transition-all duration-500">Sign Up</button>
                <p>Already Have an Account ? Then <Link to={"/"} className="text-red-500 underline">Log In</Link>😌</p>
            </div>

        </div>

       </div>
    )
}
export default Signup