import React from 'react';

function BasicFunction()
{
    let a=10;
    let name="Yazhini";
    let arr=[20,30,40,50];
    let obj={
        name:"Yazhini",
        Age:18,
        Gender:'F'
    }
    return(
        <div>
            <h1>I am functional component</h1>
            <h2>My number is :{a}</h2>
            <h3>My name is :{name}</h3>
            <h3>list of array</h3>
            <ul>{arr.map((Item,index)=>(
                <li key={index}>{Item}</li>
            ))}</ul>
            <h3>My object element is :{obj.Age}</h3>
            <h4>Value of ojects</h4>
            <ul>
                {
                    Object.keys(obj).map(
                        (key)=>(
                            <li key={key}>
                                {obj[key]}
                            </li>
                        )
                    )
                }
            </ul>
        </div>
    )
}

export default BasicFunction;