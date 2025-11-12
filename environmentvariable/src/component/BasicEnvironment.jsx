import React from  'react';

function BasicEnvironment()
{
    let myName=process.env.REACT_APP_MYNAME;
    let myAge=process.env.REACT_APP_MYAGE;

    return(
        <div>
            <h1>Environment Variable File</h1>
            <h3>{myName}</h3>
            <h3>{myAge}</h3>
        </div>
    )
}

export default BasicEnvironment;