//console.log("Hello");

// //***data types***

// let name="Yazhini";
// let lastName="Sankar";
// console.log(name);
// console.log("name");

// //***concat***
// console.log(name+" "+lastName);
// console.log(`my name is ${name} and my last name is ${lastName}`);

// //***tirm***
// let name1="    Yazhini    ";
// console.log(name1.length);
// let ans=name1.trim();
// console.log(ans.length);

// //***Number***
// let a=10;
// let b=10.45;
// let c=-4;
// console.log(a);
// console.log(b);
// console.log(c);
// console.log(a+b);
// console.log(Math.min(4,5,6,37,3,7));
// console.log(Math.ceil(b));
// console.log(Math.floor(b));
// let randomNumber=Math.random()*10;
//console.log(Math.floor(randomNumber));
// let randomNumber=Math.floor(Math.random()*10);
// console.log(randomNumber);

// //***Random() in conditional statement***
// let lucky=7;
// if(lucky===randomNumber)
// {
//     console.log("Thala for a reason");
// }
// else
// {
//     console.log("Try your luck next time");
// }
// console.log(lucky);

// //***function***
// function sum()
// {
//     let a=10;
//     let b=20;
//     console.log(a+b);
// }
// sum();
// function add(num1,num2)
// {
//     console.log(num1+num2);
// }
// add(3,7);
// function sum1()
// {
//     let a=10;
//     let b=20;
//     // console.log(a+b);
//     return(a+b);
// }
// let ans=sum1();
// console.log(ans);

// //***function way2***
// let sum=()=>{
//     let a=10;
//     let b=20;
//     return (a+b);
// }
// console.log(sum());


// //***Array***
// let a=[10,20,30];
// console.log(a);
// console.log(a[1]);

// let a=[10,20,30,["hello",false,null],"Yazhini",undefined,true];
// console.log(a);
// console.log(a[3]);
// //***Nested array***
// console.log(a[3][1]);

// //***Object***
// let obj={
//     name:"Yazhini",
//     address:"TamilNadu",
//     age:18,
//     genderFemale:true
// }
// console.log(obj);
// console.log(obj.address);

// //***fuction inside the object***
// let obj={
//     name:"Yazhini",
//     address:"TamilNadu",
//     age:18,
//     genderFemale:true,
//     fn:function details()
//     {
//         return (`My name is ${this.name}`)
//     }
// }
// console.log(obj.fn());

// //***In object there is no need for function name ***
// let obj={
//     name:"Yazhini",
//     address:"TamilNadu",
//     age:18,
//     genderFemale:true,
//     fn:function ()
//     {
//         return (`My name is ${this.name}`)
//     }
// }
// console.log(obj.fn());

// //***Nested object***
// let obj={
//     name:"Yazhini",
//     address:"TamilNadu",
//     age:18,
//     genderFemale:true,
//     fn:function details()
//     {
//         return (`My name is ${this.name}`)
//     },
//     newObj:{
//         Studying:"Frontend framework",
//         college:"SKCET"
//     }
// }
// console.log(obj.newObj.college);


// //***Declaratives***
// //&&let&&
// let a=10;
// a="Yazhini";
// console.log(a);

// //&&var&&
// var a=10;
// a=true;
// var a="Yazhini";
// console.log(a);

// //&&const&&
// const a=20;
// console.log(a);

// //***Hoisting***
//&&var&&
// console.log(a);
// var a=10;
// console.log(a);
//&&let&&
// console.log(a);
// let a=10;
// console.log(a);
//&&const&&
// console.log(a);
// const a=10;
// console.log(a);


// //***To show how the code works in js***
// var a=100;
// function b()
// {
//     console.log("inside b");
// }
// console.log(a);
// b();

// //***Constructor function***
// function Person()
// {
//     this.name="Yazhini";
//     this.age=18;
// }
// const User=new Person();
// console.log(User);

// function Person(USername,age)
// {
//     this.name=USername;
//     this.age=age;
// }
// const User=new Person("Yazhini",18);
// console.log(User);

// //***Class ***
// class Person{
//     constructor(Username,age)
//     {
//         this.name=Username;
//         this.age=age;
//     }
// }
// const User=new Person("Yazhini",18);
// console.log(User);



