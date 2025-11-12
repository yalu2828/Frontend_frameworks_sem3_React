import React, { useContext } from "react";
import UserDataContext from "../context/UserContext";
import useUser from "../customHook/UserHook";

function Login()
{
     let {setUser}=useUser();
    // let {setUser}=useContext(UserDataContext);

    function handleUserData()
    {
        setUser(
            {
                name:"Yazhini",
                email:"yalu28@example.com"
            }
        )
    }

    return(
          <div>
            <h1>Login component</h1>
            <button onClick={handleUserData}>Login User</button>
          </div>
    )
}

export default Login;
