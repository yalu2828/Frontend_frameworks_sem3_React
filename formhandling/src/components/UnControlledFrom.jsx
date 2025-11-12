import React, { useRef } from 'react';

function UnControlledForm()
{
    let userRef= useRef(null);
    
    function handleSumbit(e)
    {
        e.preventDefault();
        alert("username:"+userRef.current.value);
    }
    
    return(
        <div>
            <h1>Controlled Form</h1>
            {/* <h2>{userRef.current.value}</h2> */}
            <form onSubmit={handleSumbit}>
                <label htmlFor="name">Username:</label>
                <input type="text" id="name" placeholder="Enter user name" ref={userRef} />
                <br/><br/>
                <button type="submit">Click</button>
            </form>
        </div>
    )
}

export default UnControlledForm;