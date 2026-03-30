let item = [250, 645, 300, 900, 50];

// 1st way using for loop
// let offer = 0.1; // 10% discount

// for (let i=0; i < item.length; i++) {
//     let discountedPrice = item[i] - (item[i] * offer);
//     console.log(`Original price: ${item[i]}, After 10%Offer price: ${discountedPrice}`);
//     console.log("Original prices: " + item);
// }
// console.log("Original prices: " + item);

// 2nd way using for of loop
// let i = 0;
// for (let val of item) {
//     let offer = val / 10; // 10% discount
//     item[i] = val - offer;
//     i++;
//     console.log(`After 10% Offer price: ${item[i]}`);
// }

// 3rd way using map function
// let offer = 0.1; // 10% discount
// let discountedPrices = item.map(price => price - (price * offer));
// console.log("Original prices: " + item);
// console.log("Discounted prices: " + discountedPrices);

// 4th way using forEach function
// let discountedPrices2 = [];
// item.forEach(price => {
//     let discountedPrice = price - (price * offer);
//     discountedPrices2.push(discountedPrice);
// });

// 5th way using for loop with index
// let discountedPrices3 = [];
// for (let i = 0; i < item.length; i++) {
//     let discountedPrice = item[i] - (item[i] * offer);
//     discountedPrices3.push(discountedPrice);
// }
 
for (let i = 0; i < item.length; i++) {
    let offer = item[i] / 10; // 10% discount
    // item[i] = item[i] - offer;
    item[i] -= offer;
    console.log(`After 10% Offer price: ${item[i]}`);
    
}
console.log("Discounted prices: " + item);