import React, { useState } from 'react';

function ControlledForm()
{
    let [name,setName]=useState("");

    function handlechange(e)
    {
         console.log(e.target.value);
         setName(e.target.value);
    }
    function handleSumbit(e)
    {
        e.preventDefault();
        alert("username:"+name);
    }
    
    return(
        <div>
            <h1>Controlled Form</h1>
            <h2>{name}</h2>
            <form onSubmit={handleSumbit}>
                <label htmlFor="name">Username:</label>
                <input type="text" id="name" placeholder="Enter user name" value={name} onChange={handlechange}/>
                <br/><br/>
                <button type="submit">Click</button>
            </form>
        </div>
    )
}

export default ControlledForm;