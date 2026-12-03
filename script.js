
let expression = "";

const result = document.getElementById("result");
const display = document.getElementById("expression");

// Add value to calculator
function append(value) {

    if (result.value === "Error") {
        expression = "";
    }

    expression += value;

    display.innerText = expression
        .replace(/\*/g, "×")
        .replace(/\//g, "÷")
        .replace(/-/g, "−");

    result.value = expression;
}

// Clear all
function clearAll() {

    expression = "";

    result.value = "0";

    display.innerText = "";
}

// Delete last character
function deleteLast() {

    expression = expression.slice(0, -1);

    result.value = expression || "0";

    display.innerText = expression
        .replace(/\*/g, "×")
        .replace(/\//g, "÷")
        .replace(/-/g, "−");
}

// Calculate using operator precedence
function calculate() {

    try {

        let answer = evaluate(expression);

        if (!Number.isFinite(answer)) {
            throw new Error("Invalid calculation");
        }

        answer = Number(answer.toPrecision(12));

        display.innerText = expression
            .replace(/\*/g, "×")
            .replace(/\//g, "÷");

        result.value = answer;

        expression = String(answer);

    } catch (error) {

        result.value = "Error";
        expression = "";

    }
}

// Safe arithmetic parser (no eval)
function evaluate(input) {

    const tokens = input.match(
        /(?:\d+\.?\d*|\.\d+)|[+\-*/%]/g
    );

    if (!tokens || tokens.join("") !== input) {
        throw new Error("Invalid input");
    }

    let position = 0;

    function primary() {

        if (tokens[position] === "+") {
            position++;
            return primary();
        }

        if (tokens[position] === "-") {
            position++;
            return -primary();
        }

        let token = tokens[position++];

        if (!token || !/^(?:\d+\.?\d*|\.\d+)$/.test(token)) {
            throw new Error("Invalid number");
        }

        return Number(token);
    }

    function term() {

        let value = primary();

        while (["*", "/", "%"].includes(tokens[position])) {

            let operator = tokens[position++];
            let next = primary();

            if (operator === "*") value *= next;
            if (operator === "/") value /= next;
            if (operator === "%") value %= next;
        }

        return value;
    }

    function expressionValue() {

        let value = term();

        while (tokens[position] === "+" ||
               tokens[position] === "-") {

            let operator = tokens[position++];
            let next = term();

            if (operator === "+") value += next;
            else value -= next;
        }

        return value;
    }

    let answer = expressionValue();

    if (position !== tokens.length) {
        throw new Error("Invalid expression");
    }

    return answer;
}

// Keyboard support
document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (/^[0-9.]$/.test(key)) {
        append(key);
    }

    else if (["+", "-", "*", "/", "%"].includes(key)) {
        append(key);
    }

    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearAll();
    }

});
