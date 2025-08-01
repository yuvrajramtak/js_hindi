// Variable Declaration
// Everything depends on memory. Store karna, access karna, change karna, delete karna — sab kuch memory me hota hai.

// Variable ek container hota hai jisme hum kisi bhi data ko store kar sakte hain.
// 'const', 'let', 'var' are keywords used to declare variables.
// Keyword ek reserved word hota hai programming language me jo kisi specific purpose ke liye hota hai.

const accountId = 144553;  // 'const' ka use us variable ke liye hota hai jiska value change nahi karna chahte.
let accountEmail = "meghrajhamade@gmail.com"; // 'let' ka use block scope variables ke liye hota hai jinka value badal sakta hai.
var accountPassword = 12345678; // 'var' ka use purane JavaScript versions me hota tha, but ab avoid karna chahiye.
accountCity = "jaipur"; // JavaScript me agar bina keyword ke variable banate hain toh wo 'global scope' me chala jata hai.
let accountState; // Abhi value assign nahi ki, toh iska value 'undefined' hoga.

// Agar sirf variable declare karke usme koi value assign nahi karte toh uska value 'undefined' hota hai.

console.log("Initial Values:");
console.table([
  accountId,
  accountEmail,
  accountPassword,
  accountCity,
  accountState,
]);

// Changing the value of variables:`

// accountId = 2; // ❌ Not Allowed: const variable ko reassign nahi kar sakte.
accountEmail = "email@email.com"; // ✅ Allowed: let se banaya hai, change kar sakte hain.
accountPassword = "87654321";     // ✅ Allowed: var se banaya hai, change kar sakte hain.
accountCity = "delhi";            // ✅ Global scope me declare hua tha, isliye change ho gaya.

console.log("Updated Values:");
console.table([
  accountId,
  accountEmail,
  accountPassword,
  accountCity,
  accountState,
]);

/*
❌ Don't use 'var' keyword — because it has function scope, not block scope, jisse bugs aa sakte hain.
Use 'let' or 'const' instead for better control and predictability.
*/

// 👇 Function Scope Example
function exampleFunctionScope() {
  let functionScoped = "I am inside a function";
  console.log("Function Scope Example:", functionScoped);
}
exampleFunctionScope();
// console.log(functionScoped); // ❌ Error: Not accessible outside the function

// 👇 Block Scope Example
if (true) {
  let blockScoped = "I exist only inside this block";
  const blockConst = "I also exist only in this block";
  console.log("Block Scope Example:", blockScoped);
}
// console.log(blockScoped); // ❌ Error: blockScoped is not defined outside the block

// 👇 Global Scope Example
let globalVariable = "I am accessible everywhere";
function showGlobal() {
  console.log("Accessing Global Variable Inside Function:", globalVariable);
}
showGlobal();
console.log("Accessing Global Variable Outside Function:", globalVariable);

// ✅ Summary of Scopes:
// - Function Scope: 'var' is only accessible within the function.
// - Block Scope: 'let' and 'const' are only accessible inside the block like if, for, etc.
// - Global Scope: Declared outside any function or block, accessible throughout the script.
