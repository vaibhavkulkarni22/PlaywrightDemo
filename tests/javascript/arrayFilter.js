// Filter is method which creates a new array with all elements that pass the test implemented by the provided function.
// It does not modify the original array.

let num = [2,6,4,5,8,7,9];
let filteredNum = num.filter((val) => {
    return val % 2 === 0; // we can pass any condition here, in this case we are checking for even numbers
});
console.log(filteredNum);

// Another way to write the above code using arrow function with implicit return
let filteredNum2 = num.filter(val => val % 2 === 0); // we can pass any condition here, in this case we are checking for even numbers
console.log(filteredNum2);