// Array is a data structure that can hold multiple values at once. 
// It is a collection of elements, where each element can be of any data type (number, string, boolean, etc.). 
// Arrays are used to store and manipulate lists of data in programming languages like JavaScript.

// In JavaScript, arrays are created using square brackets [] and can hold any type of data. 
// They are zero-indexed, meaning the first element is at index 0, the second at index 1, and so on.

let marks = [85, 92, 78, 96, 88];
console.log(marks);
console.log(marks.length);

let superHeroes = ["Superman", "Batman", "Halk", "Shaktiman", "Ironman"];
console.log(superHeroes);
console.log(superHeroes.length);

// using for loop

for (let i = 0; i < superHeroes.length; i++) {
    console.log(superHeroes[i]);
}

// using for of loop
for (let hero of superHeroes) {
    console.log(hero);
}

// Add a new superhero to the array
superHeroes.push("Spiderman"); // push method is used to add a new element at the end of the array
console.log(superHeroes);

// Remove a superhero from the array
superHeroes.pop(); // pop method is used to remove the last element from the array
console.log(superHeroes);

// Sort the array in alphabetical order
superHeroes.sort(); // sort method is used to sort the elements of the array in alphabetical order. It modifies the original array and returns a reference to the same array.
console.log(superHeroes);

// Reverse the array
superHeroes.reverse(); // reverse method is used to reverse the order of the elements in the array. It modifies the original array and returns a reference to the same array.
console.log(superHeroes);

// 1st way Print average marks of the students using array
let studentMarks = [85, 92, 78, 96, 88];
let totalMarks = 0;
for (let marks of studentMarks) {
    totalMarks += marks;
}
console.log("Total marks: " + totalMarks);
let averageMarks = totalMarks / studentMarks.length;
console.log("1st way:- Average marks: " + averageMarks);

// 2nd way Print average marks of the students using array
let sumMarks = studentMarks.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
let avgMarks = sumMarks / studentMarks.length;
console.log("2nd way:- Average marks: " + avgMarks);

// 3rd way Print average marks of the students using array
let marksArr = [85, 92, 78, 96, 88];
let sum = 0;
for (let val of marksArr) {
    sum += val;
}
let avg = sum / marksArr.length;
console.log("3rd way:- Average marks: " + avg);

// 4th way Print average marks of the students using array
let marksArray = [85, 92, 78, 96, 88];
let total = marksArray.reduce((acc, val) => acc + val, 0);
let average = total / marksArray.length;
console.log("4th way:- Average marks: " + average);

// 5th way Print average marks of the students using array
let marksList = [85, 92, 78, 96, 88];
let sumOfMarks = marksList.reduce((sum, mark) => sum + mark, 0);
let averageMark = sumOfMarks / marksList.length;
console.log("5th way:- Average marks: " + averageMark);

// 6th way Print average marks of the students using array
let marksValues = [85, 92, 78, 96, 88];
let totalValue = marksValues.reduce((total, mark) => total + mark, 0);
let averageValue = totalValue / marksValues.length;
console.log("6th way:- Average marks: " + averageValue);
