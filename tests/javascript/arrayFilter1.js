//Question: We are given array of students. Filter out of the marks of students that scored 90+

let marks = [90,93,85,88,92];

let filteredMarks = marks.filter(mark => mark >= 90);
console.log("Filtered Marks (>= 90): " + filteredMarks);

let totalMarks = marks.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
console.log("Total Marks: " + totalMarks);

let averageMarks = totalMarks / marks.length;
console.log("Average Marks: " + averageMarks);


// shortest way to calculate greater than 90 marks using filter method
let toppers = marks.filter((val) => {
    return val > 90;
});
console.log("Topper Marks: " + toppers);