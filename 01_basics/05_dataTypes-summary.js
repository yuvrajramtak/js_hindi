// ********************** Primitive Data Types **********************
// Primitive data types are the most basic data types available within the JavaScript language.
// There are 7 primitive data types in JavaScript.
// Primitive types are assigned by value (copied).

// 1. Number
const score = 33;
const score1 = 33.33;
const negative = -100;
const hex = 0xff; // Hexadecimal
const exponential = 5e2; // 5 x 10^2 = 500

// 2. String
let myName = "Meghraj";
let singleQuoteString = 'Single Quote';
let backtickString = `Backtick String`;
let interpolatedString = `Hello, ${myName}`; // Template literal

// 3. Boolean
const isLoggedIn = true;
const hasAccess = false;

// 4. Null
const outSideTemp = null;
let selectedColor = null;

// 5. Undefined
let userEmail;
let userNumber = undefined;
let notDeclared;

// 6. Symbol
const id = Symbol("123");
const id1 = Symbol("123");
console.log(id === id1); // false

// 7. BigInt
let bigNumber = 1234567890123456789012345678901234567890n;
let anotherBig = BigInt(9007199254740991);

// Test outputs
console.log(score, score1);

console.table([
  score,
  score1,
  negative,
  hex,
  exponential,
  myName,
  singleQuoteString,
  backtickString,
  interpolatedString,
  isLoggedIn,
  hasAccess,
  outSideTemp,
  selectedColor,
  userEmail,
  userNumber,
  notDeclared,
  id,
  id1,
  bigNumber,
  anotherBig,
]);

// Assignment by value in primitive types
let newVar = 25;
let anotherVar = newVar; 
anotherVar = 30;
console.log("Primitive Copy Example:", newVar, anotherVar); // 25, 30

// ********************** Reference Data Types (Non-Primitive) **********************
// Arrays, Objects, Functions are passed by reference (shared memory)

// 1. Array
const heros = ["shaktiman", "nagraj", "superman", 5, 6];
let moreHeros = heros;
moreHeros[0] = "batman";
console.log("Array Reference:", heros, moreHeros); // both changed

let array = [1, "Meghraj", true, { name: "Meghraj" }];
let copiedArray = [...array]; // Shallow copy using spread
copiedArray[0] = 99;
console.log("Original Array:", array);
console.log("Copied Array:", copiedArray);

// 2. Object
let car = {
  model: 1988,
  engine: "Ferrari",
  color: "Red",
};

let anotherCar = car;
anotherCar.color = "Blue"; // Changes original too (same reference)

let clonedCar = { ...car }; // Cloned using spread operator
clonedCar.engine = "Lamborghini";
console.log("Original Car:", car);
console.log("Cloned Car:", clonedCar);

// More Complex Object
let personInfo = {
  name: "Meghraj",
  age: 26,
  isEducated: true,
  eyeColor: "black",
  hobbies: ["skating", "coding"],
  address: {
    city: "Nanded",
    state: "Maharashtra"
  }
};

// 3. Function
let myFunction = function () {
  console.log("Hello World this is me");
};

function greet(name) {
  return `Hello ${name}`;
}

console.log(greet("Meghraj"));
myFunction();

console.table([heros, personInfo, myFunction]);

// Reference behavior
let person1 = { name: "Ram" };
let person2 = person1;
person2.name = "Shyam";
console.log("Reference Check:", person1, person2); // both changed

// Typeof checks
console.log("Type of bigNumber:", typeof bigNumber); // bigint
console.log("Type of myFunction:", typeof myFunction); // function
console.log("Type of personInfo:", typeof personInfo); // object
console.log("Type of heros:", typeof heros); // object
console.log("Type of null:", typeof null); // object (quirk in JS)
