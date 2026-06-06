document.addEventListener("DOMContentLoaded", function() {
    const tempInput = document.getElementById("tempInput");
    const fromUnit = document.getElementById("fromUnit");
    const toUnit = document.getElementById("toUnit");
    const convertBtn = document.getElementById("convertBtn");
    const clearBtn = document.getElementById("clearBtn");
    const resultText = document.getElementById("resultText");
    const historyList = document.getElementById("historyList");

    convertBtn.addEventListener("click", doConversion);
    
    clearBtn.addEventListener("click", function() {
        tempInput.value = "";
        resultText.textContent = "---";
        fromUnit.value = "Celsius";
        toUnit.value = "Fahrenheit";
        tempInput.focus();
    });

    tempInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            doConversion();
        }
    });

    function doConversion() {
        const valStr = tempInput.value.trim();
        
        if (valStr === "") {
            alert("Please enter a temperature value.");
            return;
        }

        const value = parseFloat(valStr);
        if (isNaN(value)) {
            alert("Invalid input. Please enter a numerical value.");
            return;
        }

        const source = fromUnit.value;
        const target = toUnit.value;

        if (source === "Kelvin" && value < 0) {
            alert("Kelvin cannot be negative.");
            return;
        }

        let converted = convert(value, source, target);

        if (target === "Kelvin" && converted < 0) {
            if (converted > -0.01) {
                converted = 0;
            } else {
                alert("Result falls below Absolute Zero.");
                return;
            }
        }

        const sourceStr = `${value.toFixed(2)} ${source}`;
        const targetStr = `${converted.toFixed(2)} ${target}`;
        
        resultText.textContent = targetStr;

        const li = document.createElement("li");
        li.textContent = `${sourceStr} = ${targetStr}`;
        
        if (historyList.firstChild) {
            historyList.insertBefore(li, historyList.firstChild);
        } else {
            historyList.appendChild(li);
        }
    }

    function convert(val, from, to) {
        if (from === to) return val;

        let celsius = val;
        
        if (from === "Fahrenheit") {
            celsius = (val - 32) * 5 / 9;
        } else if (from === "Kelvin") {
            celsius = val - 273.15;
        }

        if (to === "Fahrenheit") {
            return (celsius * 9 / 5) + 32;
        } else if (to === "Kelvin") {
            return celsius + 273.15;
        }
        
        return celsius;
    }
});