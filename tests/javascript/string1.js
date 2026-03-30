let fullName = prompt("Please enter your full name: ");

console.log("Your full name is: " + fullName);

// 1st way

// let lowerCaseName = fullName.toLowerCase();
// let count = lowerCaseName.length;
// let removeSpacesName = lowerCaseName.replace(/\s/g, '');
// console.log(`@${removeSpacesName}${count}`);

// 2nd way

let username = "@" + fullName.toLowerCase().replace(/\s/g, '') + fullName.length;
console.log(username);