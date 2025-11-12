import React, { useState } from "react";
import withCounter from "../HOC/withCounter";

function ClickCounter({count,handleIncrement})
{

    // let [count,setCount]=useState(0);

    // function handleIncrement()
    // {
    //     setCount(count+1);
    // }

    return (
        <div>
            <h1>Click Counter App</h1>
            <h2>Count:{count}</h2>
            <button onClick={handleIncrement}>Increment</button>
        </div>
    )
}

export default withCounter(ClickCounter);