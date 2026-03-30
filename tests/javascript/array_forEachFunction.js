let arr = [1, 2, 3, 4, 5];

// Using forEach to print each element of the array
console.log("Using forEach to print each element:");

arr.forEach(function printVal(val){
    console.log(val);
     console.log("\n");
});

// Sqaure of given array using forEach function
let squareArr = [2,4,6,5,9];

console.log(squareArr);

squareArr.forEach(function squareVal(val, index, arr){
    // arr[index] = val * val;
    square = val * val;
    console.log(`Square of ${val} is: ${square}`);
     console.log("\n");
});

// write a program to print the table of 2 to 30 using forEach function 
console.log("Table of 2 to 30 using forEach function:");
let tableArr = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];
tableArr.forEach(function printTable(val){
    console.log(`Table of ${val}:`);
    for (let i = 1; i <= 10; i++) {
        console.log(`${val} x ${i} = ${val * i}`);
    }
    console.log("\n");
});

// Shortest way to print the sqaure of given array using forEach function
let nums = [2,3,4,5,6];
nums.forEach((val) => {
    console.log(`${val} squared is: ${val * val}`);
    console.log("\n");
});

// Another way to print the sqaure of given array using forEach function

let calculateSquare = (nums) => {
    console.log(nums*nums);
}
nums.forEach(calculateSquare);