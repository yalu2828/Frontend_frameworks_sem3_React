import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login()
{
   let [name,setName]=useState("");
   let [password,setPassword]=useState("");

   let navigate=useNavigate();

   function handlePassword(e)
   {
    setPassword(e.target.value)
   }

//    function handleName(e)
//    {
//     setName(e.target.value)
//    }
    
     function handleSubmit(e)
     {
        e.preventDefault();
        if(name==="" || password==="")
        {
            alert("Fill the required fields!!")
        }
        navigate('/home');
        setName("");
        setPassword("");
     }


    return(
        <div>
           <h1>Login</h1>
           <form onSubmit={handleSubmit}>
            <input 
            type="name"
            value={name}
            placeholder="Enter username"
            onChange={(e)=>setName(e.target.value)}/>
            <br /><br />
            <input 
            type="password"
            value={password}
            placeholder="Enter password"
            onChange={handlePassword}/>
            <br />
            <br />
            <button type="submit">Login</button>

           </form>
           

        </div>
    )
}

export default Login;
