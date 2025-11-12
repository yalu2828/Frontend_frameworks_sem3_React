import React, { useState } from "react";
import withCounter from "../HOC/withCounter";

function HoverClick({count,handleIncrement})
{

    // let [count,setCount]=useState(0);

    // function handleIncrement()
    // {
    //     setCount(count+1);
    // }

    return (
        <div>
            <h1>Hover Counter App</h1>
            <h2>Count:{count}</h2>
            <button onMouseOver={handleIncrement}>Increment</button>
        </div>
    )
}

export default withCounter(HoverClick);

