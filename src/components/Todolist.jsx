import { useState } from "react"
import Todoitem from "./Todoitem"

const Addtodolist=(props)=>{
    const activityArr=props.activityArr
    const setactivity=props.setactivity
 return(
         <div className="bg-[#BDB4E4] border rounded-md px-3 py-2 my-1 flex-grow "> 
                    <h1 className="text-2xl font-medium">Your Activity</h1>
                    
                    {
                        activityArr.length===0?<p>You Haven't Added Anything Yet !!! </p>:<div>
                        {
                        activityArr.map(function(item,index){
                            return(
                               <Todoitem id={item.id} activity={item.activity} index={index} activityArr={activityArr} setactivity={setactivity}/>
                            )
                        })
                    }
                    </div>
                    }
                   
                  </div>
    )
}
export default Addtodolist