// Make an Array


// Given three numbers (num1, num2, num3).
// Write a function that takes the num1, num2, num3 as arguments and returns an array with them as values.
// Input
// The input consists of 3 lines.
// The first, second and third line will contain the numbers num1, num2 and num3 respectively.
// Output
// The output should be a single line containing an array created by the num1, num2 and num3.
// Constraints
// All the inputs should be the numbers.
// Sample Input 1
// 123 3
// Sample Output 1
// [1,2,3]

"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString
    .trim()
    .split("\n")
    .map((str) => str.trim());

  main();
});

function readLine() {
  return inputString[currentLine++];
}

function main() {
  // num1
  let num1 = parseInt(readLine());
  // num2
  let num2 = parseInt(readLine());
  // num3
  let num3 = parseInt(readLine());

  function makeAnArray(/** code here */) {
    let numsList = [num1, num2, num3];
    return numsList;
  }

  let createdArray = makeAnArray(num1, num2, num3);
  console.log(createdArray);
}
