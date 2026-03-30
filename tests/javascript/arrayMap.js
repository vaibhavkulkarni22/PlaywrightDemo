// Map is a method that creates a new array by applying a function to each element of the original array. 
// It does not modify the original array.
let num = [2,5,4,7,8];

let newArr = num.map((val) => {
    return val * val;
});
console.log(newArr);

// Another way to write the above code using arrow function with implicit return
let newArr2 = num.map(val => val * val);
console.log(newArr2);