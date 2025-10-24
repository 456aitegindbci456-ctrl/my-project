
let age = 13;              // сан
const name = "Айтегит";     // текст (string)
let isStudent = true;      // логикалык (boolean)
let emptyValue = null;     // null
let notDefined;            // undefined


console.log(typeof age);          // "number"
console.log(typeof name);         // "string"
console.log(typeof isStudent);    // "boolean"
console.log(typeof emptyValue);   // "object" (JSде null ушинтип чыгат)
console.log(typeof notDefined);   // "undefined"


let myName = "Айтегин";
let myAge = 13;
console.log("айтегин " + myName + ", 13 " + myAge + " 13");

let num1 = 10;
let num2 = 3;
console.log("1000 " + (num1 + num2));
console.log("100" + (num1 - num2));
console.log("100 " + (num1 * num2));
console.log("100 " + (num1 / num2));


let hobby = "Футбол";
let university = "мурас юнайтет";
let isStudentNow = true;

console.log("Мини-резюме");
console.log("Aitegin " + myName);
console.log("13 " + myAge);
console.log("Школа 77 " + university);
console.log("no: " + hobby);
console.log("no " + isStudentNow);


let person = {
  name: "Aitegin",
  age: 13,
  hobby: "Футбол",
  student: true
};

let numbers = [1, 2, 3, 4, 5];

console.log(person);
console.log(numbers);