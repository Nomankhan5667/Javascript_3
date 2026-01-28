// script.js

let a = 20;
let b = 6;

// Addition
console.log("(a + b)=", a + b);

// Subtraction
console.log("(a - b)=", a - b);

// Multiplication
console.log("(a * b)=", a * b);

// Division
console.log("(a / b)=", a / b);

// Modulus
console.log("(a % b)=", a % b);


// Step 3


let x = 10;

console.log("Initial value:", x); 

x += 5;
console.log("After += 5:", x);     

x -= 3;
console.log("After -= 3:", x);      

x *= 2;
console.log("After *= 2:", x);      

x /= 4;
console.log("After /= 4:", x);      

// Step 4


let c = 10;
let d = "10";

console.log("a == b:", a == b);       // true 
console.log("a === b:", a === b);     // false 
console.log("a != b:", a != b);       // false 
console.log("a > b:", a > b);         // false 
console.log("a < b:", a < b);         // false 
console.log("a >= b:", a >= b);       // true 
console.log("a <= b:", a <= b);       // true 

// Step 5

// Example 1: Total price
let price = 50;
let quantity = 4;
let totalPrice = price * quantity;
console.log("Total Price:", totalPrice); // 200

// Example 2: Final score
let marks1 = 85;
let marks2 = 90;
let marks3 = 78;
let finalScore = marks1 + marks2 + marks3;
console.log("Final Score:", finalScore); // 253

// Example 3: Average score
let averageScore = finalScore / 3;
console.log("Average Score:", averageScore); // 84.33

// Example 4: Discounted price
let discount = 20; // in currency
let discountedPrice = totalPrice - discount;
console.log("Discounted Price:", discountedPrice); // 180

// Example 5: Incrementing quantity
quantity += 2; // adding 2 more items
console.log("Updated Quantity:", quantity); // 6



// Step 6

let num = 10;
let str = "10";

// Using Equal to (==)
console.log('"10" == 10:', str == num); 


// Using Strict Equal to (===)
console.log('"10" === 10:', str === num); 


// Using Not Equal (!=)
console.log('"10" != 10:', str != num); 


// Using Strict Not Equal (!==)
console.log('"10" !== 10:', str !== num);