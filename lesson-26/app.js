//DOM - Document Object Model

document.body.style.backgroundColor = "#f4f4f4f4";

// (prepend(), append(), appendChild()

// let, const

const body = document.body;


// let div = document.createElement("div")

// div.style.width =   "300px";
// div.style.height = "300px";
// div.style.border = "5px solid black";
// div.style.

let Container = document.createElement("div");
Container.classList.add("container");

Container.style.width =  "1240";
Container.style.height ="auto";
Container.style.border ="2px solid black";
Container.style.marginInline = "auto";

body.prepend(Container);

let block = document.createElement("div");
block.classList.app("block")
 
block.style.width = "300px";
block.style.height = "300px";
block.style.backgroundColor = "red";

let content = document.createElement("div");

content.classList.app("content");
content.style.width = "300px";
content.style.height = "300px";
content.style.backgroundColor = "red";

Container. appendChild(block, content);