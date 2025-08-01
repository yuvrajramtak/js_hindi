"use strict";// treat all js code as newer version

// alert( 3+3); we are using nodejs, not browser

 console.log(3
    +
    3);// code readability should be high
    console.log("yuvraj");
    
 let name = "yuvraj";// string
 let age = "16";//number
 let isLoggedIn = false ;// boolean
//************************** number **************************/
 // number => 2 to power 53   
 let number = 258;            
 console.log(number);
//  ans = 258
console.log(typeof number);
//  ans = number
//******************** bigint *********************************/
 // bigint=> 35646234856n
 let bigint = 25436454438435446n;
 console.log(bigint);
 // ans = 25436454438435446n
 console.log(typeof bigint);
 // ams = bigint
 //*******************string ****************************************/
 // string =>""
  let name2 = "yuvraj tak";
  console.log(name2);
  // ans = yuvraj tak
  console.log( typeof name2);
  // ans = string
   //*************** boolran ***********************************************/
 // boolean =>  true/false
  let boolean = true;
  console.log(boolean); 
  // ans = true  
  console.log( typeof boolean);
  // ans = boolean
//********************null *********************************************************/
 // null => standalone value
 let a = null;
console.log(a);
// ans = null
console.log(typeof a);
 // ans = object (this is a historical quirk in JS)
//******************** undefined *************************************/
 //undefined =>
let b;
console.log(b); 
// ans = undefined
console.log(typeof b); 
// ans = undefined
//**********************symbol ***********************************************/
// symbol => unique
let sym1 = Symbol("unique");
console.log(sym1);  
// ans =Symbol(unique)
console.log(typeof sym1);
// ans = symbol

//*******************end it ***********************************/


