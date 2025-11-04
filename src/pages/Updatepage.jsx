import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"
import axios from "axios"

let UpdatePage=()=>{

    // let params=useParams();
    // let paramsId=params.id;
    // console.log(paramsId);
    let {id}=useParams();
    console.log(id);
    let [values,setValues]=useState({username:"",name:"",email:""})
    let change=(e)=>{
        setValues({...values,[e.target.name]:e.target.value})
    }
    console.log(values);
    useEffect(()=>{
        axios.get("http://localhost:3003/users/${id}").then(res=>setValues(res.data))
    },[])
    let navigate=useNavigate();

    function updateUser(e){
        e.preventDefault();
        axios.put("http://localhost:3003/users/${id},values").then(()=>navigate("/"))
    }
    return (
        <>
        <div className="add-users-container">
            <h1>Welocome to Update Page</h1>
            <form>
                <input type="text" name="name" onChange={change}  placeholder="enter your name" />
                <input type="text" name="username" onChange={change}  placeholder="enter full name" />
                <input type="email" name="email" onChange={change}  placeholder="enter emailid" />
                <button onClick={updateUser}>Submit</button>
            </form>
        </div>
        </>
    )
}
export default UpdatePage