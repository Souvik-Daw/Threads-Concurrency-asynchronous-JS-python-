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
    
    print("Results:", results)
    print(f"Took {time.time() - start:.2f} seconds")

# Run the event loop
if __name__ == "__main__":
    asyncio.run(main())
