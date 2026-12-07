const calculatorName = "Smart Calculator";
let firstNumber = 20;
let secondNumber = 10;

var additionResult = add(firstNumber, secondNumber);

function add(a, b) {
  return a + b;
}

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  if (b === 0) return "Cannot divide by zero";
  return a / b;
};

let subtractionResult = subtract(firstNumber, secondNumber);
let multiplicationResult = multiply(firstNumber, secondNumber);
let divisionResult = divide(firstNumber, secondNumber);

console.log("Calculator:", calculatorName);
console.log("");
console.log("First Number:", firstNumber);
console.log("Second Number:", secondNumber);
console.log("");
console.log("Addition:", additionResult);
console.log("Subtraction:", subtractionResult);
console.log("Multiplication:", multiplicationResult);
console.log("Division:", divisionResult);
