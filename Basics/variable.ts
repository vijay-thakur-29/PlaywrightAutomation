// variable - storage - which store either single or multiple values

/*

1. var -- In modern JS/TS we don't use this
2. let -- Whenever we know that value of the variables can be changed
3. const -- which is used to declare constant variable

*/

//=============================================================================

// 1. var
//1. Scope - Global or functional
// Global - Whenever we declare a variable outside of the function
// functional - Whwnever we declare a variable inside a function
// Variable declared using var can be redeclared and reinitialized


var name1= "TS"
var name1="JS"
var name1="name"

console.log(name1)

var flag=true; //Global
var k=10
   if(k>5)
   {
    var flag=false //functional
    console.log(flag)
}
console.log(flag) // true

//Output is::
//name
//false
//false 

//=============================================================================

// 2. let
// Scope - block
// variable declared using the let cannot be redeclared but can be reinitialized

let flag1=true //Global
let k1=10
if(k1>5)
{
    let flag1=false //local
    console.log(flag1)
}
console.log(flag1)

//=============================================================================

// 3. const
// scope - block
// variable declred using the const cannot be redeclared and cannot be reinitialized

const flag2=true //Global
const k2=10
if(k2>5)
{
    let flag2=false //local
    console.log(flag2)
}
console.log(flag2)

//=============================================================================