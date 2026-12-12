const form = document.querySelector(".fbmi");
const result = document.querySelector(".result");
form.addEventListener("submit", async function(event){
    event.preventDefault();
    const weight = Number(document.getElementById("weight").value);
    const height = Number(document.getElementById("height").value);



    if( weight <= 0 || height <= 0){
        result.textContent = "Incorrect value"
         return;
        
    }

const response = await fetch("/calculateBMI",{
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({weight,height})

});

const data = await response.json();
result.textContent = "Your BMI: " + data.bmi + " - " + data.category;

});