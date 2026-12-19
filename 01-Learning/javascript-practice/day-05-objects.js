
/* =================================
   EXERCISE 1: Developer Object
================================= */

const developer = {
    name: "Rishika",
    university: "Chitkara University",
    degree: "B.E. CSE (AI & ML)",
    language: "Java",
    currentlyLearning: true
};

// Access using dot notation
console.log("Using Dot Notation:");
console.log(developer.name);
console.log(developer.university);
console.log(developer.degree);
console.log(developer.language);
console.log(developer.currentlyLearning);

// Access using bracket notation
console.log("\nUsing Bracket Notation:");
console.log(developer["name"]);
console.log(developer["university"]);
console.log(developer["degree"]);
console.log(developer["language"]);
console.log(developer["currentlyLearning"]);


/* =================================
   EXERCISE 2: Update Profile
================================= */

// Add a new property
developer.github = "Rishika-star";

// Update programming language
developer.language = "JavaScript";

// Delete one property
delete developer.degree;

// Print updated object
console.log("\nUpdated Developer Profile:");
console.log(developer);


/* =================================
   EXERCISE 3: Array of Objects
================================= */

const projects = [
    {
        name: "DSA Visualizer",
        technology: "React",
        completed: true
    },
    {
        name: "AI Chat Application",
        technology: "React + Gemini API",
        completed: true
    },
    {
        name: "Enchanted Portfolio",
        technology: "React + Three.js",
        completed: false
    }
];

// Print every project name
console.log("\nPortfolio Projects:");

projects.forEach(project => {
    console.log(project.name);
});


/* =================================
   EXERCISE 4: Object Destructuring
================================= */

const developerInfo = {
    name: "Rishika",
    university: "Chitkara University",
    language: "Java"
};

// Extract name and language
const { name, language } = developerInfo;

console.log("\nObject Destructuring:");
console.log("Name:", name);
console.log("Language:", language);


/* =================================
   EXERCISE 5: Spread Operator
================================= */

const frontendSkills = ["HTML", "CSS", "JavaScript"];
const backendSkills = ["Java", "Python"];

// Combine both arrays
const allSkills = [...frontendSkills, ...backendSkills];

console.log("\nAll Skills:");
console.log(allSkills);


/* =================================
   EXERCISE 6: Rest Operator
================================= */

function calculateTotal(...scores) {

    let total = 0;

    for (let score of scores) {
        total += score;
    }

    return total;
}

const result = calculateTotal(10, 20, 30, 40);

console.log("\nTotal Score:", result);
