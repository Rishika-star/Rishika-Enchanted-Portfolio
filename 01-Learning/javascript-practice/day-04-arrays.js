/*Exercise 1 — Skills array */
const skills = ["Java", "Python", "C++", "JavaScript", "React"];

// First skill
console.log("First skill:", skills[0]);

// Last skill
console.log("Last skill:", skills[skills.length - 1]);

// Total skills
console.log("Total skills:", skills.length);

/*Exercise 2 — Array modifications */
const rooms = ["Great Hall", "Library", "Owl Post"];

// Add a room at the end
rooms.push("Potion Laboratory");

// Remove the first room
rooms.shift();

console.log(rooms);

/*Exercise 3 — map() */
const numbers = [2, 4, 6, 8, 10];

const squares = numbers.map(number => number * number);

console.log(squares);

/*Exercise 4 — filter() */


const result = numbers.filter(number => number > 20);

console.log(result);

//Exercise 5 — Portfolio projects
const projects = [
    { name: "DSA Visualizer", completed: true },
    { name: "AI Chat App", completed: true },
    { name: "Enchanted Portfolio", completed: false }
];

// Get only completed projects
const completedProjects = projects.filter(
    project => project.completed === true
);

// Get only their names
const projectNames = completedProjects.map(
    project => project.name
);

console.log(projectNames);