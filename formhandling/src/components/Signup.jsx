import React, { useState } from 'react';

function Signup()
{
     let [formData,setFormData]=useState(
        {
            name:"",
            email:"",
            password:"",
            cpassword:""
        }
     );
    //  handle errors
    let [errors,setErrors]=useState({});
    // to see the data in UI
    let [submitData,setSubmitData]=useState(null);
    // logic fro handling change
    function handleChange(e)
    {
        let{name,value}=e.target;
        setFormData((prevState)=>({
            ...prevState,
            [name]:value
        }))
    }

    function handleSumbit(e)
    {
        e.preventDefault();
        let{name,email,password,cpassword}=formData;
        let newError={};
        // Condition fro checking error
        if(!name) newError.name="Name is required";
        if(!email) newError.email="Email is required";
        else if(!email.includes("@")) newError.email="Email is incorrect";
        if(!password) newError.password="Password is required";
        if(!cpassword) newError.cpassword="Confirm password is required";
        else if(password!=cpassword) newError.cpassword="Password is incorrect";


        if(Object.keys(newError).length > 0)
        {
           setErrors(newError);
           return;
        }
        setErrors({});

        setSubmitData(formData);
        setFormData({
            name:"",
            email:"",
            password:"",
            cpassword:""
        })
        
    }

    return(
        <div>
            <form onSubmit={handleSumbit}>
                <label htmlFor="username">Username:</label>
                <input type="text"
                 name="name" 
                 id="username" 
                 placeholder="Enter user name" 
                 value={formData.name} 
                 onChange={handleChange}></input>
                <br /><br />
                {errors.name && <p style={{color:"red"}}>{errors.name}</p>}
                <label htmlFor="email">Email:</label>
                <input type="email" 
                name="email" 
                id="email" 
                placeholder="Enter user email" 
                value={formData.email} 
                onChange={handleChange}></input>
                <br /><br />
                 {errors.email && <p style={{color:"red"}}>{errors.email}</p>}
                <label htmlFor="password">Password:</label>
                <input 
                type="password" 
                name="password" 
                id="password" 
                placeholder="Enter user password"
                 value={formData.password} 
                 onChange={handleChange}></input>
                <br /><br />
                 {errors.password && <p style={{color:"red"}}>{errors.password}</p>}
                <label htmlFor="conpassword">Confirm password:</label>
                 <input 
                type="password" 
                name="cpassword" 
                id="conpassword"
                 placeholder="Confirm password" 
                 value={formData.cpassword} 
                 onChange={handleChange}></input>
                <br /><br /><br />
                 {errors.cpassword && <p style={{color:"red"}}>{errors.cpassword}</p>}
                <button type="submit">Sign-up</button>
            </form>
            {/* show form data */}
            {
                submitData && (
                    <div>
                        <h1>User Data</h1>
                        <h3>userName:{submitData.name}</h3>
                        <h4>email:{submitData.email}</h4>
                        <h5>password:{submitData.password}</h5>
                    </div>
                )
            }

        </div>
    )
}

export default Signup;
