// import React from "react";

// Logic for reducer function

// STEP1 Initial state

let initialState=
{
    count:0
}

// STEP2 Logic for counter reducer

const CounterReducer=(state=initialState,action)=>
{
      switch(action.type)
      {
        case "increment":
            return{count:state.count+1};
        case "decrement":
            return{count:state.count-1};
        case 'reset':
            return{count:0};
        default:
            return state;
      }
}

export default CounterReducer;

