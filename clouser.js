function outer() {
  let count = 0; // variable in outer scope

  function inner() {
    // inner function has access to count
    count++;
    console.log(count);
  }

  return inner; // return the inner function
}

const counter = outer(); // outer() is executed once

counter(); 
counter(); 
counter(); 




// Closure with Parameters
function createUser(name) {
  let score = 0; // private variable

  return {
    increment() {
      score++;
    },
    getScore() {
      return score;
    }
  };
}

const user = createUser("Parth");

user.increment();
user.increment();

console.log(user.getScore()); // 2



// Closure with setTimeout
function delayedMessage() {
  let msg = "Hello after 2 seconds";

  setTimeout(() => {
    // Closure remembers msg
    console.log(msg);
  }, 2000);
}

delayedMessage();
