console.log("Welcome to JavaScript");

let studentName = "Yashfiya Shaikh";
let rollNumber = "SCFU125080";
let branch = "B. Tech CSE";
let city = "Solapur";

console.log("Name:", studentName);
console.log("Roll Number:", rollNumber);
console.log("Branch:", branch);
console.log("City:", city);

let marks = 50;
console.log("Marks:", marks);
marks = 75;
console.log("Updated Marks:", marks);

const collegeName = "MIT Vishwaprayag University";
console.log("College Name:", collegeName);

try {
    collegeName = "Another College";
} catch (error) {
    console.error(error);
}

var fruit = "Mango";
console.log("var first value:", fruit);
var fruit = "Apple";
console.log("var after redeclaration:", fruit);

let colour = "Blue";
console.log("let first value:", colour);

try {
    eval('let sample = "One"; let sample = "Two";');
} catch (error) {
    console.error(error);
}

let x;
console.log("Initial value of x:", x);
x = "Hello";
console.log("Updated value of x:", x);

let a = "Mango";
let b = "Apple";
console.log("Before swapping:", a, b);

let temp = a;
a = b;
b = temp;

console.log("After swapping:", a, b);

let count = 0;
console.log("Count:", count);
count = 1;
console.log("Count:", count);
count = 2;
console.log("Count:", count);
count = 3;
console.log("Count:", count);

let price = 100;
const correctedCity = "Solapur";
let correctedName = "Riya";
correctedName = "Asha";

console.log("Price:", price);
console.log("City:", correctedCity);
console.log("Name:", correctedName);

const cardName = "Yashfiya Shaikh";
let age = "18 years";
const course = "B.Tech Computer Science and Engineering";
const college = "MIT Vishwaprayag University";

console.log("STUDENT CARD");
console.log("Name: " + cardName);
console.log("Age: " + age);
console.log("Course: " + course);
console.log("College: " + college);
