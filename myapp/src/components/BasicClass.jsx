import React, { Component } from 'react';

class BasicClass extends Component{     
    render()
    {
        let a=10;

        return (
            <div>
                <h1>Welcome to class components</h1>
                <h2>value of : {a}.</h2>
            </div>
        )
    }
}

export default BasicClass;



