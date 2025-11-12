import React, { useContext } from "react";
import UserDataContext from "../context/UserContext";
import useUser from "../customHook/UserHook";

function Profile()
{
    function handleUserLogout()
    {
        setUser(null);
    }

    // let {user,setUser}=useContext(UserDataContext);

    let {user,setUser}=useUser();

    return(
            <div>
                {
                    user?(<div>
                         <h1>User Profile </h1>
                         <h2>Name:{user.name}</h2>
                         <h2>Email:{user.email}</h2>
                         <button onClick={handleUserLogout}>Log out</button>
                    </div>):(<p>Login first!</p>)
                }
            </div>    
    )
}

export default Profile;
