import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Decrement, Increment, Reset } from "../features/Counter/CounterSlice";

// import { decrement, increment, reset } from "../oldRedux/Action";


function CounterApp()
{
    // Get count value from redux
    let count=useSelector((state)=>state.counter.count)

    // Actioln preform by reducer
    let dispatch=useDispatch();


    return(
        <div>
            <h1>Counter App</h1>
            <h2>Count:{count}</h2>
            {/* <button onClick={()=>dispatch(increment())}>Increment</button>
            <button onClick={()=>dispatch(decrement())}>Decrement</button>
            <button onClick={()=>dispatch(reset())}>Reset</button> */}
            <button onClick={()=>dispatch(Increment())}>Increment</button>
            <button onClick={()=>dispatch(Decrement())}>Decrement</button>
            <button onClick={()=>dispatch(Reset())}>Reset</button>
        </div>
    )
}

export default CounterApp;
