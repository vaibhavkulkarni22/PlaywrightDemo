// Reduce is a method that executes a reducer function on each element of the array, resulting in a single output value.
let num = [2, 5, 4, 10, 7, 8];
let sum = num.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0); // 0 is the initial value of the accumulator
console.log(sum);

// Another way to write the above code using arrow function with implicit return
let sum2 = num.reduce((result, val) => result + val, 0); // 0 is the initial value of the accumulator
console.log(sum2);

// To find out the larget number in the array using reduce method
let largest = num.reduce((max, val) => {
    return val > max ? val : max; // If the current value is greater than the max, then return the current value, otherwise return the max. This way we can find out the largest number in the array.
}, num[0]); // num[0] is the initial value of the max
console.log(`Largest: ${largest}`);