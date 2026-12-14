let studentName = "Rahul";
console.log("Identifier:", studentName);
let age = 20;
console.log("Keyword example:", age);
let number = 100;
let message = "Hello JavaScript";
let isStudent = true;
console.log("Number Literal:", number);
console.log("String Literal:", message);
console.log("Boolean Literal:", isStudent);
let a = 10;
let b = 5;
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
let fruits = ["Apple", "Banana", "Mango"];
console.log("Separators example:", fruits);
console.log("===== VARIABLES =====");
var x = 10;
console.log("Initial var:", x);
var x = 20;
console.log("Redeclared var:", x);
x = 30;
console.log("Reassigned var:", x);
let y = 40;
console.log("Initial let:", y);
y = 50;
console.log("Reassigned let:", y);
const z = 60;
console.log("Const value:", z);
if (true) {
    var varScope = "Var is function scoped";
    let letScope = "Let is block scoped";
    const constScope = "Const is block scoped";

    console.log(varScope);
    console.log(letScope);
    console.log(constScope);
}
console.log("Var outside block:", varScope);
console.log("===== HOISTING =====");
console.log("Var before declaration:", hoistedv);
var hoistedv = 100;
console.log("Var after declaration:", hoistedv);
let hoistedl = 200;
console.log("Let after declaration:", hoistedl);
const hoistedc = 300;
console.log("Const after declaration:", hoistedc);
console.log("===== DATA TYPES =====");
let num = 123;
console.log("Number:", num, typeof num);
let str = "JavaScript";
console.log("String:", str, typeof str);
let bool = true;
console.log("Boolean:", bool, typeof bool);
let undef;
console.log("Undefined:", undef, typeof undef);
let emptyValue = null;
console.log("Null:", emptyValue, typeof emptyValue);
let bigNumber = 12345678901234567890n;
console.log("BigInt:", bigNumber, typeof bigNumber);
let uniqueId = Symbol("id");
console.log("Symbol:", uniqueId, typeof uniqueId);
let student = {
    name: "Rahul",
    age: 20,
    course: "JavaScript"
};
console.log("Object:", student, typeof student);
console.log("===== ARRAY FUNCTIONS =====");
let students = [
    "Rahul",
    "Priya",
    "Amit",
    "Sneha",
    "Kiran",
    "Anjali",
    "Vijay",
    "Pooja",
    "Arjun",
    "Meena"
];

console.log("Original Array:", students);

students.push("Ravi");
console.log("After push():", students);

students.pop();
console.log("After pop():", students);

students.shift();
console.log("After shift():", students);

students.unshift("Suresh");
console.log("After unshift():", students);

let slicedStudents = students.slice(1, 4);
console.log("slice():", slicedStudents);

students.splice(2, 1, "Kavya");
console.log("After splice():", students);

console.log("indexOf Priya:", students.indexOf("Priya"));

console.log("includes Amit:", students.includes("Amit"));

let studentNames = students.join(", ");
console.log("join():", studentNames);

let extraStudents = ["Ramesh", "Divya"];

let allStudents = students.concat(extraStudents);
console.log("concat():", allStudents);

let reversedStudents = [...students].reverse();
console.log("reverse():", reversedStudents);

let sortedStudents = [...students].sort();
console.log("sort():", sortedStudents);

console.log("forEach():");
students.forEach(function(name) {
    console.log(name);
});

let upperCaseNames = students.map(function(name) {
    return name.toUpperCase();
});
console.log("map():", upperCaseNames);

let longNames = students.filter(function(name) {
    return name.length > 5;
});
console.log("filter():", longNames);

let foundStudent = students.find(function(name) {
    return name.startsWith("A");
});
console.log("find():", foundStudent);

