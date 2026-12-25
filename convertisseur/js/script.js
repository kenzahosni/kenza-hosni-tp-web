
// =================================
// 1. GET HTML ELEMENTS
// =================================

const categoryButtons = document.querySelectorAll(".nav-item");
const inputValue = document.getElementById("input-value");
const fromUnit = document.getElementById("from-unit");
const toUnit = document.getElementById("to-unit");
const swapButton = document.getElementById("swap-button");
const convertButton = document.getElementById("convert-button");
const resultValue = document.getElementById("result-value");
const resultDetails = document.getElementById("result-details");
const errorMessage = document.getElementById("error-message");
const historyList = document.getElementById("history-list");
const clearHistoryButton = document.getElementById("clear-history");

// =================================
// 2. UNIT DATA
// =================================

const units = {
    length: {
        Meter: 1,
        Kilometer: 1000,
        Centimeter: 0.01,
        Mile: 1609.344,
        Foot: 0.3048
    },

    mass: {
        Gram: 1,
        Kilogram: 1000,
        Milligram: 0.001,
        Pound: 453.59237
    },

    temperature: {
        Celsius: "C",
        Fahrenheit: "F",
        Kelvin: "K"
    }
};

let currentCategory = "length";
let history = [];

// =================================
// 3. UPDATE UNIT OPTIONS
// =================================

function updateUnits() {
    const availableUnits = Object.keys(units[currentCategory]);

    fromUnit.innerHTML = "";
    toUnit.innerHTML = "";

    availableUnits.forEach(function(unit) {
        const optionFrom = document.createElement("option");
        optionFrom.value = unit;
        optionFrom.textContent = unit;

        const optionTo = document.createElement("option");
        optionTo.value = unit;
        optionTo.textContent = unit;

        fromUnit.appendChild(optionFrom);
        toUnit.appendChild(optionTo);
    });

    if (availableUnits.length > 1) {
        toUnit.selectedIndex = 1;
    }

    resultValue.textContent = "Your result will appear here";
    resultDetails.textContent = "Enter an amount to get started.";
    errorMessage.textContent = "";
    inputValue.value = "";
}

// =================================
// 4. CHANGE CATEGORY
// =================================

categoryButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        categoryButtons.forEach(function(item) {
            item.classList.remove("active");
        });

        button.classList.add("active");

        currentCategory = button.dataset.category;

        updateUnits();
    });
});

// =================================
// 5. CONVERT LENGTH AND MASS
// =================================

function convertStandard(value, from, to) {
    const baseValue = value * units[currentCategory][from];

    return baseValue / units[currentCategory][to];
}

// =================================
// 6. CONVERT TEMPERATURE
// =================================

function convertTemperature(value, from, to) {
    let celsius;

    if (from === "Celsius") {
        celsius = value;
    } else if (from === "Fahrenheit") {
        celsius = (value - 32) * 5 / 9;
    } else {
        celsius = value - 273.15;
    }

    if (to === "Celsius") {
        return celsius;
    } else if (to === "Fahrenheit") {
        return (celsius * 9 / 5) + 32;
    } else {
        return celsius + 273.15;
    }
}

// =================================
// 7. PERFORM CONVERSION
// =================================

function convert() {
    const value = inputValue.value.trim();
    const number = Number(value);

    errorMessage.textContent = "";

    if (value === "" || !Number.isFinite(number)) {
        errorMessage.textContent = "Please enter a valid number.";
        return;
    }

    const from = fromUnit.value;
    const to = toUnit.value;

    let result;

    if (currentCategory === "temperature") {
        result = convertTemperature(number, from, to);
    } else {
        result = convertStandard(number, from, to);
    }

    const roundedResult = Number(result.toFixed(6));

    resultValue.textContent =
        `${roundedResult.toLocaleString("en-US")} ${to}`;

    resultDetails.textContent =
        `${number.toLocaleString("en-US")} ${from} = ${roundedResult.toLocaleString("en-US")} ${to}`;

    addToHistory(number, from, to, roundedResult);
}

// =================================
// 8. SWAP UNITS
// =================================

swapButton.addEventListener("click", function() {
    const previousFrom = fromUnit.value;

    fromUnit.value = toUnit.value;
    toUnit.value = previousFrom;

    errorMessage.textContent = "";
    resultValue.textContent = "Units swapped";
    resultDetails.textContent = "Enter an amount to convert.";
});

// =================================
// 9. CONVERSION HISTORY
// =================================

function addToHistory(value, from, to, result) {
    const conversion = {
        value: value,
        from: from,
        to: to,
        result: result
    };

    history.unshift(conversion);

    if (history.length > 5) {
        history.pop();
    }

    displayHistory();
}

function displayHistory() {
    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML =
            '<p class="empty-history">No conversions yet. Try your first one!</p>';
        return;
    }

    history.forEach(function(item) {
        const historyItem = document.createElement("div");
        historyItem.classList.add("history-item");

        const description = document.createElement("p");
        description.textContent =
            `${item.value} ${item.from} → ${item.to}`;

        const result = document.createElement("strong");
        result.textContent =
            `${Number(item.result.toFixed(6)).toLocaleString("en-US")} ${item.to}`;

        historyItem.appendChild(description);
        historyItem.appendChild(result);

        historyList.appendChild(historyItem);
    });
}

// =================================
// 10. CLEAR HISTORY
// =================================

clearHistoryButton.addEventListener("click", function() {
    history = [];
    displayHistory();
});

// =================================
// 11. BUTTON EVENTS
// =================================

convertButton.addEventListener("click", convert);

inputValue.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        convert();
    }
});

// =================================
// 12. INITIALIZE APPLICATION
// =================================

updateUnits();
displayHistory();
