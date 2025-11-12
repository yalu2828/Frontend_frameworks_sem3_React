let Base_Url="https://jsonplaceholder.typicode.com/posts";

// get request

export const getposts=async()=>{
    try{
        let response=await fetch(Base_Url,{
        method:"GET"
     });

    //  CONVERT THE META DATA INTO FULL DATA AND CONVERt json Data into a JS object

    let data=await response.json();
    return data;
    }
    catch(error)
    {
        console.log("Error from API,"+error);
        throw error;
    }
}

// Post request

export let sendPosts=async(formData)=>
{
   try{
    let response=await fetch(Base_Url,{
        method:"post",
        header:{
             "Content-Type":"application/json"
        },
        body:JSON.stringify(formData)
    })
    let data=await response.json();
    return data;
   }catch(error)
   {
    console.log("Failed to send the data",error);
    throw error;
   }

}


