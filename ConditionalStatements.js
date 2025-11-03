//1. Check if a number is positive, negative, or zero.

// let num = 5;
// if(num > 0){
//     console.log("num is positive");
// }else if(num<0){
//     console.log("num is negative");
// }else if(num === 0){
//     console.log("num is zero");
// }else{
//    console.log("plz enter the correct num");
// }


// 2.Check if a number is even or odd.

// let num = 5;
// if(num % 2 === 0){
//     console.log("num is even");
// }else{
//     console.log("num is odd");
// }



// 3.Find the largest of two numbers.

// let a = 6;
// let b = 5;
// if(a>b){
//     console.log("a is largest of b");
// }else{
//     console.log("b is largest of a");
// }




// 4.Find the largest of three numbers.

// let a = 10;
// let b = 12;
// let c = 9;
// if(a>b && a>c){
//     console.log("a is largets of 3");
// } else if(b>c){
//     console.log("b is largest of 3");
// }else{
//     console.log("c is largest of 3");
// }




// 5.Check if a person is eligible to vote (age ≥ 18).

// let age = 18;
// if(age >= 18){
//     console.log("eligable for vote");
// }else{
//     console.log("not eligable for vole");
// }




// 6.Check if a year is a leap year.

// let year = 2025;

// if(year % 400 === 0 || (year%4 ===0 && year % 100 !== 0 ) ){
//     console.log("year is leap");
// }else{
//     console.log("not leap year");
// }




// 7.Check if a character is a vowel or consonant.

// let char = "A";

// if(char == "A" || char == "a" || char == "e" || char == "E" || char == "I" || char == "i" || char == "o" || char == "O" || char =="u" || char == "U"){
//     console.log("char is vowel");
// }else{
//     console.log(" char is consonant");
// }


// let char2 = "b";
// char2 = char2.toLowerCase();

// if("aeiou".includes(char2)){
//     console.log("char2 is vowel");
// }else{
//     console.log("char2 is consonant");
// }




// 8.Check if a number is divisible by 5 and 11.

// let num = 55;
// if(num%5 === 0 && num%11 === 0){
//     console.log("num is divisable by 5 and 11");
// }else{
//     console.log("num is not divisable by 5 and 11 ");
// }



// 9.Check if a character is uppercase, lowercase, digit, or special character.

// let char  = "1";
// if(char >= "A" && char <= "Z"){
//     console.log("Char is uppercase");
// }else if(char >= "a" && char <= "z"){
//     console.log("char is lowercase");
// }else if(char >= "0" && char <= "9"){
//     console.log("char is digit");
// }else{
//     console.log("special char");
// }


// 10.Find the absolute value of a number (without using Math.abs()).


// let value = -50;
// if(value < 0){
//     value = value*-1;
// }
// console.log(value);


// 11.Check if three sides form a valid triangle.

// let a = 40;
// let b = 30;
// let c = 20;
// if(a+b > c && b+c > a && a+c > b){
//     console.log("valid triangle");
// }else{
//     console.log("non valid triangle");
// }

// 12.Find the type of triangle (equilateral, isosceles, scalene).

//Equilateral a=b=c
//isosceles a=b or b=c or a=c
//scalene a!=b!=c
// let a = 5;
// let b = 6;
// let c = 5;
// if(a === b && b === c && a === c ){
//     console.log("Equilateral Triangle");
// }else if(a === b || b === c || c === a){
//     console.log("Isosceles Trinangle");
// }else{
//     console.log("Scalene Trinangle");
// }





// 13.Calculate grade based on marks (use if-else ladder).

// let marks = 35;
// if(marks > 90){
//     console.log("grade A");
// }else if(marks >80){
//     console.log("grade B");
// }else if(marks > 60){
//     console.log("grade C");
// }else if(marks > 40){
//     console.log("grade D");
// }else{
//     console.log("bhai fail ho gya hai ");
// }



// 14.Check if a year is century leap year.

// let year = 2000;
// if(year % 400 === 0 || (year % 100 !== 0 && year % 4 ===0) ){
//     if(year % 400 === 0){
//         console.log("century leap year");
//     }
//     else{
//         console.log("not century leap year");
//     }
// }else{
//     console.log("not leap year");
// }




// 15.Write a calculator using if-else (add, sub, mul, div).

// let a = 5;
// let b = 6;
// let operator = "+";
// if(operator === "*"){
//     console.log(`a * b = ${a * b}`);
// }else if(operator === "-"){
//     console.log(`a - b = ${a - b}`);
// }else if(operator === "+"){
//     console.log(`a + b = ${a + b}`);
// }else if(operator === "/"){
//     console.log(`a / b = ${a / b}`);
// }else{
//     console.log("bhai opretor to shi dal");
// }




// 16.Compare two strings and print which one is lexicographically larger.
// let str1 = "chetan";
// let str2 = "harsh";
// if(str1 > str2){
//     console.log("str1 is lexicographically larger");
// }else if(str1 < str2){
//     console.log("str2 is lexicographically larger");
// }else{
//     console.log("bhai dono equal hai ");
// }



// 17.Check if a character is alphabet or not.

// let char = "-";
// if((char >= "a" && char <= "z") || (char >= "A" && char <= "Z")){
//     console.log("charcter is alphabet");
// }else{
//     console.log("charcter is not alphabet");
// }




// 18.Check if a number is within a given range.

// let start = 1;
// let end = 40
// let num = 49
// if(num >= start && num <= end){
//     console.log("num is in range");
// }else{
//     console.log("num is not in rnage");
// }





// Check if a number is a multiple of both 3 and 7.

// let num = 21;
// if(num%3 === 0 && num %7 === 0){
//     console.log("num multiple of both 3 and 7");
// }else{
//     console.log("num is not multiple of both 3 and 7");
// }



// 20.Check if a number is a perfect square or not.


// let num = 5;
// let sqrt = Math.sqrt(num);
// if(sqrt == Math.floor(sqrt)){
//     console.log("perfect square");
// }else{
//     console.log("not perfect suare");
// }
