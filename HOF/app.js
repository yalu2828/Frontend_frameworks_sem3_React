// ***case1***

function A(B)//higher ordr function
{
    console.log("I am inside A");
    B();
}

function B()//call back function
{
    console.log("I am inside B");
}

// A(B);
A(function B()
{
    console.log("I am inside B");
});

// ***Case2***

function A()
{
    console.log("I am inside A");
    function B()
    {
        return("I am inside B");
    }
    return B;
}

let ans =A();

console.log(ans);
console.log(ans());





