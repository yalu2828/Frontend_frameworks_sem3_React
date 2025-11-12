import React, { useContext } from 'react';
import Teacher from './Teacher';
import messageContext from '../context/MessageContext';

function Principal()
{
    let message=useContext(messageContext);
    return(
        <div>
            <h1>Principal Components</h1>
            {/* <Teacher message={message}/> */}
            <h2>{message}</h2>
        </div>
    )
}


export default Principal;