//*********************Arithmetic Operations*********************
let someNumber = 33;
let stringNumber = String(someNumber); // "33" converts to string
// console.table([stringNumber, typeof stringNumber]);

let value = 3;
let negValue = -value;
console.log(value);      // 3
console.log(negValue);   // -3

//Basic Arithmetic
// console.log(2+2)   *Addition
// console.log(2-2)   *Subtraction
// console.log(2*2)   *Multiplication
// console.log(2**3)  *Exponentiation
// console.log(10/2)  *Division
// console.log(50%2)  *Modulus

console.table([
  stringNumber,
  typeof stringNumber,
  value,
  negValue,
  2 + 2,
  2 - 2,
  2 * 2,
  2 ** 3,
  10 / 2,
  50 % 2,
]);

//  Arithmetic Examples
let a = 7, b = 4;
let add = a + b;
let subtract = a - b;
let multiply = a * b;
let divide = a / b;
let power = a ** b;
let mod = a % b;

  console.table([
    add,           // 11
    subtract,      // 3
    multiply,      // 28
    divide,        // 1.75
    power,         // 2401
    mod            // 3
  ]);

//--------------------------------------------------//

//*********************String Addition*********************
let string1 = "hello";
let string2 = " Meghraj";
let stringAdd = string1 + string2;
console.table([stringAdd]); // hello Meghraj

// New String Additions
let str3 = "JavaScript";
let str4 = " is awesome!";
let strJoin = str3 + str4;
let numToString = 50 + " apples";
console.table([strJoin, numToString]);

//--------------------------------------------------//

//*********************Complex Situations*********************
console.log("1" + 2);        // "12"
console.log(1 + "2");        // "12"
console.log("1" + 2 + 2);    // "122"
console.log(1 + 2 + "2");    // "32"
console.log(((3 + 4) * 5) % 3); // 2
console.log(true);           // true
console.log(+true);          // 1
console.log(+"");            // 0

// New Complex Examples
console.log("5" - 2);        // 3
console.log("5" * 2);        // 10
console.log("5" / "2");      // 2.5
console.log("abc" * 2);      // NaN (invalid operation)
console.log(undefined + 1);  // NaN
console.log(null + 1);       // 1

//--------------------------------------------------//

//*********************Prefix and Postfix*********************
let gameCounter = 100;
gameCounter++; //Postfix: use value then increment
console.log(gameCounter);   // 101

let gameCounter1 = 100;
++gameCounter1; //Prefix: increment then use value
console.log(gameCounter1);  // 101

// New Prefix/Postfix Examples
let x = 10;
let y = x++;
let z = ++x;
console.table([
  x,  // 12 (after ++x)
  y,  // 10 (stored before post increment)
  z   // 12 (after prefix increment)
]);

//--------------------------------------------------//

//*********************Final Summary Table*********************
console.table([
  1 + "2",              // "12"
  "1" + 2,              // "12"
  "1" + 2 + 2,          // "122"
  1 + 2 + "2",          // "32"
  ((3 + 4) * 5) % 3,    // 2
  true,                // true
  +true,               // 1
  +"",                 // 0
  gameCounter,         // 101
  gameCounter1,        // 101
  "5" - 2,             // 3
  "5" * 2,             // 10
  "5" / "2",           // 2.5
  "abc" * 2,           // NaN
  undefined + 1,       // NaN
  null + 1,            // 1
]);

 //*****************************end it *************************/ 
                       