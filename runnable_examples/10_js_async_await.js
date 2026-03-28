async function fetchUser(id) {
    console.log(`Fetching user ${id}...`);
    // Simulated network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { id, name: `User ${id}` };
}

async function main() {
    console.time("FetchTime");
    
    // Execute multiple promises concurrently
    const users = await Promise.all([
        fetchUser(1),
        fetchUser(2),
        fetchUser(3)
    ]);
    
    console.log("Users:", users);
    console.timeEnd("FetchTime"); // Takes ~1000ms instead of 3000ms
}

main();
