console.log("Here we go:")
//FUNCTION
function greet(name){
    console.log("Hello, " + name + "!");
}

greet("Muhammed");
greet("Abdullahi");
//OR
function greetings(name = "Muhammed"){
     return `Hello, ${name}`;

}

console.log(greetings());
console.log(greetings("Abdullah"));
//FUNCTION THAT ADDS
function add(a,b){
    return a + b;
}

let result = add(5,7);
console.log(result);
console.log(add(10,20));

function multiply(a,b){
    return a*b;
}
console.log(multiply(10,10));

//FUNCTION THAT CALCULATES A DISCOUNTED PRICE

function calculateDiscount(price,percent){
    return price - (percent/100 * price);
}

console.log(calculateDiscount(10000,20));

//FUNCTION THAT RETURNS A BOOLEAN EXPRESSION
function isAdult(age){
    return age >= 18;
}

if (isAdult(15)){
    console.log("You are an adult.");
}

else{
    console.log("You are not an adult!");
}
console.log(isAdult(16));
//OR

const isadult = (num) => num >= 18;

console.log(isadult(27));
console.log(isadult(15));

if (isadult(27)){
    console.log("You are an adult.");
}

else{
    console.log("You are not an adult!");
}
//CHECKING FOR ERROR
function showMessage(){
    let secret = "I am inside the function"
    console.log(secret)
}
showMessage();
console.log(secret)