// Create a promise
const myPromise = new Promise((resolve, reject) => {
  // Simulate async operation
  const success = true;

  if (success) {
    // Fulfill the promise
    resolve("Operation successful");
  } else {
    // Reject the promise
    reject("Operation failed");
  }
});

// Consume the promise
myPromise
  .then(result => {
    console.log(result);
  })
  .catch(error => {
    console.error(error);
  });





// Promise with Asynchronous Code
function fetchData() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const data = { id: 1, name: "Parth" };

      // Resolve after async task
      resolve(data);
    }, 1000);
  });
}

fetchData().then(data => {
  console.log(data);
});




// Chaining Promises
function getUser() {
  return Promise.resolve({ name: "Parth" });
}

function getAge(user) {
  // Return another promise
  return Promise.resolve({ ...user, age: 22 });
}

getUser()
  .then(user => getAge(user)) // chain promises
  .then(result => {
    console.log(result); // { name: "Parth", age: 22 }
  });
