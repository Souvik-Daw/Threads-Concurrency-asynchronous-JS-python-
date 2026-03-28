const slowApi = new Promise(resolve => setTimeout(() => resolve("Data loaded!"), 2000));
const fastTimeout = new Promise((_, reject) => setTimeout(() => reject("API Timeout!"), 1000));

// 1. Promise.race (Useful for creating timeout boundaries around slow API calls)
console.log("--- Promise.race ---");
Promise.race([slowApi, fastTimeout])
    .then(console.log)
    .catch(err => console.error("Race Error:", err)); // Will hit this because timeout is faster


// 2. Promise.allSettled (Waits for all to finish, even if some fail)
const api1 = Promise.resolve("Success 1");
const api2 = Promise.reject("Failed API 2");

setTimeout(() => {
    console.log("\n--- Promise.allSettled ---");
    Promise.allSettled([api1, api2]).then(results => {
        // Does not crash main flow like Promise.all() does if 1 promise fails
        results.forEach(res => console.log(res.status, res.value || res.reason));
    });
}, 2500);
