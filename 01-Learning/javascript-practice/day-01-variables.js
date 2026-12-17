
const developerName = "Rishika";//SCOPE-block, Can't be reassigned
let currentTechnology = "JavaScript";//SCOPE-block, Can be reassigned
let completedProjects = 2;
let isLearning = true;

console.log("Developer:", developerName);
console.log("Learning:", currentTechnology);
console.log("Projects:", completedProjects);
console.log("Currently Learning:", isLearning);

currentTechnology = "React";

console.log("Next Technology:", currentTechnology);
