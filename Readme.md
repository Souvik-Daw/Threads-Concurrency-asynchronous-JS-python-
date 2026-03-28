# Concurrency & Asynchronous Programming Guide

## 1. Core Concepts

- **Threads vs Processes**: A process is an independent program (own memory). A thread is a lightweight unit of execution within a process (shared memory).
- **Concurrency vs Parallelism**: Concurrency is dealing with many things at once (task switching). Parallelism is doing many things at once (multi-core execution).
- **Sync vs Async**: Sync blocks until a task finishes. Async moves to the next task while waiting for an operation (like I/O) to finish.

## 2. Python Implementation

### Threading (Basic + Multiple Threads)

```python
import threading
import time

def print_numbers(name):
    for i in range(3):
        # time.sleep simulates I/O bound work
        time.sleep(0.1)
        print(f"[{name}] {i}")

# Basic Thread
t1 = threading.Thread(target=print_numbers, args=("T1",))
t1.start()
t1.join() # Wait for t1 to finish

# Multiple Threads
threads = [threading.Thread(target=print_numbers, args=(f"T{i}",)) for i in range(3)]
for t in threads: t.start()
for t in threads: t.join()
```

### Locks (Race Condition Fix)

```python
import threading

counter = 0
lock = threading.Lock()

def increment():
    global counter
    for _ in range(100000):
        # Acquire lock to prevent race condition
        with lock:
            counter += 1

threads = [threading.Thread(target=increment) for _ in range(5)]
for t in threads: t.start()
for t in threads: t.join()

print(f"Final counter: {counter}") # Expected: 500000
```

### Multiprocessing (CPU Tasks)

```python
import multiprocessing

def compute_square(n):
    # CPU-bound work (use multiprocessing over threading because of Python's GIL)
    return n * n

if __name__ == "__main__":
    # Create a process pool
    with multiprocessing.Pool(processes=4) as pool:
        numbers = [1, 2, 3, 4, 5]
        # map numbers to compute_square concurrently across CPU cores
        results = pool.map(compute_square, numbers)
        print(results)
```

### Asyncio (Async/Await, Gather) & Real-World Example

Async/Await is a syntax for writing non-blocking asynchronous code,
where execution is paused at await points and resumed later by an event loop,
enabling efficient concurrency without multiple threads.

```python
import asyncio
import time

async def fetch_data(id):
    print(f"Fetching {id}...")
    # Simulate async I/O (e.g., API call or DB query)
    await asyncio.sleep(1)
    return {"id": id, "data": "value"}

async def main():
    start = time.time()

    # Run multiple async tasks concurrently
    tasks = [fetch_data(1), fetch_data(2), fetch_data(3)]
    results = await asyncio.gather(*tasks)

    print(results)
    print(f"Took {time.time() - start:.2f} seconds")

# Run the event loop
if __name__ == "__main__":
    asyncio.run(main())
```

## 3. JavaScript Implementation

### Event Loop

The JavaScript Event Loop allows asynchronous non-blocking behavior on a single thread by offloading operations to the system kernel (or browser APIs) whenever possible.

```javascript
console.log("1. Start");

// setTimeout is offloaded allowing the main thread to continue
setTimeout(() => {
  console.log("3. Timeout Callback");
}, 0);

console.log("2. End");
// Output: 1. Start -> 2. End -> 3. Timeout Callback
```

### Callbacks

```javascript
function fetchData(id, callback) {
  setTimeout(() => {
    callback({ id: id, data: "value" });
  }, 1000);
}

fetchData(1, (data) => console.log("Callback Data:", data));
```

### Promises

```javascript
function fetchDataPromise(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ id: id, data: "value" });
    }, 1000);
  });
}

fetchDataPromise(2)
  .then((data) => console.log("Promise Data:", data))
  .catch((err) => console.error(err));
```

### Async/Await & Promise.all (Parallel Execution) & API Example

```javascript
async function fetchUser(id) {
  console.log(`Fetching user ${id}...`);
  // Simulated network delay
  await new Promise((resolve) => setTimeout(resolve, 1000));
  return { id, name: `User ${id}` };
}

async function main() {
  console.time("FetchTime");

  // Execute multiple promises concurrently
  const users = await Promise.all([fetchUser(1), fetchUser(2), fetchUser(3)]);

  console.log(users);
  console.timeEnd("FetchTime"); // Submits all at once. Takes ~1000ms, not 3000ms.
}

main();
```

## 4. Comparison

| Concept                  | Python                         | JavaScript                                    |
| :----------------------- | :----------------------------- | :-------------------------------------------- |
| **Async function**       | `async def my_func():`         | `async function myFunc() {`                   |
| **Await**                | `await my_func()`              | `await myFunc()`                              |
| **Sleep/Delay**          | `await asyncio.sleep(1)`       | `await new Promise(r => setTimeout(r, 1000))` |
| **Concurrent Execution** | `await asyncio.gather(t1, t2)` | `await Promise.all([p1, p2])`                 |
| **Threading**            | `threading.Thread(target=...)` | `Worker` (Web) / `worker_threads` (Node)      |

**Side-by-Side: Fetch Multiple Records**

```python
# Python
import asyncio

async def fetch(id):
    await asyncio.sleep(1)
    return id

async def main():
    res = await asyncio.gather(fetch(1), fetch(2))
    print(res)

asyncio.run(main())
```

```javascript
// JavaScript
const fetch = async (id) => {
  await new Promise((r) => setTimeout(r, 1000));
  return id;
};

const main = async () => {
  const res = await Promise.all([fetch(1), fetch(2)]);
  console.log(res);
};

main();
```

## 5. Common Bugs

### Race Condition

**Buggy Code (Python):**

```python
import threading

counter = 0

def increment():
    global counter
    for _ in range(100000):
        counter += 1 # Not thread-safe! Threads overwrite each other

threads = [threading.Thread(target=increment) for _ in range(5)]
for t in threads: t.start()
for t in threads: t.join()
print(counter) # Less than 500000
```

**Fix:**

```python
lock = threading.Lock()
def increment():
    global counter
    for _ in range(100000):
        with lock: # Only one thread executes this block at a time
            counter += 1
```

### Blocking Code in Async Functions

**Buggy Code (Python):**

```python
import asyncio
import time

async def blocking_task():
    # BLOCKING the event loop! Prevents other async tasks from running
    time.sleep(2)
    print("Done")

async def main():
    await asyncio.gather(blocking_task(), blocking_task())
    # Takes 4 seconds instead of 2

asyncio.run(main())
```

**Fix:**

```python
async def async_task():
    # Non-blocking, yields control back to the event loop
    await asyncio.sleep(2)
    print("Done")
```

### Missing Await

**Buggy Code (JavaScript):**

```javascript
async function getUser() {
  return { name: "John" };
}

async function main() {
  // Forgot to `await` the async function
  const user = getUser();
  console.log(user.name); // Prints "undefined" because `user` is a Promise object, not the resolved value
}
```

**Fix:**

```javascript
async function main() {
  const user = await getUser(); // Properly wait for the result
  console.log(user.name); // Prints "John"
}
```
