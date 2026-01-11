// Arrow function 
const add = (a, b) => {
  return a + b;
};

// Implicit return (one-line function)
const add1 = (a, b) => a + b;

console.log(add1(2, 3)); // 5

const getUser = () => ({ name: "Parth" });

console.log(getUser()); // { name: "Parth" }

// Arrow Functions and this
const user = {
  name: "Parth",
  sayName: function () {
    // Arrow function uses parent's `this`
    setTimeout(() => {
      console.log(this.name); // Parth
    }, 1000);
  }
};

user.sayName();

