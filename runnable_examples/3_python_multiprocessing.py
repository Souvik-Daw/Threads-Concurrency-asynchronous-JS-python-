import multiprocessing

def compute_square(n):
    # CPU-bound work (use multiprocessing over threading because of Python's GIL)
    return n * n

if __name__ == "__main__":
    print("Starting process pool...")
    # Create a process pool
    with multiprocessing.Pool(processes=4) as pool:
        numbers = [1, 2, 3, 4, 5]
        # map numbers to compute_square concurrently across CPU cores
        results = pool.map(compute_square, numbers)
        print(f"Square of {numbers}: {results}")
