let foodItem = ["Apple", "Banana", "Carrot", "Doughnut", "Eggplant"];
let foofGrains = ["Rice", "Wheat", "Oats", "Barley", "Corn"];

foodItem.push("Fish"); // Add a new food item to the end of the array
foodItem.unshift("Grapes"); // Add a new food item to the beginning of the array
console.log("Updated food items: " + foodItem); // Print the updated food items
let deletedItem = foodItem.pop(); // Remove the last item from the array and store it in a variable

console.log("Deleted item: " + deletedItem); // Print the deleted item
console.log("Updated food items: " + foodItem); // Print the updated food items after deletion



console.log(foodItem); // Sort the food items in alphabetical order
foodItem.sort(); // Reverse the order of the food items
console.log("Reversed food items: " + foodItem); // Print the reversed food items
console.log(foofGrains); // Sort the food grains in alphabetical order
foofGrains.sort(); // Reverse the order of the food grains
console.log("Reversed food grains: " + foofGrains); // Print the reversed food grains
let allFoodItems = foodItem.concat(foofGrains); // Combine the food items and food grains into a single array
console.log("All food items: " + allFoodItems.toString()); // Print the combined array of all food items as a string

// slice the combined array to get a subarray of food items from index 2 to 5
let subArray = allFoodItems.slice(2, 6);
console.log("Subarray of food items from index 2 to 5: " + subArray); // Print the subarray of food items

// splice the combined array to remove 3 items starting from index 4 and add new food items "Mango" and "Pineapple"
allFoodItems.splice(4, 3, "Mango", "Pineapple");
console.log("Updated all food items after splicing: " + allFoodItems); // Print the updated array of all food items after splicing
