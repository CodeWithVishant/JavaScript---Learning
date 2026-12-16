
// Explicitly conversion of DataTypes:- 

/*
Declaring a variable in different formats like string, boolean, null etc.

let age = "34"
let age = "34asjdn" => NaN value (Not a Number)
let age = undefined => NaN 
let age = "null"  => NaN
let age = true  => true = 1; false = 0;
let age = ""   0 value 
*/
let age = "jdiakkled" // NaN
// console.log(typeof age);

// Syntax for the Explicitly Conversion of Datatypes to Number
let NewAge = Number(age) 
/*console.log(typeof NewAge); 
console.log(NewAge)*/


// Boolean Conversion:-

// let isname = "Vishu"  => true
// let isname = 34 => true 
// let isname = null => false
// let isname = undefined => false
// let isname = "" => false
let isname = "34893nsdkjad" // => true

// console.log(isname);
// console.log(typeof (isname))


let NewIsName = Boolean(isname);
// console.log(typeof NewIsName)
// console.log(NewIsName)

// String Conversion:- 

// let visa = 34 => 34
// let visa = true => true; false = false
// let visa = undefined => undefined
// let visa = null =>  type = Object, value = null
 let visa = "" // => Blank space in the value section
console.log(typeof(visa)) 

let newVisa = String(visa)
console.log(newVisa)
console.log(typeof (newVisa))

