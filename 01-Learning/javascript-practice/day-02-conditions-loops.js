const rooms = [
    "Great Hall",
    "Library",
    "Potion Laboratory",
    "Trophy Room",
    "Owl Post"
];

for (let i = 0; i < rooms.length; i++) {

    if (rooms[i] === "Owl Post") {
        console.log("Contact room found!");
    } else {
        console.log("Explore:", rooms[i]);
    }
}