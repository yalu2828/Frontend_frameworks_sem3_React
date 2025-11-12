// // ***Promise***

// // resolve

// let p1=new Promise((resolve,reject)=>{
//    console.log("Promise sended the request wait for it");

//    setTimeout(function(){
//       let data="I am the data coming from backend";
//       let err="Not able to get the data";
//     //   resolve(data);
//       reject(err);
//    },2000);
// });


// p1.then(function(data)
// {
//     console.log(data)
// }).catch(function(err){
//     console.log(err);
// });


// // async await function

// async function getData()
// {
//     try{
//           let response= await fetch("https://api.tvmaze.com/search/shows?q=girls");
//           let data=await response.json();
//           return data;
//     }catch(err){
//         console.log(err);
//         throw err;
//     }
// }

// console.log(getData());

// // ***Spread operator***
// // using array
// let arr=[10,20,30,40];
// let nums=[50,60,70];

// // old way
// let ans=arr.concat(nums);
// console.log(ans);

// // Modern way
// let num=[...arr,50,60,70];
// console.log(num);

// // using objects
// let obj1={
//     name:"Yazhini",
//     age:18
// }

// let obj2={
//     ...obj1,
//     Gender:'F',
//     State:"Tamilnadu"
// }

// console.log(obj2);

// // ***Destructing***

// // Array
// let fruits=["Apple","Mango","Orange"];

// console.log(fruits[0]);

// let [f1,f2,f3,f4="Banana"]=fruits;
// console.log(f1);
// console.log(fruits);

// Object

let obj={
    name:"Yazhini",
    Age:18
}

let {name,Age}=obj;
console.log(name);

