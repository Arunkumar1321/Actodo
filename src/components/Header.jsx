const Header = (props)=>{
    return(<>
         <h1 className="text-3xl font-semibold">Hello {props.username} !</h1>
        <p className="text-xl text-green-700">I help to manage your activities :)</p>
        </>
    )

}
export default Header