// Arithmetic operators
let a = 20;
let b = 5;
let x = 4;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a + 9);
console.log(a % b);
console.log( a += 5);
console.log( x++ );
console.log(x);

//Comparison Operators
let number = 15;

console.log(number>18);
console.log(number<18);
console.log(number>=18);
console.log(number<=18);
console.log(number === 18);
console.log(number !== 18);

//voting checker
const age = Number(prompt("Enter your age:"));

if (age >= 18){
    console.log("You can vote.");
}
else {
    console.log("You are too young to vote.");
}

// Grade program
const score = Number(prompt("Enter your score:"));
if (score >= 70){
    console.log("Grade A");
}

else if (score >= 60){
    console.log("Grade B");
}

else if (score >= 50){
    console.log("Grade C");
}

else if (score >= 40){
    console.log("Grade D");
}

else{
    console.log("Grade F");
}


let username = Number(prompt("Enter Username:"));
let password = Number(prompt("Enter Password"));

if (username == "muhammed" && password == 1234){
    console.log("Welcome");
} else{
    console.log( "Invalid username or password");
}