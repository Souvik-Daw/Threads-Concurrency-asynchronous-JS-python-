import threading
import time

def print_numbers(name):
    for i in range(3):
        # time.sleep simulates I/O bound work
        time.sleep(0.1)
        print(f"[{name}] {i}")

print("--- Basic Thread ---")
t1 = threading.Thread(target=print_numbers, args=("T1",))
t1.start()
t1.join() # Wait for t1 to finish

print("\n--- Multiple Threads ---")
threads = [threading.Thread(target=print_numbers, args=(f"T{i+2}",)) for i in range(3)]
for t in threads: t.start()
for t in threads: t.join()
