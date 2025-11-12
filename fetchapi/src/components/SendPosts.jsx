import React, { useState } from "react";
import { sendPost, sendPosts } from "../services/postApi";
   
function SendPost()
{
    let [formData,setFromData]=useState({
        title:"",
        body:""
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
           await sendPosts(formData);
           setMessage("Data send successfully")
        }catch(err)
        {
           setMessage("Failed to send data")
           throw err;
        }
        setFromData({
            title:"",
            body:""
        })
    }

    return(
        <div>
            <h1>Send Data</h1>
           <form onSubmit={handleSubmit}>
            <input
             type="text"
             name="title"
             value={formData.title}
             onChange={handleChange}
            />
            <br /><br />
            <textarea rows={5} cols={3}
             name="body"
             value={formData.body}
             onChange={handleChange}
            />
            <br /><br />
            <button type="submit">Send Data</button>
           </form>
           {message&&<p>{message}</p>}
        </div>
    )
}

export default SendPost;
