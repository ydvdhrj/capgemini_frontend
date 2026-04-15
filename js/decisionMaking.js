/*
if
if else
if else if else
switch
*/

let age = 18;

if (age >= 18) {
    console.log("You are eligible for voting");
}
else {
    console.log("You are not eligible for voting");
}

//Ternary Operator

//it is the shortest form of decision making
// it accept minimum of 3 operands
// syntax : condition ? expression1 : expression2

let age1 = 20;
let age2 = 15;

let result = age1 >= age2 ? "age1 is greater" : "age2 is greater";

console.log(result)


let a;
console.log(a)

// call stack
// It is a mechanism for the JavaScript engine to keep track of its place in a script that calls multiple functions.
// It follows the LIFO (Last In, First Out) principle.

// reference
// A reference points to the memory location where an object is stored. Reference errors occur when trying to access 
// variables that haven't been declared or are in the Temporal Dead Zone.

// global execution context
// This is the default or base execution context. The code that is not inside any function is in the global 
// execution context. It performs two things: creates a global object (window in browser) and sets `this` to the global object.

// declaration phase
// Also known as the Memory Creation Phase. During this phase, JavaScript allocates memory for variables and functions.
// Variables declared with 'var' are initialized to 'undefined'. 'let' and 'const' are hoisted but not initialized.

// execution phase
// In this phase, the JavaScript engine executes the code line by line, assigns the actual values to variables, 
// and executes function calls.

// TDZ : temporal dead zone
// The time between the start of a block of code and the execution of the `let` or `const` declaration.
// Accessing the variable in this zone throws a ReferenceError.

// hoisting
// A JavaScript mechanism where variable and function declarations are moved to the top of their 
// containing scope during the compile phase, before the code is executed. 
// Note that only the declarations are hoisted, not their initializations/assignments.
