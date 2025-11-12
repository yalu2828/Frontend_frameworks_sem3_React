import React from 'react';

function Greeting({name="Sam",user,narr=[],variable})
{
    return(
        <div>
              <h1>My name is:{name}</h1>
              <h1>{user.Age}</h1>
              <h2>{user.Location}</h2>
              <ul>{narr.map(
                (Item,index)=>(
                    <li key={index}>{Item}</li>
                )
              )}</ul>
              <ol>{variable}</ol>
        </div>
    )
}

export default Greeting;