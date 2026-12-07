let sum = add(10, 20);
let diff = subtract(20, 10);
let prod = multiply(10, 20);
let quot = divide(20, 10);

console.log("Addition:", sum);
console.log("Subtraction:", diff);
console.log("Multiplication:", prod);
console.log("Division:", quot);

function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  return a / b;
}
