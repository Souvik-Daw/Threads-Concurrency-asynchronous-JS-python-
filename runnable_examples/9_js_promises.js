function fetchDataPromise(id) {
    console.log(`Fetching data promise ${id}...`);
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ id: id, data: "value" });
        }, 1000);
    });
}

fetchDataPromise(2)
    .then(data => console.log("Promise Data:", data))
    .catch(err => console.error(err));
