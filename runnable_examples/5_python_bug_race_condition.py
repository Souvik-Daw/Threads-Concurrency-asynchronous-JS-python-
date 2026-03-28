import threading

counter = 0

def increment():
    global counter
    for _ in range(100000):
        counter += 1 # Bug: Not thread-safe! Threads overwrite each other

threads = [threading.Thread(target=increment) for _ in range(5)]
for t in threads: t.start()
for t in threads: t.join()

print(f"Buggy Final counter (Should be 500000): {counter}") 
