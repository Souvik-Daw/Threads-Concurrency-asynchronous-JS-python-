async function getUser() {
    return { name: "John" };
}

async function main() {
    console.log("--- Buggy Version ---");
    // Forgot to `await` the async function
    const user1 = getUser(); 
    console.log("User:", user1.name); // Prints "undefined" because it's a Promise

    console.log("\n--- Fixed Version ---");
    const user2 = await getUser(); // Properly wait for the result
    console.log("User:", user2.name); // Prints "John"
}

main();
