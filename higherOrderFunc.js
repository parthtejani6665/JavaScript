// This function accepts another function as an argument
function greet(name, callback) {
  // Execute the callback function
  callback(name);
}

// Callback function
function sayHello(name) {
  console.log("Hello " + name);
}

// Passing function as argument
greet("Parth", sayHello);



// Function Returning Another Function
// Higher-order function
function multiplier(factor) {
  // Returning a new function
  return function (number) {
    return number * factor;
  };
}

// Create specialized functions
const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5)); // 10
console.log(triple(5)); // 15





// Higher-Order Function with Arrow Functions
// Arrow function returning another arrow function
const multiplier = factor => number => factor * number;

const double1 = multiplier(2);
console.log(double1(10)); // 20
