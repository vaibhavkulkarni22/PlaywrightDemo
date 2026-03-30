// sum function

const sumFunction = (a, b) => {
    return a + b;
};
console.log("The sum of 5 and 10 is: " + sumFunction(5, 10));

// check even or odd function
const checkEvenOddFunction = (num) => {
    if (num % 2 === 0) {
        return "Even";
    } else {
        return "Odd";
    }
};
console.log("The number 7 is: " + checkEvenOddFunction(7));
console.log("The number 10 is: " + checkEvenOddFunction(10));

// Multiply function
const multiplyFunction = (a, b) => a * b;
console.log("The product of 5 and 10 is: " + multiplyFunction(5, 10));

// division function
const divisionFunction = (a, b) => a / b;
console.log("The division of 10 by 5 is: " + divisionFunction(10, 5));

// square function
const squareFunction = (num) => num * num;
console.log("The square of 5 is: " + squareFunction(5));

// cube function
const cubeFunction = (num) => num * num * num;
console.log("The cube of 3 is: " + cubeFunction(3));

// arrow function with no parameters
const greetFunction = () => "Hello, welcome to JavaScript!";
console.log(greetFunction());

// arrow function with one parameter
const greetNameFunction = (name) => `Hello, ${name}! Welcome to JavaScript!`;
console.log(greetNameFunction("Vaibhav"));

// arrow function with multiple parameters
const calculateAreaFunction = (length, width) => length * width;
console.log("The area of a rectangle with length 5 and width 3 is: " + calculateAreaFunction(5, 3));

// arrow function with implicit return
const squareImplicitFunction = num => num * num;
console.log("The square of 4 is: " + squareImplicitFunction(4));