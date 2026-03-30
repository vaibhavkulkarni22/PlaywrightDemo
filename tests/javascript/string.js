let string = "Vaibhav Kulkarni";

let count = string.length;
console.log(string + " has " + count + " characters." );

console.log(string.toUpperCase());
console.log(string.toLowerCase());

let substring = string.substring(0, 7);
console.log("Substring: " + substring);

let replacedString = string.replace("Vaibhav", "V");
console.log("Replaced String: " + replacedString);

let index = string.indexOf("Kulkarni");
console.log("Index of 'Kulkarni': " + index);

let lastIndex = string.lastIndexOf("a");
console.log("Last Index of 'a': " + lastIndex);

let trimmedString = string.trim();
console.log("Trimmed String: " + trimmedString);

let splitString = string.split(" ");
console.log("Split String: " + splitString);

let joinedString = splitString.join("-");
console.log("Joined String: " + joinedString);

let obj = {
    item : "Pen",
    price : 10,
};

console.log(`The price of ${obj.item} is '${obj.price +2}' rupees.`);
