// string number boolean
let name1 = "John Doe";
let age = 30;
let isStudent = true;

let surname = "Jane Smith"; //can be edit value of variable
const pi = 3.14; //constant variable cannot be reassigned
var city = "New York"; //var is function scoped and can be redeclared not famous rn
console.log("Name:", name1);
console.log("Age:", age);
console.log("Is Student:", isStudent);
console.log("Pi:", pi);
console.log("Data:", name1 + " " + surname + " " + age + " " + isStudent + " " + pi + " " + city);
/**
 * Arithmetic Operators
 * + addition
 * - subtraction
 * * multiplication
 * / division
 * % modulus
 */

let a =5
let b = 10
let sum = a + b
console.log("Addition:", sum);

//If condition
/**if (...) {
    Statement
    }*/

let num1 =100
let num2=10

if (num1 < num2) {
    console.log("num1 less than num2");

}else if (num1 == num2) {
    console.log("num1 equals num2");
}else {
    console.log("num1 greater than num2");
}

let score=85;
if (score >= 90) {
    console.log("Grade: A");
}else if (score >= 80) {
    console.log("Grade: B");
}else if (score>=70){
    console.log("Grade:B+");
}else if (score>=60){
    console.log("Grade: ")
}
