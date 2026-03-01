const numberInput = document.getElementById("numberInput");
const decimalInput = document.getElementById("decimalInput");
const modeSelect = document.getElementById("mode");
const currencySelect = document.getElementById("currency");
const resultDiv = document.getElementById("result");
const darkBtn = document.getElementById("darkBtn");

// Live events
numberInput.addEventListener("input", formatNumber);
decimalInput.addEventListener("input", formatNumber);
modeSelect.addEventListener("change", formatNumber);
currencySelect.addEventListener("change", formatNumber);
darkBtn.addEventListener("click", toggleDark);

function formatNumber() {

    const num = parseFloat(numberInput.value);
    const decimals = parseInt(decimalInput.value);
    const mode = modeSelect.value;
    const currency = currencySelect.value;

    if (isNaN(num) || isNaN(decimals) || decimals < 0 || decimals > 6) {
        resultDiv.innerText = "Enter valid number and decimals (0-6)";
        resultDiv.classList.add("error");
        return;
    }

    resultDiv.classList.remove("error");

    let result;

    if (mode === "round") {
        result = num.toFixed(decimals);
    } else {
        const factor = Math.pow(10, decimals);
        result = (Math.trunc(num * factor) / factor).toFixed(decimals);
    }

    if (currency === "pkr") {
        result = "PKR " + result;
    }

    resultDiv.innerText = result;
}

function toggleDark() {
    document.body.classList.toggle("dark");
}