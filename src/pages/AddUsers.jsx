import axios from "axios";
import { useState } from "react"
import { BrowserRouter, Link, Routes, useNavigate } from "react-router-dom";

const AddUsers=()=>{
    let [values,setvalues]=useState({name:"",username:"",email:""});
    let change=(e)=>{
        setvalues({...values,[e.target.name]:e.target.value})
    }
    let navigate=useNavigate();
    console.log(values);
    function sendUser(s){
        s.preventDefault();
        axios.post("http://localhost:3003/users",values)
        .then(()=>navigate("/"))
    }
    return(
        <div>
            <form action="">
                <input type="text" placeholder="enter your name"  name="name" onChange={change}/>
                <input type="text " placeholder="enter user name"  name="username" onChange={change}/>
                <input type="text" placeholder="enter your emailid" name="email" onChange={change}></input>
                <button onClick={sendUser}>Submit</button>
            </form>
        </div>
    )
}
export default AddUsers;

