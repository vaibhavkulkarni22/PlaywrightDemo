// Splice method is used to add/remove items to/from an array, and returns the removed item(s).
// It changes the original array.
// Unshift method is used to add one or more elements to the beginning of an array and returns the new length of the array. 
// It changes the original array.
// Shift method is used to remove the first element from an array and returns that removed element.
// It changes the original array.
//push method is used to add one or more elements to the end of an array and returns the new length of the array.
// It changes the original array.

/*
Question: Create an array to store companies -> "Bloomberg", "Microsft", "Uber", "Google", "IBM", "Netflix"
a. Remove the first company from the array
b. Remove Uber and add Ola
c. Add Amazon at the end of the array
*/

let companies = ["Bloomberg", "Microsoft", "Uber", "Google", "IBM", "Netflix"];

console.log("Original array of companies: " + companies);

// a. Remove the first company from the array
companies.shift();
console.log("After removing the first company: " + companies);

// b. Remove Uber and add Ola

companies.splice(companies.indexOf("Uber"), 1, "Ola");
console.log("After removing Uber and adding Ola: " + companies);

// c. Add Amazon at the end of the array
companies.push("Amazon");
console.log("After adding Amazon at the end of the array: " + companies);