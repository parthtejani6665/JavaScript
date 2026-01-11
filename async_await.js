// async function example
// async function always returns a Promise
async function greet() {
  return "Hello";
}

// Equivalent to: Promise.resolve("Hello")
greet().then(result => {
  console.log(result);
});



// Using await
function fetchData() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve("Data received");
    }, 1000);
  });
}

async function getData() {
  // await pauses execution until promise resolves
  const result = await fetchData();
  console.log(result);
}

getData();





// Error Handling with try catch

function fetchUser() {
  return new Promise((_, reject) => {
    reject("User not found");
  });
}

async function getUser() {
  try {
    const user = await fetchUser();
    console.log(user);
  } catch (error) {
    // Handles rejected promise
    console.error(error);
  }
}

getUser();




// Sequential vs Parallel Execution
// Sequential (Slower)
async function sequential() {
  const a = await fetchData();
  const b = await fetchData();
  console.log(a, b);
}


// Parallel (Faster)
async function parallel() {
  // Start promises together
  const p1 = fetchData();
  const p2 = fetchData();

  // Wait for both
  const result1 = await p1;
  const result2 = await p2;

  console.log(result1, result2);
}


