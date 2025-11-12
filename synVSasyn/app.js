// // ***syn***

// // line-by-line
// console.log("1");
// console.log("2");
// console.log("3");

// // ***asyn***

// setTimeOut()
// console.log("start");
// setTimeout(function(){
//     console.log("run after 3 sec");
// },3000);
// setTimeout(function(){
//     console.log("run after 7 sec");
// },7000);
// setTimeout(function(){
//     console.log("run after 0 sec");
// },);
// console.log("end");

// setInterval()

let timer=0;
let killswitch=setInterval(()=>{
    timer++;
    console.log("Timer:",timer);
    if(timer===10)
    {
        clearInterval(killswitch);
    }
},1000)




