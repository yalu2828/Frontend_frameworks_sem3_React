import React, { createContext, useState } from "react";

// STEP1 : Create the context
const UserDataContext=createContext();

// STEP2 : Create the provider component
export const UserProvider=({children})=>{
    let [user,setUser]=useState(null);
    return(
        <UserDataContext.Provider value={{user,setUser}}>
            {children}
        </UserDataContext.Provider>

    )
}

export default UserDataContext;