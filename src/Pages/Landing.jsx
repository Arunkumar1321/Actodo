import { useLocation } from "react-router-dom"
import Header from "../components/Header"
import Todo from "../components/Todo"
import Cardlist from "../components/Cardlist"


const Landing=()=>{
    const data=useLocation()

    return( <div className="bg-black px-36 py-12">
      <div className="bg-[#EFEFEF] p-10 border rounded-md">
        <Header username={data.state.user}/>
       <Cardlist/>
       <Todo/>

       </div>

    </div>

    )
}
export default Landing