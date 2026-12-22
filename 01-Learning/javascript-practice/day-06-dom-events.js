
/* =================================
   EXERCISE 1: Change Heading Text
================================= */

const heading = document.querySelector("#heading");

const changeBtn = document.querySelector("#changeBtn");

changeBtn.addEventListener("click", () => {
    heading.textContent = "Welcome to My Enchanted Castle!";
});


/* =================================
   EXERCISE 2: Change Heading Color
================================= */

const colorBtn = document.querySelector("#colorBtn");

colorBtn.addEventListener("click", () => {
    heading.style.color = "blue";
});


/* =================================
   EXERCISE 3: Toggle CSS Class
================================= */

const toggleBtn = document.querySelector("#toggleBtn");

toggleBtn.addEventListener("click", () => {
    heading.classList.toggle("active");
});


/* =================================
   EXERCISE 4: Create Paragraph
================================= */

const addBtn = document.querySelector("#addBtn");

let newParagraph = null;

addBtn.addEventListener("click", () => {

    if (newParagraph === null) {
        newParagraph = document.createElement("p");

        newParagraph.textContent =
            "Welcome! Explore my magical portfolio.";

        document.body.appendChild(newParagraph);
    }

});


/* =================================
   EXERCISE 5: Remove Paragraph
================================= */

const removeBtn = document.querySelector("#removeBtn");

removeBtn.addEventListener("click", () => {

    if (newParagraph !== null) {
        newParagraph.remove();
        newParagraph = null;
    }

});
