
/* EXERCISE 1: Welcome Function */

function welcomeVisitor(name) {
    console.log("Welcome to the Enchanted Castle, " + name + "!");
}

welcomeVisitor("Rishika");


/* EXERCISE 2: Addition Function */

function addNumbers(a, b) {
    return a + b;
}

let sum = addNumbers(10, 20);

console.log("Sum:", sum);


/* EXERCISE 3: Arrow Function */

const square = (number) => {
    return number * number;
};

console.log("Square:", square(5));


/* EXERCISE 4: Room Navigation */

function openRoom(roomName) {

    if (roomName === "Library") {
        return "Welcome to Library";
    }

    else if (roomName === "Great Hall") {
        return "Welcome to Great Hall";
    }

    else {
        return "Room not found";
    }
}

console.log(openRoom("Library"));
console.log(openRoom("Great Hall"));
console.log(openRoom("Potion Laboratory"));


/* EXERCISE 5: Callback Function */

function greetVisitor() {
    console.log("Welcome to the Enchanted Castle!");
}

function processVisitor(callback) {
    callback();
}

processVisitor(greetVisitor);
