const Card = (props) =>{
    return(
         <div style={{ backgroundColor:props.bgcolor }} className="px-10 py-5 border rounded-md text-center flex-grow" >
          <h1 className="text-2xl font-bold">{props.title}</h1>
          <p className="text-xl font-medium">{props.desc}</p>
        </div>
    )
}
export default Card