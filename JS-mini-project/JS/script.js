//SELECTING FUNCTIONS
const tipForm = document.querySelector("#tipForm")
const billAmount = document.querySelector("#billAmount")
const tipPercent = document.querySelector("#tipPercent")
const numPeople = document.querySelector("#numPeople")
const result = document.querySelector("#result")

//THE FUNCTIONS
function handleCalculate(event){
    event.preventDefault();

    let bill = Number(billAmount.value.trim());
    let tip= Number(tipPercent.value.trim());
    let people = Number(numPeople.value.trim());

    if (bill <= 0 || tip < 0 || people <= 0){
        result.textContent = " Please enter a valid bill, tip and number of people.";
        result.style.color = "red";
        return;
    }

   else{
        let tipAmount = (bill * tip) /100
        let total = tipAmount + bill
        let sharePerperson = total / people
        result.textContent = "Tip: " + tipAmount + ",  Total: " + total + ",  Each person pays: " + sharePerperson
        result.style.color = "Green";
   }
}

tipForm.addEventListener("submit",handleCalculate);