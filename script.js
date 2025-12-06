let display = document.getElementById("display");
let expression = "";

// Press number or operator
function press(value) {
    expression += value;
    display.innerText = expression;
}

// AC → clear everything
function clearDisplay() {
    expression = "";
    display.innerText = "0";
}

// C → delete last character
function backspace() {
    expression = expression.slice(0, -1);

    if (expression === "") {
        display.innerText = "0";
    } else {
        display.innerText = expression;
    }
}

// Calculate result
function calculate() {
    try {
        let result = eval(expression);
        display.innerText = result;
        expression = result.toString(); // allow further operations
    } catch {
        display.innerText = "Error";
        expression = "";
    }
}