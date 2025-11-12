// // Problem statement

// let userDetails={
//     name:"Yazhini",
//     age:18,
//     isFemale:true,
//     Occupation:"Student"
    
// }
// // userDetails.printDetails();
// // first class function
// let printDetails=function(state,region)
//     {
//         return (`My name is ${this.name},I am from ${state},${region}`);
//     }
// // printDetails.call(userDetails);
// // console.log(userDetails.printDetails());

// let userDetails2={
//     name:"Samvardhini",
//     age:19,
//     isFemale:true,
//     Occupation:"Student"
//     // printDetails:function()
//     // {
//     //     return (`My name is ${this.name}`);
//     // }
// }
// // printDetails.call(userDetails2);
// // userDetails2.printDetails();
// // console.log(userDetails2.printDetails());


// // When we use the call()
// // ***Call()***
// console.log(printDetails.call(userDetails,"Tamilnadu","India"));
// console.log(printDetails.call(userDetails2));

// // ***apply()***
// console.log(printDetails.apply(userDetails,["Tamilnadu","India"]));
// console.log(printDetails.apply(userDetails2));

// // ***bind()***
// let boundfunc=printDetails.bind(userDetails,"Tamilnadu","India");
// console.log(boundfunc());


// ***object.create()***

let vehicle=
{
    start:function()
    {
        console.log("Start the car");
    },
    stop:function(){
        console.log("Stop the car");
    }
}

let car=Object.create(vehicle);
car.start();
car.stop();

