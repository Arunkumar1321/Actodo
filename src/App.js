import Landing from "./Pages/Landing";
import Signup from "./Pages/Signup";
import Login from "./Pages/Login";
import { BrowserRouter, Route, Routes } from "react-router-dom"
import { useState } from "react"
const App =()=>{
  const [users,setusers]=useState([{username:"Arun",pass:"123"}])
  return(<div>
  <BrowserRouter> {/**Browser router used to wrap up to link component with specific path*/}
  <Routes>  { /**Routes is the parent that need to wrap the child route*/}
  <Route path="/" element={<Login users={users} setusers={setusers}/>}></Route> { /**Route is the child element that conatins path linked to the element is nothing but a component*/}
  <Route path="/signup" element={<Signup users={users} setusers={setusers}/>}></Route>
  <Route path="/landing" element={<Landing />}></Route>
  </Routes>
  </BrowserRouter>

</div>)

}
export default App