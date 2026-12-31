//SELECTING ELEMENTS
const heading = document.querySelector("h1")
const num1 = document.querySelector("#num1");
//const num2 = document.querySelector("#num2");
//const num3 = document.querySelector("#num3");

const adding = document.querySelector("#adding");
const sub = document.querySelector("#sub");
const reset = document.querySelector("#reset");

//LISTENING FOR A CLICK

let count = 5;

function addOne(){
    count = count + 1;
    num1.textContent = count;
}

function subOne(){
    count = count - 1;
    num1.textContent = count;
}

function resetCount(){
    count = 5;
    num1.textContent = count;
}

adding.addEventListener("click",addOne);
sub.addEventListener("click",subOne);
reset.addEventListener("click",resetCount);

//TO WORK ON INPUT
const name = document.querySelector("#name");
const preview = document.querySelector("#preview");

function showPreview(){
    preview.textContent = "Hello, " + name.value + "!";
}
 name.addEventListener("input", showPreview)

// FORM
const signUpForm = document.querySelector("#signUpForm");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const message = document.querySelector("#message");
const forEmail = document.querySelector("#forEmail");

function handleSignUp(event){
    event.preventDefault();

    const name = username.value.trim();
    const inEmail = forEmail.value.trim();

    /* if (password.value.length < 8){
        message.textContent = "Password must be atleast 8 characters";
        message.style.color = "red"

    } else{
        message.textContent = "Welcome, " + username.value + "!";
        message.style.color = "green";
    }
} */
    
    if (name === "" || !inEmail.includes("@")) {
        message.textContent = "Please enter your name and a valid email.";
        message.style.color = "red"
        message.className = "error";
    } else{
        message.textContent = "Thanks" + name + "! You are signed up.";
        message.style.color = "green"
        message.className = "success";
        signUpForm.reset()
    }
}
signUpForm.addEventListener("submit", handleSignUp)