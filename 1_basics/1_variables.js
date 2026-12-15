// Declaration of Variables in JavaScript using let, const and var :-

// Preferable declaraitions are:- const and let 

const accountId = 122334 //Not allowed to change the value once declared gives error. 

let accountEmail = "Vishant@gmail.com" //Allows changes 

// Not to prefer Var because of Block Scope and Functional Scope Problem
var accountPassword = "23892"
accountState = "Jaipur"

let accountCountry //Gives the output undefined as the value is not defined yet. 

// accountId = 2392980  //Not allowed to change the value of const because it's a constant value. 

console.log(accountId)
console.log("First Email before changing:",accountEmail)

//Try to change the values of let declaration 
accountEmail = "Shivani123@gmail.com"
console.log("New Email after changing:",accountEmail)

const accountName = "Vishant"

// Print the output in a Tabular Form using the console.table and with square brackets.
console.table([ accountId, accountEmail, accountPassword, accountState, accountCountry, accountName])
