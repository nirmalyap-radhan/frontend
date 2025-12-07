function predictPrice() {
    const data = {
        CarName: document.getElementById("CarName").value,
        fueltype: document.getElementById("fueltype").value,
        doornumber: document.getElementById("doornumber").value,
        carbody: document.getElementById("carbody").value,
        drivewheel: document.getElementById("drivewheel").value,
        wheelbase: parseFloat(document.getElementById("wheelbase").value),
        cylindernumber: document.getElementById("cylindernumber").value,
        highwaympg: parseFloat(document.getElementById("highwaympg").value)
    };

    fetch("https://backend-m4ca.onrender.com/predict", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("result").innerText =
            "Predicted Price: $" + data.price.toFixed(2);
    })
    .catch(err => console.error("Error:", err));
}
