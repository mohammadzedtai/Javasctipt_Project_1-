console.log("        ")
console.log("|------Question-1------|")
let radius = 7;
let area = Math.PI * radius * radius;
console.log("Area of the circle:", area);
console.log("        ")


console.log("|------Question-2------|")
let z = 10 ;
let e = 20 ;
let d = 5;
let result = (z * e) / d + (e - z);
console.log("Result of expression:", result);
console.log("        ")


console.log("|------Question-3------|")
let x = 5, y = 10;
x += 2;       
y *= x;    
console.log("New value of x:", x);
console.log("New value of y:", y);
console.log("          ")


console.log("|------Question-4------|")

let num = 10;
num += 15;
console.log("Adding 15:", num);
num -= 5;
console.log("Subtracting 5:", num);
num *= 3;
console.log("Multiplying by 3:", num);
num /= 2;
console.log("Dividing by 2:", num);
console.log("     ")


console.log("|------Question-5------|")
let score1 = 85, score2 = 90;
console.log("Both scores > 80:", score1 > 80 && score2 > 80);

console.log("     ")


console.log("|------Question-6------|")
let str1 = "apple", str2 = "banana";
console.log('"apple" < "banana":', str1 < str2);
console.log("       ")

console.log("|------Question-7------|")
let age = 25;
let hasDrivingLicense = true;
let canDrive = age >= 18 && hasDrivingLicense;
console.log("Eligible to drive:", canDrive);
console.log("     ")


console.log("|------Question-8------|")
let number = 45;
let condition = (number >= 10 && number <= 50) || (number % 5 === 0);
console.log("Condition true:", condition);
console.log("     ")


console.log("|------Question-9------|")
let strNum = "123.45";
let converted = Number(strNum) + 10;
console.log("Converted and added result:", converted);
console.log("     ")


console.log("|------Question-10------|")
let boolVal = true;
let boolString = String(boolVal) + " is the value";
console.log(boolString);
console.log("   ")


console.log("|-----Question-11------|")
let a = 15
let b = 3
let result2 = a * b
console.log("Your answer is:",result2)
console.log("   ")


console.log("|------Question-12------|")
let a1 = 5
let b1 = 10
let sum = a1 + b1
console.log("a =", a1)
console.log("b =", b1)
console.log("sum =", sum)
console.log("   ")


console.log("|------Question-13------|")
let numCheck = 10;
if (numCheck > 0) {
  console.log("The number is positive");
}
console.log("   ")


console.log("|------Question-14------|")
let temperature = 30;
if (temperature > 25) {
  console.log("It's a hot day");
}
console.log("   ")


console.log("|------Question-15------|")
let numberCheck = 9;
if (numberCheck > 0) {
  console.log("Positive");
} else if (numberCheck < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}
console.log("    ")


console.log("|------Question-16------|")
let score = 75;
if (score >= 90) {
  console.log("Grade: A");
} else if (score >= 80) {
  console.log("Grade: B");
} else if (score >= 70) {
  console.log("Grade: C");
} else {
  console.log("Grade: D");
}
console.log("    ")


console.log("|------Question-17------|")
let Number1 = 12;
let EvenOdd = (Number1 % 2 === 0) && (Number1 > 10);
console.log("Number is even and greater than 10:", EvenOdd);
console.log("    ")


console.log("|------Question-18------|")
let marks = 78;
let resultText = (marks >= 75) ? "Passed" : "Failed";
console.log("Result:", resultText);
console.log("    ")


console.log("|------Question-19------|")
let num1 = 8, num2 = 3;
num1 += 1;
let isMultiple = num1 % num2 === 0;
console.log("Is num1 multiple of num2 after incrementing?", isMultiple);
console.log("    ")


console.log("|------Question-20------|")
let ageCheck = 35;
if (ageCheck < 18 || ageCheck > 60) {
  console.log("Not eligible");
} else {
  console.log("Eligible");
}
