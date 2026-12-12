const express = require("express")
const app = express();
app.use(express.json());
app.use(express.static(__dirname));



app.get("/", function (req, res) {
    res.sendFile(__dirname + "/index.html");

});

app.post("/calculateBMI", function (req, res) {

    const weight = Number(req.body.weight);
    const height = Number(req.body.height);
    const heightM = height / 100;
    const bmi = weight / (heightM * heightM);

    let category = "";

    if (bmi < 18.5) {
        category = "Underweight";
    }
    else if (bmi < 24.9) {
        category = "Normal weight";
    }
    else if (bmi < 29.9) {
        category = "Overweight";
    }
    else {
        category = "Obese"
    }
    res.json({
        bmi: bmi.toFixed(2),
        category: category
    })
})

app.listen(3000, function () {
    console.log("Server 3000")
    console.log("http://localhost:3000");
})



