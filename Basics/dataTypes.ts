// Data type - which defines what kind of data a variable is storing

//let num=10 // "String", false, null (integer)

// Types of data types

/*

1. Primitive data type
a) number
b) string
c) boolean
d) null
e) undefined
f) any


Non Primitive data types

a) Array
b) Object
c) Function

*/

//=============================================================================

// 1. Number data type

let num=30 //type inference
let num1 : number= 34.23 //type annotation
console.log(num,num1);

//=============================================================================

// 2. String - Text value or a combination of characters
/*
1. Single quote - String literal
2. Double quote - String literal
3. backtick (``) OR Multiline string- String Template (When we try to use a string variable inside another string value)
*/
let doubleQuote: string= "Typescript"
let singleQuote: string= 'Typescript'
console.log(doubleQuote);
console.log(singleQuote);

let firstname="JS"
let backtick=`Hello ${firstname}`
console.log(backtick);

//=============================================================================

// 3. boolean - true or false

let isAdmin: boolean=true
let isAdmin1: boolean=false
console.log(isAdmin,isAdmin1);

//=============================================================================

// 4. null

let name3: null=null  //no value
console.log(name3);

//=============================================================================

// 5. undefined

let name4:undefined=undefined   //no value
let name5   //declare a variable but no assigned the value then will print undefined
console.log(name4);
console.log("The value for name5 is:",name5);

//=============================================================================

// 6. any OR union (Combination of Multiple data types)

//store any type of value into the variable using any data type

let zz :any=30
zz ="JS"
zz =true
console.log(zz);

//=============================================================================