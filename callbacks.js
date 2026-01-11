// A function that accepts another function as a parameter
function greet(name, callback) {
  // Perform some work
  console.log("Hello " + name);

  // Call the callback function
  callback();
}

// Callback function
function sayBye() {
  console.log("Goodbye!");
}

// Pass function reference
greet("Parth", sayBye);




// Asynchronous Callback Example
function fetchData(callback) {
  // Simulate async operation
  setTimeout(() => {
    const data = { id: 1, name: "Parth" };

    // Execute callback after async work
    callback(data);
  }, 1000);
}

// Using callback
fetchData(data => {
  console.log("Received data:", data);
});




// Callback Hell
setTimeout(() => {
  console.log("Step 1");

  setTimeout(() => {
    console.log("Step 2");

    setTimeout(() => {
      console.log("Step 3");
    }, 1000);

  }, 1000);

}, 1000);



// fixed Callback Hell using Named Functions
function step1() {
  console.log("Step 1");
  setTimeout(step2, 1000);
}

function step2() {
  console.log("Step 2");
  setTimeout(step3, 1000);
}

function step3() {
  console.log("Step 3");
}

step1();
