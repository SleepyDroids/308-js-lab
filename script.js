// Javascript [Module 308]

console.log("Hello world!")

// Numbers (integers, floats)
100
10
1

1.5
2.0
3.1

// Strings 
"Hello world"
'Hello world'
// `Hello world` // template literal

// Booleans (ex: light mode on/off)
true
false

// Null
null

// Undefined
undefined

// Objects (used to store collections of data)
// {}

// Variable Declarations (var, let, const) 

// declare a variable
let greeting = "Hello world!";

console.log(greeting)

// re-assign a variable
greeting = "good bye!"
// cannot re-declare because it was already declared with 'let' (line 33)

console.log(typeof greeting)

// Let's think about Temperature in this case.
// //Global Scope
// let temperature = 85
// //It's a hot day outside
// {
// //Local Scope
// //We have the AC on inside!
// let temperature = 72
// }

// Literals 
// any value that is not a variable is a literal
// anything that is not a const, can be re-assigned

// typeof Keyword
// can be used to check the data tupe of a variable

// Arithmetic Operators 
// +, -, * (multiply), / (division), % aka modulus operator (returns remainder of two operators)
console.log(2 + 2);
// let sum = 2 + 3;
// console.log(sum);
// let newNumber = 9;
// remember newNumber = 9 because I assigned the variable to be 9
// newNumber = newNumber + 1;
// alternatively use: += 1 (also works with other arithmetic operators)

let newNum = 9;
newNum += 1;

// can also be done with ++
let newNumb = 9;
newNumb++; // increments by 1
// console.log(newNumb);

// From Quinn: ++ and -- are pretty useful, but are a single use tool, like a potato peeler. 
// It's really good at peeling things, but that's... basically all it can do.

//Pre-Increment 
let newNu = 9;
++newNu;
// console.log(newNu)

// COMPARISON OPERATORS 
// used to dertmine the relationship between certain values
// > - greater than
console.log(3 > 5); // logs out as false
console.log(2 + 2) // logs out as 4

// >=
console.log(90 >= 90)

// assignment operator (single equals)
let example = 123;

// equality operator (double equals)
5 == 5

// loose inequality 
1 != 2

// ex: 0 is false, 1 is true
0 == false // evaluates to true

// strict inequality
1 !== 2

// LOGICAL OPERATORS
// && (and operator) checks to see if both statements are true and then evaluates accordingly [from lest to right]
let thisLogic = 3 > 2 && 6 == 6; // both are true so it is true
let thisLogic2 = 3 > 2 && 6 == 7 // evalutes to be false since the second operation is false
console.log(thisLogic);

// || (or operator)
// just requires one statemnet to be true
console.log(1 > 2 || 2 == 2) // logs out as true since 2 does equal 2

// STRING CONCATENATION
console.log("Hello" + " World")

// escape sequences (for strings)
"My friend said \"Hello World\""
// \" for example allows me to put double quotes inside of my string

// TEMPLATE LITERALS
// are a special type of string delemited with backticks (`). 
// these allow for mult-line strings, string interpolation with embedded expressions.   
// the most used feature of template literals is string interpolation! 
// ${expression} - ANY js expression can be included with this placeholder 

let firstName = "Bob";
let lastName = "The Builder";
let age = 50

let message = `My name is ${firstName} ${lastName}. I am ${age} years old.`
let message2 = "My name is " + firstName + " " + lastName + ". I'm " + age + " years old."
console.log(message)
console.log(message2)
console.log(message, message2)