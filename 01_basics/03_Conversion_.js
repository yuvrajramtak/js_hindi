// Description: Conversion operations of datatypes in JavaScript

// String to Number
let score = "33";
let score1 = null;
let score2 = undefined;
let score3 = "33abc";
let score4 = "abc33"; 

// Boolean conversion
let isLoggedIn = 1;
let booleanIsLoggedIn = Boolean(isLoggedIn); // true
let isLoggedOut = 0;
let booleanIsLoggedOut = Boolean(isLoggedOut); // false

// Convert to Number
let valueInNumber = Number(score); // 33
let nullToNumber = Number(score1); // 0
let undefinedToNumber = Number(score2); // NaN
let stringToNumber = Number(score3); // NaN
let alphaNumeric = Number(score4); // NaN

// Convert to String
let someNumber = 33;
let stringNumber = String(someNumber); // "33"
let boolTrue = String(true); // "true"
let boolFalse = String(false); // "false"

// Convert to Boolean
let emptyString = "";
let nonEmptyString = "Meghraj";
let emptyArray = [];
let nonEmptyArray = [1, 2];
let emptyObject = {};
let nonEmptyObject = { name: "Meghraj" };

// Conversion results
let emptyStringToBoolean = Boolean(emptyString); // false
let nonEmptyStringToBoolean = Boolean(nonEmptyString); // true
let emptyArrayToBoolean = Boolean(emptyArray); // true
let nonEmptyArrayToBoolean = Boolean(nonEmptyArray); // true
let emptyObjectToBoolean = Boolean(emptyObject); // true
let nonEmptyObjectToBoolean = Boolean(nonEmptyObject); // true

// Type check
let string = "Meghraj";
string = Number(string); // NaN

// Console outputs (older way)
console.log(typeof score); // string
console.log(valueInNumber); // 33
console.log(typeof valueInNumber); // number
console.log(score1); // null
console.log(score2); // undefined
console.log(isLoggedIn); // 1
console.log(string); // NaN

// Newer way using console.table for clean output
console.table([
  { label: "typeof score", value: typeof score },
  { label: "valueInNumber", value: valueInNumber },
  { label: "typeof valueInNumber", value: typeof valueInNumber },
  { label: "null", value: score1 },
  { label: "undefined", value: score2 },
  { label: "Boolean(1)", value: booleanIsLoggedIn },
  { label: "Boolean(0)", value: booleanIsLoggedOut },
  { label: "Number('33abc')", value: stringToNumber },
  { label: "Number('abc33')", value: alphaNumeric },
  { label: "String(true)", value: boolTrue },
  { label: "String(false)", value: boolFalse },
  { label: "typeof stringNumber", value: typeof stringNumber },
  { label: "Boolean(\"\")", value: emptyStringToBoolean },
  { label: "Boolean(\"Meghraj\")", value: nonEmptyStringToBoolean },
  { label: "Boolean([])", value: emptyArrayToBoolean },
  { label: "Boolean([1,2])", value: nonEmptyArrayToBoolean },
  { label: "Boolean({})", value: emptyObjectToBoolean },
  { label: "Boolean({name: 'Meghraj'})", value: nonEmptyObjectToBoolean },
]);

/*
  JavaScript Type Conversion Summary:
  ""         => false (Boolean)
  "any"      => true (Boolean)
  "33"       => 33   (Number)
  "33abc"    => NaN  (Number)
  null       => 0    (Number), false (Boolean)
  undefined  => NaN  (Number), false (Boolean)
  true       => 1    (Number), "true" (String)
  false      => 0    (Number), "false" (String)
  []         => true (Boolean), "" (String), 0 (Number)
  {}         => true (Boolean), "[object Object]" (String), NaN (Number)
  [1,2]      => true (Boolean), "1,2" (String), NaN (Number)
*/


