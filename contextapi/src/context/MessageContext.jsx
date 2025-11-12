import React, { createContext } from "react";

// STEP 1 : Create a context
const messageContext=createContext();

// STEP 2 Create context provider to provide data to childern component
export const MessageProvider=(({children})=>
{
    let message="Welcome to react class.";
    return(
        <messageContext.Provider value={message}>
         {children}
        </messageContext.Provider>
    )
})

// export {MessageProvider};
export default messageContext;


