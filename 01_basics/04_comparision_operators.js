//*********************Comparison Operators in JavaScript*********************

//--------------------- Simple Situations ---------------------//
console.log("// Simple Situations:");
console.log(2 > 1);    // true
console.log(2 >= 1);   // true
console.log(2 <= 1);   // false
console.log(2 == 1);   // false
console.log(2 != 1);   // true

//--------------------- Complex Situations ---------------------//
console.log("// Complex Situations:");
console.log("2" > 1);    // true: "2" becomes 2
console.log("02" > 1);   // true: "02" becomes 2

// **Important: Typescript only allows comparisons between same types

//--------------------- More Complex Situations ---------------------//
console.log("// More Complex Situations:");
console.log(null > 0);    // false
console.log(null < 0);    // false
console.log(null == 0);   // false
console.log(null >= 0);   // true (null converted to 0 internally in >= or <=)

console.log(undefined == 0); // false
console.log(undefined > 0);  // false
console.log(undefined < 0);  // false

//--------------------- Strict Equality ---------------------//
console.log("// Strict Equality Operator:");
console.log("2" == 2);    // true: type conversion happens
console.log("2" === 2);   // false: type check + value check

//--------------------- New: Boolean Comparisons ---------------------//
console.log("// Boolean Comparisons:");
console.log(true == 1);   // true
console.log(false == 0);  // true
console.log(true === 1);  // false
console.log(false === 0); // false

//--------------------- New: NaN Comparisons ---------------------//
console.log("// NaN Comparisons:");
console.log(NaN == NaN);    // false
console.log(NaN === NaN);   // false
console.log(Number.isNaN(NaN)); // true

//--------------------- New: String Comparisons ---------------------//
console.log("// String Comparisons:");
console.log("apple" > "banana"); // false
console.log("abc" < "bcd");      // true
console.log("2" < "10");         // false (compared as strings)

//--------------------- New: Object Comparisons ---------------------//
console.log("// Object Comparisons:");
let obj1 = { a: 1 };
let obj2 = { a: 1 };
console.log(obj1 == obj2);   // false
console.log(obj1 === obj2);  // false
console.log(obj1 == obj1);   // true

//--------------------- Final Summary Table ---------------------//
console.table({
  simple_2_gt_1: 2 > 1,
  simple_2_eq_1: 2 == 1,
  complex_str_gt_num: "2" > 1,
  null_gte_0: null >= 0,
  null_eq_0: null == 0,
  undefined_eq_0: undefined == 0,
  strict_eq: "2" === 2,
  bool_true_eq_1: true == 1,
  bool_false_eq_0: false == 0,
  bool_true_strict: true === 1,
  NaN_eq_NaN: NaN == NaN,
  str_abc_lt_bcd: "abc" < "bcd",
  obj1_eq_obj2: obj1 == obj2,
  obj1_strict_eq_obj1: obj1 === obj1
});

