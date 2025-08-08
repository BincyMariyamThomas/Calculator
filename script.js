// Get the display element
const display = document.getElementById('display');

let currentInput = '';
let previousInput = '';
let operator = '';

// Function to add the button value to the display
function appendToDisplay(value) {
    // Basic logic to prevent multiple operators
    if (['+', '-', '*', '/'].includes(value) && ['+', '-', '*', '/'].includes(currentInput.slice(-1))) {
        return;
    }
    currentInput += value;
    display.value = currentInput+" ";
}

// Function to clear the entire display (AC)
function allClear() {
    currentInput = '';
    previousInput = '';
    operator = '';
    display.value = '';
}

// Function to clear the last entry (C)
function clearEntry() {
    currentInput = '';
    display.value = '';
}

// Function to delete the last character (DEL)
function deleteLast() {
    currentInput = currentInput.slice(0, -1);
    display.value = currentInput;
}

// Function to calculate the result of the expression
function calculate() {
    try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput+" ";
    } catch (error) {
        display.value = 'Error';
        currentInput = '';
    }
}