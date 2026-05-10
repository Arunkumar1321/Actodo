import Addtodoform from "./Todoform"
import Addtodolist from "./Todolist"
import { useState } from "react"
const Todo = () => {
    const [activityArr,setactivity] =useState([{id:1,activity:"Go for a Walk"},{id:2,activity:"Have Breakfast"}])
   
    return (
        <div>
            <div className="flex gap-3 flex-wrap">
                <Addtodoform activityArr={activityArr} setactivity={setactivity}/>
                <Addtodolist  activityArr={activityArr} setactivity={setactivity} />
            </div>
        </div>

    )
}
export default Todo