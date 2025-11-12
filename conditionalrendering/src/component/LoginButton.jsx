import React, { use, useState } from 'react';

function LoginButton()
{
   let pageStyle={
    backgroundColor:"#72817bff",
    color:"white",
    // height:"100vh",
    paddingTop:"50px"
   }

   let [isLogined,setIsLogined]=useState(false);

   let message;
   if(isLogined)
   {
    message="welcome to user page";
   }
   else{
    message="login first!";
   }


     return(
        <div style={pageStyle}>
            <h1>{message}</h1>
            <button onClick={()=>setIsLogined(!isLogined)}>{isLogined?"log out":"log in"}</button>
        </div>
     )
}

export default LoginButton;

export function HideMessage()
{
    let pageStyle={
    backgroundColor:"#72817bff",
    color:"white",
    // textAlign:"left",
    // height:"100vh",
    paddingTop:"50px",
    paddingBottom:"50px"
   }

   let [hidemessage,sethidemessage]=useState(false);

    return(
        <div style={pageStyle}>
            <h2>Switch</h2>
            {hidemessage && <p>Hello</p>}
            <button onClick={()=>sethidemessage(!hidemessage)}>{hidemessage?"Show Message":"Hide Message"}</button>
        </div>
    )

}



