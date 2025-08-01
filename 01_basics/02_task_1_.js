// 1.  Declare a string variable  with your name and print it using console.log().
let name = "yuvraj";
console.log("yuvraj");
console.log(typeof name === "string");

// 2.  Declare a number variable  with your age and print it.
let age = 16;
console.log(typeof age);
age = 16;
console.log(age);
console.log(typeof age);
age = Number(age);

// 3.  Create a boolean variable  called isStudent and set it to true. Print it.
let isStudent = true;
console.log(isStudent);
isStudent = true;
console.log(typeof isStudent);
isStudent = Boolean(isStudent);

//  console.log(isAdmin); // called isAdmin and set it to false. Print it.
let isAdmin = false;
console.log(isAdmin);
isAdmin = false;
console.log(typeof isAdmin);
isAdmin = Boolean(isAdmin);
// 4.  Declare a variable with value null and print it.
let wither = null;
console.log(wither);
console.log(typeof wither);
// 5.  Declare an undefined variable  (don’t assign any value) and print it.
let state;
console.log(state);
state = undefined;
console.log(typeof state);
state = "undefined";
// 6.  Create a variable  that stores an object with your name and age. Print the object.
let person = {
  name: "yuvraj",
  age: 16,
};
console.log(person);
person = {
  name: "yuvraj",
  age: 16,
};
console.log(typeof person);
person = "object";
// 7.  Create an array  with 3 of your favorite colors. Print the array.
let favoriteColors = ["blue", "green", "red"];
console.log(favoriteColors);
favoriteColors = ["blue", "green", "red"];
console.log(typeof favoriteColors);
favoriteColors = "object";
// 8.  Check the data type  of "Hello" using typeof and print the result.
let greeting = "Hello";
console.log(typeof greeting);
greeting = "Hello";
console.log(typeof greeting);
greeting = "string";
// 9.  Check the data type  of true using typeof and print the result.
let isTrue = true;
console.log(typeof isTrue);
isTrue = true;
console.log(typeof isTrue);
isTrue = "boolean";
// 10.  Print the type  of a variable that stores null using typeof. What do you observe?
let Variable = null;
console.log(typeof Variable);
Variable = null;
console.log(typeof Variable);
Variable = "object";
// 11.Declare a Function and Add 5 Numbers and print the Output using template literals and also using String Addition.
function Addfivenum() {
  console.log(`the some of numder is ${6 + 8 + 2 + 4 + 9}`);
}
Addfivenum();
