import asyncio
import time

async def blocking_task():
    # Bug: BLOCKING the event loop! Prevents other async tasks from running
    print("Starting blocking task...")
    time.sleep(2) 
    print("Done blocking task")

async def main():
    start = time.time()
    print("Running 2 blocking tasks concurrently... oops!")
    await asyncio.gather(blocking_task(), blocking_task()) 
    print(f"Takes {time.time() - start:.2f} seconds instead of 2")

asyncio.run(main())
