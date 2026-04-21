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

// a. shift method is used to remove the first element from an array and returns that removed element.
// It changes the original array.
companies.shift();
console.log("After removing the first company: " + companies);

// b. splice method is used to add/remove items to/from an array, and returns the removed item(s).
// It changes the original array.

companies.splice(companies.indexOf("Uber"), 1, "Ola");
console.log("After removing Uber and adding Ola: " + companies);

// c. unshift method is used to add one or more elements to the beginning of an array and returns the new length of the array.
// It changes the original array.
companies.unshift("Apple");
console.log("After adding Apple at the beginning of the array: " + companies);

// d. pop method is used to remove the last element from an array and returns that removed element.
// It changes the original array.
companies.pop();
console.log("After removing the last company from the array: " + companies);

// e. push method is used to add one or more elements to the end of an array and returns the new length of the array.
// It changes the original array.
companies.push("Amazon", "Facebook");
console.log("After adding Amazon and Facebook at the end of the array: " + companies);

// d. filter method is used to create a new array with all elements that pass the test implemented by the provided function.
// It does not modify the original array.
let filteredCompanies = companies.filter(company => company.length > 5);
console.log("Companies with name length greater than 5: " + filteredCompanies);
