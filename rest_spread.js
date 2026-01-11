// Rest
// Rest operator collects remaining arguments into an array
function sum(...numbers) {
  // numbers is an array of all passed arguments
  return numbers.reduce((total, num) => total + num, 0);
}

console.log(sum(1, 2, 3));     // 6
console.log(sum(5, 10, 15));  // 30



// Rest Operator with Destructuring
const numbers = [1, 2, 3, 4, 5];

// Collect remaining values using rest
const [first, second, ...restNumbers] = numbers;

console.log(first);        // 1
console.log(second);       // 2
console.log(restNumbers);  // [3, 4, 5]




// Rest Operator with Objects
const user = {
  name: "Parth",
  age: 22,
  country: "India"
};

// Extract name and collect remaining properties
const { name, ...details } = user;

console.log(name);     // Parth
console.log(details);  // { age: 22, country: "India" }



// Spread
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

// Spread expands array elements
const combined = [...arr1, ...arr2];

console.log(combined); // [1, 2, 3, 4, 5, 6]




//Spread Operator with Objects
const user1 = {
  name: "Parth",
  age: 22
};

// Create a new object with extra property
const updatedUser = {
  ...user1,
  city: "Mumbai"
};

console.log(updatedUser);




// Real World Example
const state = {
  user: {
    name: "Parth",
    age: 22
  }
};

// Update nested data immutably
const newState = {
  ...state,
  user: {
    ...state.user,
    age: 23
  }
};

console.log(newState);
