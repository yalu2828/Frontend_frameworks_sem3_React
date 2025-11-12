import React, { useEffect, useState } from "react";
import { getposts } from "../services/postApi";

function ShowPosts()
{
    let [userPosts,setUserPosts]=useState([]);
    let [error,setError]=useState(null);
    let [loading,setLoading]=useState(true);

    useEffect(()=>{
        let fetchData=async()=>{
           try{
             let data= await getposts();
             setUserPosts(data);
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
    },[])
    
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
                {userPosts.map((userPost)=>(
                      <li key={userPost.id}>
                        <p>{userPost.title}</p>
                        <p>{userPost.body}</p>
                      </li>
                ))}
            </ul>
        </div>
    )
}

export default ShowPosts;
