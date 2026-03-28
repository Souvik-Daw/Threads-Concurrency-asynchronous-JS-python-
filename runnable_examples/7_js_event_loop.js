console.log("1. Start");

// setTimeout is offloaded allowing the main thread to continue
setTimeout(() => {
    console.log("3. Timeout Callback");
}, 1000);

console.log("2. End");
// Output should be: 1. Start -> 2. End -> 3. Timeout Callback
