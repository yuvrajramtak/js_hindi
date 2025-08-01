"use strict"; // Treat all JS code as per the latest version of JavaScript

// alert(3 + 3); 

console.log(3 + 3); // Avoid writing too much on one line; code readability is important
console.log("Vijay");

// Variable Declarations:
let name = "Meghraj"; // String data type
let age = 25; // Number data type
let isLoggedIn = true; // Boolean data type
let state; // This is undefined (no value assigned)

const city = "Nanded"; // String (const cannot be reassigned)
let salary = 75000.25; // Number with decimal
let isAdmin = false; // Boolean false
let emptyValue = null; // Null (represents intentional absence of value)
const uniqueSymbol = Symbol("id"); // Symbol (for unique identifiers)
const bigValue = 123456789123456789123456789n; // BigInt (for large numbers)

console.log("Name:", name);
console.log("City:", city);
console.log("Salary:", salary);
console.log("Is Admin:", isAdmin);
console.log("Empty Value:", emptyValue);
console.log("Unique Symbol:", uniqueSymbol);
console.log("Big Value:", bigValue);

// ==========================
// Primitive Data Types in JS
// ==========================

// Number    ==> 2^53 - 1 (Maximum safe integer)
// bigInt    ==> Used for very large integers
// string    ==> Example: "Hello"  
// Boolean   ==> true/false
// null      ==> Special type representing an empty value (typeof null is 'object')
// undefined ==> When a variable is declared but not assigned
// Symbol    ==> Used for creating unique values (mostly used as object keys)

console.log(typeof 42);              // number
console.log(typeof 99.99);           // number
console.log(typeof "JavaScript");    // string
console.log(typeof true);            // boolean
console.log(typeof null);            // object (known JS bug)
console.log(typeof undefined);       // undefined
console.log(typeof uniqueSymbol);    // symbol
console.log(typeof bigValue);        // bigint

// ============================
// Non-Primitive Data Types in JS / Reference Data Types
// ============================

// Object    ==> Collection of key-value pairs. Example: { key: value }
// Array     ==> List of values. Example: [1, 2, 3, 4]
// Function  ==> Block of reusable code. Example: function() {}

let user = {
  name: "Meghraj",
  age: 25,
  isVerified: true,
};

let hobbies = ["coding", "skating", "watching series"];

function greet(name) {
  return `Hello, ${name}!`;
}

console.log("User object:", user);
console.log("User hobbies:", hobbies);
console.log(greet("Meghraj"));

// Type checking using `typeof` operator:
console.log(typeof null);          // object
console.log(typeof "");            // string
console.log(typeof "Meghraj");     // string
console.log(typeof undefined);     // undefined
console.log(typeof user);          // object
console.log(typeof hobbies);       // Array
console.log(typeof greet);         // function

// ================================================
// ECMAScript (ECMA) Standards maintain JS version
// ES6 (ECMAScript 6)  is the major update in JS
// ================================================

// Major features introduced in ES6:
// --------------------------------

// 1. let and const keywords  ==> Block scoped variable declarations
let x = 10;
const y = 20;

// 2. Arrow functions        ==> Short syntax for functions
const sum = (a, b) => a + b;
console.log("Arrow function sum:", sum(4, 6));

// 3. Template literals      ==> Backtick (`) strings that support interpolation
let framework = "React";
console.log(`I am learning ${framework} with JavaScript`);

// 4. Classes                ==> Blueprint for creating objects (OOP)
class Person {
  constructor(name, city) {
    this.name = name;
    this.city = city;
  }
  getDetails() {
    return `${this.name} lives in ${this.city}`;
  }
}
let p1 = new Person("Meghraj", "Nanded");
console.log(p1.getDetails());

// 5. Promises               ==> Handle asynchronous operations
const fetchData = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Data received!");
    }, 1000);
  });
};

// 6. async/await            ==> Write async code like sync
async function getData() {
  const result = await fetchData();
  console.log(result);
}
getData();

// 7. Modules                ==> Export/import files (used in larger applications)

// 8. Destructuring          ==> Extract values from arrays or objects
let { name: userName, age: userAge } = user;
console.log("Destructured name:", userName);
console.log("Destructured age:", userAge);

// 9. Spread operator        ==> Expand arrays or objects
let newHobbies = [...hobbies, "reading"];
console.log("All hobbies:", newHobbies);

// 10. Rest operator         ==> Collect remaining arguments
function listSkills(...skills) {
  console.log("Skills:", skills);
}
listSkills("HTML", "CSS", "JS");

// 11. Default parameters    ==> Assign default value if none passed
function multiply(a = 2, b = 3) {
  return a * b;
}
console.log("Default multiply:", multiply());

// 12. Enhanced object literals
let language = "JavaScript";
let level = "Beginner";
let course = { language, level };
console.log("Course object:", course);

// 13. Block scope
{
  let scopedVar = "Inside block";
  console.log(scopedVar);
}
// console.log(scopedVar); // Error: not defined outside block

// 14. Hoisting improvements
// let and const are not hoisted like var
// console.log(testVar); // ReferenceError
// let testVar = "Test";

// 15. Strict mode
// Already enabled with "use strict"



// ============================================
// Summary:
// ============================================
// JavaScript has 2 main types of data:
// 1. Primitive: string, number, boolean, null, undefined, symbol, bigint
// 2. Non-Primitive: object, array, function
// ES6 added powerful features for better coding practices and modern development
