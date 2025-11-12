import React, { Component } from 'react';

class BasicClass extends Component
{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        return(
            <div>
                <h1>This is a class component</h1>
                <h2>My name is :{this.props.name}</h2>
                <h2>My age is :{this.props.age}</h2>
            </div>
        )
    }

}


export default BasicClass;

export class HelperComponent extends Component{
 
    // constructor(props)
    // {
    //     super(props)
    // }

    constructor(props)
    {
        super(props);
    }

    render()
    {
        return(
            <div>
                <h1>This is the hepler component</h1>
                <h2>My Gender is :{this.props.Gender}</h2>
            </div>
        )
    }
}