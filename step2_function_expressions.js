// Calling before initialization throws ReferenceError
// console.log(add(10, 20));

const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

const divide = function (a, b) {
  return a / b;
};

let sum = add(10, 20);
let diff = subtract(20, 10);
let prod = multiply(10, 20);
let quot = divide(20, 10);

console.log("Addition:", sum);
console.log("Subtraction:", diff);
console.log("Multiplication:", prod);
console.log("Division:", quot);
