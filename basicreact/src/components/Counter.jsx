import React, { useState } from 'react';

function Counter()
{
    // let count=0;

    let [count,setState]=useState(0);
    function handleClick()
    {
        setState(count+1);
        console.log("Count value: ",count);
    }
    function handleDecrease()
    {
        setState(count-1);
        console.log("Count value: ",count)
    }

    return(
        <div>
          <h1>Counter app</h1>
          <h3>Counter: {count}</h3>    
          <button onClick={handleClick}>Increase count</button>
          <button onClick={handleDecrease}>Descrease count</button>
        </div>
    )
}

export default Counter;