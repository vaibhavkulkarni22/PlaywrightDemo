
// Objects in JavaScript
// In JavaScript, objects are collections of key-value pairs. 
// They can hold any type of data, including other objects and functions. 
// Objects are created using curly braces {}.


const student = {
    fullName: "John Doe",
    age: 20,
    grade: "A",
    email: "john.doe@example.com"
};  
student ["age"] = 21; // We can also update the value of a property using bracket notation. In this case, we are updating the age of the student to 21.

const product = {
    tite : "Ball Pen",
    rating: 4,
    offer: 5,
    price: 270
};
product.price = 250; // We can also update the value of a property using dot notation. In this case, we are updating the price of the product to 250.

console.log(typeof product);