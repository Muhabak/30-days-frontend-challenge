console.log("Day 22 below");

//CREATING AN ARRAY
const  hobbies =["reading","football","movies","reciting quran","coding"];
console.log(hobbies);
console.log(hobbies[0]);
console.log(hobbies[4]);
console.log(hobbies.length);

hobbies.push("swimming");
console.log(hobbies);

hobbies.pop()
console.log(hobbies);

hobbies[1] = "basketball"
console.log(hobbies);

//LOOP
//FOR LOOP
for (let i=1; i<=10; i++){
    console.log(i);
}


for (let i=1; i<=10; i++){
    console.log("5*" + i + "=" + (5*i));
}

for (let hobby of hobbies){
    console.log(hobby)
}

//WHILE LOOP
let countdown=5;
while (countdown > 0){
    console.log(countdown);
    countdown--;
}
console.log("Go!");

//LOOPING THROUGH AN ARRAY OF NUMBERS
const numbers = [2,4,6,8,10];
let total = 0;

for (let number of numbers){
    total=total + number;

}
console.log("Total is: " + total)