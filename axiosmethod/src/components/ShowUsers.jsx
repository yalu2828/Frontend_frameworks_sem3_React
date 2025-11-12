import React, { useEffect, useState } from "react";
import { getUserData } from "../services/API";

function ShowUsers()
{
    let [usersData,setUsersData]=useState([]);
    let [error,setError]=useState(null);
    let [loading,setLoading]=useState(true);

    useEffect(()=>{
        let fetchData=async()=>{
           try{
             let data= await getUserData();
             setUsersData(data);
           }
           catch(err)
           {
            setError("Failed to get the data",err)
           }
           finally{
            setLoading(false);
           }
        }
        fetchData();
    })
    
    // If error
    if(error)
    {
        return(
            <p>{error}</p>
        )
    }
    // If loading
    if(loading)
    {
        return(
            <p>Loading....</p>
        )
    }
    
    return(
        <div>
            <h1>Posts Data</h1>
            <ul>
                {usersData.map((userData)=>(
                      <li key={userData.id}>
                        <p>{userData.name}</p>
                        <p>{userData.email}</p>
                      </li>
                ))}
            </ul>
        </div>
    )
}

export default ShowUsers;


