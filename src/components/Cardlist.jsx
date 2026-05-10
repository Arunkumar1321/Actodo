import Card from "./Card"


const Cardlist =()=>{
    return(
           <div className="flex justify-between gap-7 flex-wrap my-5">
         <Card bgcolor={"#8272DA"} title={"34"} desc={"Chennai"}/>
         <Card bgcolor={"#FD6663"} title={"May 8"} desc={"08:35:26"} />
         <Card bgcolor={"#FCA201"} title={"Built Using"} desc={"React"}/>
        </div>

    )
}
export default Cardlist