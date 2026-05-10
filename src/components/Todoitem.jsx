const Todoitem=(props)=>{
    const activityArr=props.activityArr // to get the array completely from todoitem jsx pass the array using props methods
    const setactivity=props.setactivity
    const handleDelete=(arrayid)=>{

        const temparr = activityArr.filter(function(remove){
            if(remove.id===arrayid){
                return false
            }else{
                return true
            }
        })
        setactivity(temparr)
        
    }
     return(
        <div className="flex justify-between">
         <p>{props.index+1}.{props.activity}</p>
         <button className="text-red-600" onClick={()=>{handleDelete(props.id)}}>Delete</button>
         </div>
    )
}
export default Todoitem