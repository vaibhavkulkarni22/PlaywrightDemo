
// CallBack function is a function that is passed as an argument to another 
// function and is executed after some operation has been completed. 
// In this example, we are using the forEach method of the array to iterate through each element of the array and print its value using a callback function.
// forEach also called as a higher-order function because it takes another function as an argument.

let arr = [1,2,3,4,5];

arr.forEach(function printVal(val) { //Value at each index of the array is passed as an argument to the callback function
    console.log("Array value: " , val);
});

