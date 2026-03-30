// Write  a code which can give grades to students according to their score. The grading system is as follows:
// Score 90-100: Grade A
// Score 70-79: Grade B
// Score 60-69: Grade C
// Score 50-59 : Grade D
// Score below 50: Grade F

let score = prompt("Enter the student's score: ");
let grade;

if (score >= 90 && score <= 100) {
    grade = "A";
} else if (score >= 70 && score <= 89) {
    grade = "B";
} else if (score >= 60 && score <= 69) {
    grade = "C";
} else if (score >= 50 && score <= 59) {
    grade = "D";
} else if (score >= 0 && score <= 49) {
    grade = "F";
} 
console.log("According to your score, your grade is: " + grade);


