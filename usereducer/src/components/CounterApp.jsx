import React, { useReducer } from 'react';
import '../style/counter.css';

// STep2:Initilase the state value
const initialState={
    count:0
}

// STEP3: create reducer function
function reducer(state,action){
    switch(action.type){
        case 'increment':
        return {count:state.count+1};

        case 'decrement':
        return {count:state.count-1};

        case 'reset':
        return {count:0}; 
        
        default:
        return state;
    }
}

function CounterApp() {
// STEP1: Define useReducer
    let [state,dispatch]=useReducer(reducer,initialState);

    return (
        <div>
            <h1 className="heading">Counter App:</h1>
            <div className="container">
                <h2>Count:{state.count}</h2>
            </div>
            <div>
                <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
                <button onClick={()=>dispatch({type:'decrement'})}>Decrement</button>
                <button onClick={()=>dispatch({type:'reset'})}>Reset</button>
            </div>
        </div>
    )
}

export default CounterApp;