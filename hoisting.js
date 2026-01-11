// Hoisting with var
console.log(a); // undefined (NOT error)
var a = 10;

// Declaration is hoisted
var a;

console.log(a); // undefined
a = 10;




// Hoisting with let and const
console.log(b); // ReferenceError
let b = 20;

console.log(c); // ReferenceError
const c = 30;



// Function Declaration Hoisting
sayHello(); // Works

function sayHello() {
  console.log("Hello!");
}




// Function Expression Hoisting
sayHi(); // TypeError

var sayHi = function () {
  console.log("Hi");
};




// Arrow Function Hoisting
sayHey(); // TypeError

const sayHey = () => {
  console.log("Hey");
};
// Arrow functions follow variable hoisting rules, not function hoisting.