// SELECT ELEMENTS
const heading = document.querySelector("h1");
const paragraph = document.querySelector("p");
const myButton = document.querySelector("button");
const list = document.querySelector("ul");
const image = document.querySelector("img");

//MAKING CHANGES TO THE SELECTED ELEMENTS
heading.textContent = "New title";
paragraph.textContent = "I made a change to the paragraph in the webpage.";
myButton.textContent = "Dont click";

//CHANGING A STYLE DIRECTLY
//heading.style.color = "teal";

//ADDING A STYLE CLASS
heading.classList.add("highlight");

//TO SWITCH THE CLASS ON AND OFF
heading.classList.toggle("highlight") //OFF AND ON SWITCH
heading.classList.toggle("highlight")
heading.classList.remove("highlight") // TAKES IT AWAY COMPLETELY

//TO CHANGE AN ATTRIBUTE
//For an image file
image.src="darkhorse.jpg"

// For image link
//link.setAttribute("href","link")

//TO CREATE A NEW ELEMENT
const item1 = document.createElement("li");
const item2 = document.createElement("li");
const item3 = document.createElement("li");

item1.textContent = "A new list item";
item2.textContent = "A car";
item3.textContent = "A bag";
list.append(item1)
list.append(item2)
list.append(item3)
// TO CREATE A MOOD CHANGER
heading.textContent = "I'm feeling calm today";
document.body.style.backgroundColor = "lightblue"