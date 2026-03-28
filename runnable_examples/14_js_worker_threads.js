const { Worker, isMainThread, parentPort, workerData } = require('worker_threads');

// JS Async/Await is inherently single-threaded. 
// If you need TRUE Parallelism for CPU-heavy tasks in JS (Node), you must use Worker Threads.

if (isMainThread) {
    // MAIN THREAD
    console.log("Main: Spawning worker for heavy CPU task...");
    
    // Create a new worker thread running this exact same file
    const worker = new Worker(__filename, { workerData: { limit: 1e9 } });
    
    worker.on("message", result => console.log(`Main: Worker finished! Result: ${result}`));
    worker.on("error", err => console.error(err));
    
    // Main thread is free to do other things while the worker computes
    console.log("Main: I am not blocked. Doing other stuff...");
} else {
    // WORKER THREAD
    console.log("Worker: Started heavy calculation...");
    let sum = 0;
    for (let i = 0; i < workerData.limit; i++) {
        sum += 1;
    }
    // Send result back to main thread
    parentPort.postMessage(sum);
}
