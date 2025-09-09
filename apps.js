// ---------------------------------------------------------------------

// Chapter # 09, 10 & 11 start

// ---------------------------------------------------------------------

//-------------------
//
// Q1. Code is Working
// -----------------------------------

// var cityName = prompt("Enter City Name");

// if (cityName >= "karachi") {
//   console.log("Welcome to KARACHI");
// } else {
//   console.log("Sorry");
// }
// ---------------------------------------------------------------------

// Q2. Code is Working
// -----------------------------------

// var male = prompt("Please Enter Gender");

// if (male >= "Male") {
//   console.log("Good Morning Sir");
// } else if (male >= "Female") {
//   console.log("Good Morning Ma'am");
// } else {
//   console.log("Good Nightttttttt");
// }
// ---------------------------------------------------------------------

// Q3. Code is Working
// -----------------------------------

// var color = prompt("Enter Traffic Color");

// if (color >= "red") {
//   document.write("Must Stop");
// } else if (color >= "green") {
//   document.write("Move now");
// } else if (color >= "yellow") {
//   document.write("Ready to move");
// } else {
//   document.write("STOPPPPP");
// }
// ---------------------------------------------------------------------

// Q4.  Code is Working
// -----------------------------------

// var remFuel = +prompt("Please enter remaining fuel");

// if (remFuel < 0.25) {
//   alert("Please refill the fuel in your car");
// } else {
//   alert("Feel free to go");
// }
// ---------------------------------------------------------------------

//Q5.  Code is Working
// -----------------------------------

// a. (Code is Working)
// -----------------------------------

// var a = 4;

// if (++a === 5) {
//   alert("given condition for variable a is true ");
// }
// ---------------------------------------------------------------------

// b. (Not Working)
// -----------------------------------

// var b = 82;

// if (b++ === 83) {
//   alert("given condition for variable b is true ");
// }
// ---------------------------------------------------------------------

// c. 2 Conditions working
// -----------------------------------

// var c = 12;

// if (c++ === 13) {
//   alert("condition 1 is true");
// }
// if (c === 13) {
//   alert("condition 2 is true");
// }
// if (++c < 14) {
//   alert("condition 3 is true");
// }
// if (c === 14) {
//   alert("condition 4 is true");
// }
// ---------------------------------------------------------------------

// d.
// -----------------------------------

// var materialCost = 20000;
// var labourCost = 2000;
// var totalCost = materialCost + labourCost;

// if (totalCost === materialCost + labourCost) {
//   alert("The cost equals");
// } else {
// }
// ---------------------------------------------------------------------

// e.
// -----------------------------------

// if (true) {
//   alert("True");
// }
// if (false) {
//   alert("False");
// }
// ---------------------------------------------------------------------

// f.
// -----------------------------------

// if ("car" < "cat") {
//   alert("car is smaller than cat");
// }

// ---------------------------------------------------------------------

// Q6. Code is Working
// -----------------------------------

// var subject1 = +prompt("Physics Total Marks");
// var subject2 = +prompt("Maths Total Marks");
// var subject3 = +prompt("Chemistry Total Marks");
// var totalMarks = +prompt("Enter Total Marks");

// var obtMarks = subject1 + subject2 + subject3;

// var percentage = (obtMarks / totalMarks) * 100;

// var grade = "";
// var remarks = "";

// if (percentage >= 80) {
//   Grade = "A-one";
//   remarks = "Excellent";
// } else if (percentage >= 70) {
//   Grade = "A";
//   remarks = "Good";
// } else if (percentage >= 60) {
//   Grade = "B";
//   remarks = "You need to improve";
// } else if (percentage < 60) {
//   Grade = "F";
//   remarks = "Sorry";
// } else {
// }

// document.write("<h1>Marks Sheet</h1> <br><br>");
// document.write("Total Marks : " + totalMarks + "<br>");
// document.write("Marks Obtained : " + obtMarks + "<br>");
// document.write("Percentage : " + percentage + "<br>");
// document.write("Grade : " + Grade + "<br>");
// document.write("Remarks : " + remarks + "<br>");

// ---------------------------------------------------------------------

// Q7. Can't understan how to solve.

// Q8. Code is Working
// -----------------------------------

// var number = +prompt("Enter a number:");

// if (number % 3 === 0) {
//   alert("The number is divisible by 3.");
// } else {
//   alert("The number is not divisible by 3.");
// }
// ---------------------------------------------------------------------

// Q9. Code is Working
// -----------------------------------

// var number = +prompt("Enter a number:");

// if (number % 2 === 0) {
//   alert("The number is Even .");
// } else {
//   alert("The number is Odd.");
// }
// ---------------------------------------------------------------------

// Q10. Code is Working
// -----------------------------------

// var temp = +prompt("Enter Temperature:");

// if (temp >= 40) {
//   document.write("It is too hot outside.");
// } else if (temp >= 30) {
//   document.write("The weather today is Normal");
// } else if (temp >= 20) {
//   document.write("Today's weather is cool ");
// } else if (temp >= 10) {
//   document.write("OMG! Today's weather is so Cool ");
// } else {
// }
// ---------------------------------------------------------------------

// Q11. Code is Working
// -----------------------------------

// var num1 = +prompt("Enter the first number:");
// var num2 = +prompt("Enter the second number:");
// var operator = prompt("Enter the operation (+, -, *, /, %):");

// var result;

// if (operator === "+") {
//   result = num1 + num2;
// } else if (operator === "-") {
//   result = num1 - num2;
// } else if (operator === "*") {
//   result = num1 * num2;
// } else if (operator === "/") {
//   if (num2 !== 0) {
//     result = num1 / num2;
//   } else {
//     result = "Error: Cannot divide by zero";
//   }
// } else if (operator === "%") {
//   if (num2 !== 0) {
//     result = num1 % num2;
//   } else {
//     result = "Error: Cannot perform modulus by zero";
//   }
// } else {
//   result = "Invalid operator entered.";
// }

// document.write("Result:", result);
// ---------------------------------------------------------------------

// ---------------------------------------------------------------------

// Chapter # 09, 10 & 11 End

// ---------------------------------------------------------------------

// ---------------------------------------------------------------------

// Chapter # 12 & 13 Start

// ---------------------------------------------------------------------

// Q1. Code is Working

// -----------------------------------

// var char = prompt("Enter a single character:");

// var ascii = char.charCodeAt(0);

// if (ascii >= 48 && ascii <= 57) {
//   document.write("You entered a Number.");
// } else if (ascii >= 65 && ascii <= 90) {
//   document.write("You entered an Uppercase Letter.");
// } else if (ascii >= 97 && ascii <= 122) {
//   document.write("You entered a Lowercase Letter.");
// } else {
//   document.write("You entered something else.");
// }

// ---------------------------------------------------------------------

// Q2. Code is Working

// -----------------------------------

// var num1 = +prompt("Enter the first number:");
// var num2 = +prompt("Enter the second number:");

// if (num1 > num2) {
//   document.write("The larger number is: " + num1);
// } else if (num2 > num1) {
//   document.write("The larger number is: " + num2);
// } else {
//   document.write("Both numbers are equal.");
// }

// ---------------------------------------------------------------------



// ---------------------------------------------------------------------

// Chapter # 12 & 13 End

// ---------------------------------------------------------------------
