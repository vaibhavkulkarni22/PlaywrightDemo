// Creat a function using "function" keyword that takes a string as an argument & returns the number of vowels in the string.

function countVowels(str) {
    let count = 0;
    const vowels = "aeiouAEIOU";
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }       
    }
    return count;
}

countVowels("Vaibhav Kulkarni");

let inputString = "this is really crazy";
let vowelCount = countVowels(inputString);
console.log(`The number of vowels in the string "${inputString}" is: ${vowelCount}`);
