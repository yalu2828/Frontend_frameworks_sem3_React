import React, { useState } from "react";
import { sendUserData } from "../services/API";

function AddUser(){
   let [formData,setFromData]=useState({
        name:"",
        email:""
    })
    let [message,setMessage]=useState(null);

    // Logic for handle change
    function handleChange(e)
    {
        let {name,value}=e.target;
        setFromData({
            ...formData,
            [name]:value
        })
    }

    // Login for handle submit
    const handleSubmit = async(e)=>
    {
        e.preventDefault();
        try{
           await sendUserData(formData);
           setMessage("Data send successfully")
        }catch(err)
        {
           setMessage("Failed to send data")
           throw err;
        }
        setFromData({
            name:"",
            email:""
        })
    }

    return(
        <div>
            <h1>Send Data</h1>
           <form onSubmit={handleSubmit}>
            <input
             type="text"
             name="name"
             value={formData.name}
             onChange={handleChange}
            />
            <br /><br />
            <input
             type="email"
             name="email"
             value={formData.email}
             onChange={handleChange}
            />
            <br /><br />
            <button type="submit">Send Data</button>
           </form>
           {message&&<p>{message}</p>}
        </div>
    )
}

export default AddUser;


