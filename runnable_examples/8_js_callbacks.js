function fetchData(id, callback) {
    console.log(`Fetching data ${id}...`);
    setTimeout(() => {
        callback({ id: id, data: "value" });
    }, 1000);
}

fetchData(1, (data) => console.log("Callback Data:", data));
