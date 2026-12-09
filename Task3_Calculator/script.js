
const display = document.getElementById("display");

// Add a number or operator to the display
function appendValue(value) {
    display.value += value;
}

// Clear the display
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result safely
function calculate() {
    const expression = display.value;

    if (!expression) return;

    try {
        const tokens = expression.match(/\d*\.?\d+|[+\-*/%]/g);

        if (!tokens || tokens.join("") !== expression) {
            throw new Error("Invalid expression");
        }

        const values = [];
        const operators = [];

        const precedence = {
            "+": 1,
            "-": 1,
            "*": 2,
            "/": 2,
            "%": 2
        };

        function applyOperator() {
            const operator = operators.pop();
            const b = values.pop();
            const a = values.pop();

            if (a === undefined || b === undefined) {
                throw new Error("Invalid expression");
            }

            let result;

            switch (operator) {
                case "+": result = a + b; break;
                case "-": result = a - b; break;
                case "*": result = a * b; break;
                case "/":
                    if (b === 0) throw new Error("Cannot divide by zero");
                    result = a / b;
                    break;
                case "%": result = a % b; break;
            }

            values.push(result);
        }

        let expectNumber = true;

        for (const token of tokens) {
            if (!isNaN(token)) {
                if (!expectNumber) throw new Error("Invalid expression");
                values.push(Number(token));
                expectNumber = false;
            } else {
                if (expectNumber) throw new Error("Invalid expression");

                while (
                    operators.length &&
                    precedence[operators[operators.length - 1]] >= precedence[token]
                ) {
                    applyOperator();
                }

                operators.push(token);
                expectNumber = true;
            }
        }

        if (expectNumber) throw new Error("Invalid expression");

        while (operators.length) {
            applyOperator();
        }

        const result = values[0];

        if (!Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        display.value = Number(result.toFixed(8)).toString();

    } catch (error) {
        display.value = error.message === "Cannot divide by zero"
            ? "Cannot divide by 0"
            : "Error";
    }
}
