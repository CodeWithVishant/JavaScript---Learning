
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
// console.log(typeof(visa)) 

let newVisa = String(visa)
// console.log(newVisa)
// console.log(typeof (newVisa))


// *************************** Operations *****************************

let value = 23
let negValue = -value
// console.log(negValue);
// console.log(2+2);
// console.log(2-2);
// console.log(2*2);
// console.log(2**4);
// console.log(4/2);
// console.log(29%5);

let str1 = "Vishant"
let str2 = " Goswami"
let str3 = str1 + str2;
// console.log("Concatination:", str3);

// Implicit Conversion of the elements
// the execution of the elements depends on the first element datatype that is passed if it is an integer type then it writes or do calculation of same datatype element if it is the next one but like as shown below the (1+4+"5") = 55; 1+4 = 5, then the string 5 adds at last the output is 55. 

// console.log(1 + "2"); //12
// console.log("1" + 2); //12
// console.log(1 +"2" + 2); //122 
// console.log(1 + 4 + "5"); //55

// console.log((3 + 2) * 4 % 5); //Not a good practise to write code this type. 


// Increment / Decrement (Prefix & Postfix)

// console.log(true); // true
// console.log(+"");

let num = 2;
let num1 = 3
// console.log(++num + ++num1); // 7 Prefix the increment done before the operation performed on the variables. 

const num2 = num++; // num = 3, num2 = 2 // Postfix 
// console.log(num2); 
// console.log(num); 

let x = 3;
// console.log(x); // 3 

const y = ++x; 
// console.log("X:",x); // 4
// console.log("Y:",y); // 4


let gameCounter = 100;
console.log("Before increment:",gameCounter)

++gameCounter; //101
// ++gameCounter; //101
// gameCounter++; //101
// gameCounter+ //Error & without semi colon gives output 100;

console.log("After Increment:",gameCounter);



