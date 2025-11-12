import React, { useState } from "react";

const withCounter=(WrappedComponent)=>
{
    return(props)=>{
        let [count,setCount]=useState(0);
       
        function handleIncrement(){
            setCount((prev)=>prev+1)
        }

        return <WrappedComponent count={count} handleIncrement={handleIncrement} {...props}/>
    }
}

export default withCounter;
