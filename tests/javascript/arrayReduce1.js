// Reduce is a method that executes a reducer function on each element of the array, resulting in a single output value.
//Take a number n as input from user. Create an array of numbers from 1 to n.
//case1: Use the reduce method to calculate sume of all numbers in the array.
//case2: Use the reduce method to calculate the product of all numbers in the array.


let input = prompt("Please enter a number: "); // input from user

let arr = []; // Create an array of numbers from 1 to input

for (let i = 1; i <= input; i++) { // Loop from 1 to input and fill the array with numbers
    arr[i-1] = i; // arr[0] = 1, arr[1] = 2, ..., arr[input-1] = input
}
console.log("Original Array: " + arr); 

// Use reduce method to calculate the sum of numbers in the array

let sum = arr.reduce((res, curr) => { // res is the accumulated result, curr is the current value being processed
    console.log(`Previous value: ${res}, Current value: ${curr}`); // This will print the previous value of the accumulator and the current value being processed in each step
    return res + curr; // Return the sum of the accumulated result and the current value
}, 0); // 0 is the initial value of the accumulator
console.log("Sum of numbers from 1 to " + input + " is: " + sum); // This will print the final sum of numbers from 1 to input

console.log ("Sum = ", sum); // This will print the sum again

let factorial = arr.reduce((res, curr) => { // res is the accumulated result, curr is the current value being processed
    return res * curr; // Return the product of the accumulated result and the current value
}); // 1 is the initial value of the accumulator
console.log("Factorial of " + input + " is: " + factorial); // This will print the final factorial of input


let a = 10;
a = "Hi"

