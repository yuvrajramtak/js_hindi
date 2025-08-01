console.log(typeof Number("99"));
console.log(Number(null));
console.log(isNaN(Number(undefined)));
console.log(Number("123abc"));
console.log(typeof String(45));
console.log(String(true), String(false));
console.log(Boolean(""));
console.log(Boolean("JavaScript"));
console.log(Boolean(0));
console.log(typeof Boolean(1));
console.log(Boolean([]), String([]), Number([]));
console.log(String([5, 10]), Boolean([5, 10]));
console.log(String({}), Number({}));
console.log(Boolean({ name: "Meghraj" }), String({ name: "Meghraj" }));
let result = Number("abc123");
console.log(result);
function convertAll(value) {
  return {
    boolean: Boolean(value),
    number: Number(value),
    string: String(value),
  };
}
console.log(convertAll("0"));
console.log(String(Number(false)));
let converted = +true;
console.log(typeof converted, converted);
console.log(+"");
console.log(undefined + 2);
console.log(null + 2);
console.log("abc" - 1);
let a = 8,
  b = 3;
console.table({
  add: a + b,
  subtract: a - b,
  multiply: a * b,
  divide: a / b,
  modulus: a % b,
});
let neg = -a;
console.log(neg);
console.log(2 ** 5);
console.log((10 + 5) * 2 - 3);
let mod = 17 % 5;
console.log(mod);
console.log("Hello" + " World");
console.log(100 + " apples");
console.log("5" + 3 + 2);
console.log("5" - 3 - 2);
let age = 25;
console.log("Age: " + age);
console.log("50" + "100");
console.log(1 + "2" + 3);
console.log(1 + 2 + "3");
console.log("10" * 2);
console.log("ten" * 2);
console.log(+true);
console.log(+"");
console.log(undefined + 2);
console.log(null + 2);
console.log("abc" - 1);
let score = 5;
score++;
++score;
console.log(score);
let x = 10;
let y = x++;
console.log(x, y);
x = 10;
let z = ++x;
console.log(x, z);
console.table({
  result1: 1 + "2",
  result2: "1" + 2 + 3,
  result3: 1 + 2 + "3",
  result4: "5" - 2,
  result5: "abc" * 2,
}); // 39
function operate(a, b) {
  return {
    add: a + b,
    subtract: a - b,
    multiply: a * b,
    divide: a / b,
    modulus: a % b,
  };
}
console.log(operate(10, 3));
console.log(10 > 5);
console.log(3 <= 2);
console.log(4 == 4, 4 === 4);
console.log(5 != 6, 5 !== 6);
console.log(7 == "7", 7 === "7");
console.log("5" > 2);
console.log("05" > 2);
console.log(null == 0);
console.log(null >= 0);
console.log(null > 0);
console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);
console.log(true == 1);
console.log(true === 1);
console.log(false == 0);
console.table({ "2 == 2": "2" == 2, "2 === 2": "2" === 2 });
console.log(NaN == NaN);
console.log(NaN === NaN);
console.log("apple" > "banana");
console.log("2" < "10");
console.log("abc" < "abd");
let arr1b = [1, 2];
let arr2b = arr1b;
console.log(arr1b === arr2b);
let obj1b = { a: 1 };
let obj2b = obj1b;
console.log(obj1b === obj2b);
console.table({
  str_vs_num: "2" > 1,
  null_eq_0: null == 0,
  undefined_eq_0: undefined == 0,
  bool_eq_num: true == 1,
  NaN_vs_NaN: NaN == NaN,
  obj_eq_obj: { a: 1 } == { a: 1 },
}); // 58
let str1 = "hello";
let str2 = str1;
str2 = "world";
console.log(str1, str2);
let n1 = 5,
  n2 = n1;
n2 = 10;
console.log(n1, n2);
let person = { name: "A" };
let another = person;
another.name = "B";
console.log(person, another);
let arrA = [1, 2, 3];
let arrB = arrA;
arrB[0] = 99;
console.log(arrA, arrB);
let arr1 = [1, 2];
let arr2 = arr1;
console.log(arr1 === arr2);
let obj1 = { a: 1 };
let obj2 = obj1;
console.log(obj1 === obj2);
function modify(obj) {
  obj.added = true;
}
let myObj = { val: 1 };
modify(myObj);
console.log(myObj);
function change(val) {
  val = "changed";
}
let original = "initial";
change(original);
console.log(original);
let originalObj = { a: 1 };
let copiedObj = originalObj;
delete copiedObj.a;
console.log(originalObj, copiedObj);
let b1 = false;
let b2 = b1;
b2 = true;
console.log(b1, b2);
let sPrim = "hello";
let sObj = new String("hello");
console.log(sPrim == sObj);
console.log(sPrim === sObj);
let nested = { arr: [1, 2] };
let copy = { ...nested };
copy.arr[0] = 99;
console.log(nested.arr);
let deep = { inner: { val: 5 } };
let copy2 = deep;
copy2.inner.val = 9;
console.log(deep);
let people = [{ name: "Alice" }];
let ref = people;
ref[0].name = "Bob";
console.log(people);
function addKey(obj) {
  obj.newKey = "added";
}
let test = {};
addKey(test);
console.log(test);

// ________________________________________
// 🔢 Type Conversion Practice
// 1.	Convert the string "99" to a number and log its type.
// 2.	Convert null to a number and log the result.
// 3.	Convert undefined to a number and check if it is NaN.
// 4.	Try converting the string "123abc" to a number. What do you get?
// 5.	Convert the number 45 to a string and check its type.
// 6.	Convert the boolean true and false to string and log the results.
// 7.	Convert an empty string "" to boolean and log the result.
// 8.	Convert a non-empty string like "JavaScript" to boolean and log it.
// 9.	Convert the value 0 to boolean and log the result.
// 10.	Convert the value 1 to boolean and verify the type.
// 11.	Convert an empty array [] to boolean, string, and number — log all three.
// 12.	Convert a non-empty array [5,10] to string and boolean.
// 13.	Convert an empty object {} to string and number.
// 14.	Convert a non-empty object {name: "Meghraj"} to boolean and string.
// 15.	What happens if you assign Number("abc123") to a variable and log it?l
// 16.	Write a function that takes any value and returns its boolean, number, and string versions.
// 17.	Convert false to a number and then back to a string.
// 18.	Convert true to a number, and verify the output using typeof.
// 19.	Try +"" and log the output — what does it convert to?
// 20.	Predict and log: undefined + 2, null + 2, and "abc" - 1.
// ________________________________________
// ➕ Arithmetic & Mixed Types Practice
// 21.	Create two variables a = 8 and b = 3. Perform all basic arithmetic operations and print the results using console.table().
// 22.	Convert a number to a negative number using the unary - operator and log the result.
// 23.	Evaluate 2 ** 5 and log the output.
// 24.	Calculate (10 + 5) * 2 - 3 and display the result.
// 25.	Calculate the modulus of any two numbers of your choice and explain what it means.
// 26.	Concatenate two strings: "Hello" and " World" and log the result.
// 27.	Add the number 100 with the string " apples" and log the result.
// 28.	Try adding "5" + 3 + 2 and "5" - 3 - 2. Log both results and explain the difference.
// 29.	Combine "Age: " with a number variable using the + operator and print the sentence.
// 30.	Try adding two number strings "50" + "100" and log the result. Is it numeric or string?
// ________________________________________
// 💥 Complex Situations
// 31.	Evaluate and explain: 1 + "2" + 3 vs. 1 + 2 + "3".
// 32.	What happens when you do: "10" * 2 and "ten" * 2?
// 33.	Convert a boolean true to number using unary + operator and log it.
// 34.	Try +"" and log the output — what does it convert to?
// 35.	Predict and log: undefined + 2, null + 2, and "abc" - 1.
// ________________________________________
// ➕➖ Prefix and Postfix Increments
// 36.	Declare a variable score = 5. Use score++ and ++score and log the final value.
// 37.	Use postfix increment inside another assignment: let y = x++ and explain the values of x and y.
// 38.	Use prefix increment like: let z = ++x and log both x and z.
// ________________________________________
// 📊 Summary Table Creation
// 39.	Create a summary table using console.table() to compare the results of:
// {
//   result1: 1 + "2",
//   result2: "1" + 2 + 3,
//   result3: 1 + 2 + "3",
//   result4: "5" - 2,
//   result5: "abc" * 2
// }
// 40.	Write a function that accepts any two inputs and returns an object with results of add, subtract, multiply, divide, modulus.
// ________________________________________
// 🔹 Basic Comparison Practice
// 41.	Compare 10 > 5 and log the result.
// 42.	Compare 3 <= 2 and explain the output.
// 43.	What is the result of 4 == 4 vs. 4 === 4?
// 44.	Compare 5 != 6 and 5 !== 6 — is the result the same?
// 45.	Try comparing 7 == "7" and 7 === "7", log both results.
// ________________________________________
// 🔸 Complex Type Coercion Comparisons
// 46.	Compare "5" > 2 and "05" > 2, log both results.
// 47.	Compare null == 0, null >= 0, and null > 0. What’s different?
// 48.	Compare undefined == 0, undefined > 0, undefined < 0.
// 49.	Try: true == 1, true === 1, and false == 0. Log all results.
// 50.	Use console.table() to summarize comparisons between "2" and 2 using both == and ===.
// ________________________________________
// 🔹 NaN Comparison Edge Cases
// 51.	Check whether NaN == NaN and NaN === NaN are true or false.
// ________________________________________
// 🔸 String Comparisons
// 52.	Compare "apple" > "banana" — log and explain.
// 53.	Check: "2" < "10" — why might this return false?
// 54.	Compare "abc" < "abd" — what’s the logic behind string comparison?
// ________________________________________
// 🔹 Object Comparison Practice
// 55.	Create two objects with same values and compare them using == and ===.
// 56.	Compare an object to itself using ===. Log and explain.
// 57.	Try comparing {} == {} and log the result — why is it false?
// ________________________________________
// 🔸 Summary Table Task
// 58.	Create a console.table() showing results for:
// {
//   str_vs_num: "2" > 1,
//   null_eq_0: null == 0,
//   undefined_eq_0: undefined == 0,
//   bool_eq_num: true == 1,
//   NaN_vs_NaN: NaN == NaN,
//   obj_eq_obj: {a:1} == {a:1}
// }
// ________________________________________
// ✅ Memory Type Practice – Stack vs Heap
// 59.	Declare a string and assign it to another variable. Modify the second. Print both variables.
// 60.	Declare a number and copy it to another variable. Change the copied one. Print both.
// 61.	Create an object and assign it to another variable. Modify a property using the second variable. Print both.
// 62.	Create an array and assign it to a new variable. Modify an element in the second array. Print both arrays.
// 63.	Compare two separately declared identical arrays using ===. Print the result.
// 64.	Compare two separately declared identical objects using ===. Print the result.
// 65.	Create an object and pass it to a function that modifies a property. Print the object before and after the function call.
// 66.	Create a primitive value (like a string), pass it to a function that tries to change it. Print the original value after the function call.
// 67.	Assign an object to a new variable. Delete a property from the second. Print both objects.
// 68.	Create a primitive boolean, copy it, and change the second one. Print both values.
// 69.	Compare a string primitive and a string object using new String(). Check == and ===.
// 70.	Create an object with nested arrays. Shallow copy it manually. Modify an array item in the copy. Check if the original changed.
// 71.	Create a nested object and assign it to a new variable. Modify a nested value in the new variable. Check if the original is affected.
// 72.	Create an array of objects. Assign it to another variable. Change a property of one object through the new variable. Check the original.
// 73.	Write a function that adds a new key to an object passed as a parameter. Check the original object after calling the function.
