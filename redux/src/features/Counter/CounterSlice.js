import { createSlice } from "@reduxjs/toolkit";
import { decrement, increment, reset } from "../../oldRedux/Action";

let initialState={
    count:0
}


const counterSlice=createSlice(
    {
        name:"counter",
        initialState,
        reducers:{
             Increment:(state)=>{
                state.count+=1;
             },
             Decrement:(state)=>{
                state.count-=1;
             },
             Reset:(state)=>{
                state.count=0;
             }
        }
    }
)


export const {Increment,Decrement,Reset}=counterSlice.actions;
export default counterSlice.reducer;
