import React from "react";
import { NavLink, Outlet } from "react-router-dom";

function College()
{
    return(
        <div>
            <h1>Welcome to College</h1>
            <nav>
                <NavLink to='details' 
                style={({isActive})=>({
                    color:isActive?'blue':'black',
                    fontWeight:isActive?'normal':'bold',
                    textDecoration:isActive?'underline':'none'
                })}>
                     Details
                </NavLink>
                <li>
                <NavLink to='department' 
                style={({isActive})=>({
                    color:isActive?'blue':'black',
                    fontWeight:isActive?'normal':'bold',
                    textDecoration:isActive?'underline':'none'
                })}>
                     Department
                </NavLink>
                </li>
                <li>
                <NavLink to='student' 
                style={({isActive})=>({
                    color:isActive?'blue':'black',
                    fontWeight:isActive?'normal':'bold',
                    textDecoration:isActive?'underline':'none'
                })}>
                     Students
                </NavLink>
                </li>
            </nav>
            <Outlet/>

        </div>


    )
}
export default College;
