import { useState } from "react"


const Addtodoform=(props)=>{
    const activityArr=props.activityArr
    const setactivity=props.setactivity
    const [newactivity,setnewactivity]=useState([])
    const handleChange=(event)=>{
        setnewactivity(event.target.value) 
    }
    const handleAdd =()=>{
        setactivity([...activityArr,{id:activityArr.length+1,activity:newactivity}]) //spread operator
        setnewactivity("")
    }
    return(
         <div className="flex flex-col gap-3">
                        <h1 className="text-2xl font-medium">Manage Activities</h1>
                        <div>
                        <input value={newactivity} onChange={handleChange} type="text" className="p-1 border border-black bg-transparent rounded focus:outline-none" placeholder="Next Activity?"></input>
                        <button onClick={handleAdd} className="bg-black rounded p-1 border border-black text-white">Add</button> 
                        </div>
                   </div>

    )
}
export default Addtodoform