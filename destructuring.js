const user = {
  name: "Parth",
  age: 22
};

// Extract properties directly into variables
const { name, age } = user;

console.log(name, age);




// Renaming Variables
const user1 = {
  name: "Parth",
  age: 22
};

// Rename properties while destructuring
const { name: userName, age: userAge } = user1;

console.log(userName); // Parth
console.log(userAge);  // 22


// Rest Operator with Objects
const user2 = {
  name1: "Parth",
  age: 22,
  city: "Mumbai"
};

// Extract name and group remaining properties
const { name1, ...details } = user2;

console.log(name1);     // Parth
console.log(details);  // { age: 22, city: "Mumbai" }


// Real World Example
const response = {
  status: 200,
  data: {
    user: {
      id: 1,
      name3: "Parth"
    }
  }
};

// Extract deeply nested values
const {
  data: {
    user: { id, name3 }
  }
} = response;

console.log(id, name3);





// Basic Array Destructuring
const numbers = [10, 20, 30];

// Assign array values by position
const [a, b, c] = numbers;

console.log(a);     
console.log(b); 
console.log(c); 
