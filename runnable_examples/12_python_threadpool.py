from concurrent.futures import ThreadPoolExecutor
import time

def fetch_url(url):
    print(f"Fetching {url}...")
    time.sleep(1) # Simulate network
    return f"{url} Data"

urls = ["site.com/1", "site.com/2", "site.com/3"]

# Modern, cleaner way to handle multiple threads compared to manual `threading.Thread`
print("--- Using ThreadPoolExecutor ---")
with ThreadPoolExecutor(max_workers=3) as executor:
    # Maps the function to the list of URLs automatically and manages the threads
    results = list(executor.map(fetch_url, urls))
    
print("Results:", results)
