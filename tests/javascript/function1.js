// Function is a block of code that performs a specific task.
// It is a reusable piece of code that can be called multiple times in a program. 
// Functions can take input parameters and return output values. 
// They help in organizing code, improving readability, and reducing redundancy.

function myFunction(msg) {
    console.log(msg);
}

myFunction("Hi Vaibhav, welcome to JavaScript!");

// Create a function to calulate sum of two numbers

function sum(num1, num2) {
    total = num1 + num2;
    return total;
}

console.log("The sum of 5 and 10 is: " + sum(5, 10));

// Create a function to check if a number is even or odd
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
}

console.log("The number 7 is: " + checkEvenOdd(7));
console.log("The number 10 is: " + checkEvenOdd(10));

