const add = function (a, b) {
  return a + b;
};

const subtract = function (a, b) {
  return a - b;
};

const multiply = function (a, b) {
  return a * b;
};

var result1 = add(10, 20);
let result2 = subtract(20, 10);
const result3 = multiply(10, 20);

console.log(result1);
console.log(result2);
console.log(result3);

// Redeclare
var result1 = 50;
// let result2 = 60;   // SyntaxError
// const result3 = 70; // SyntaxError

// Reassign
result1 = 100;
result2 = 200;
// result3 = 300; // TypeError

console.log(result1);
console.log(result2);
console.log(result3);
