import axios from 'axios';
let Base_Url="http://localhost:3005/users";

// GET METHOD

export let getUserData=async()=>{
    try{
       let response=await axios.get(Base_Url);
       return response.data;

    }catch(err)
    {
        console.log("Request failed",err)
    }
}

// POST METHOD

export const sendUserData=async(formData)=>{
     try{
       let response=await axios.post(Base_Url,formData);
       return response.data;

    }catch(err)
    {
        console.log("Request failed",err)
    }

}

