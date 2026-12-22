/* ==========================================
   DAY 7: MODERN JAVASCRIPT (ES6+)
========================================== */

/* ==========================================
   EXERCISE 1: Template Literals
========================================== */

const name = "Rishika";
const university = "Chitkara University";
const role = "Software Developer";

const introduction = `
Hello, I am ${name}.
I study at ${university}.
My goal is to become a ${role}.
`;

console.log("EXERCISE 1: Template Literals");
console.log(introduction);

/* ==========================================
   EXERCISE 2: Default Parameters
========================================== */

function welcomeVisitor(name = "Guest") {
  console.log(`Welcome ${name} to the Enchanted Castle!`);
}

console.log("EXERCISE 2: Default Parameters");

welcomeVisitor("Rishika");
welcomeVisitor();

/* ==========================================
   EXERCISE 3: Optional Chaining
========================================== */

const developer = {
  name: "Rishika",
  skills: {
    language: "JavaScript",
    framework: "React",
  },
};

console.log("EXERCISE 3: Optional Chaining");

console.log(developer.skills?.language);
console.log(developer.address?.city);

/* ==========================================
   EXERCISE 4: Nullish Coalescing
========================================== */

let username = null;

const displayName = username ?? "Guest";

console.log("EXERCISE 4: Nullish Coalescing");
console.log("Username:", displayName);

/* ==========================================
   EXERCISE 5: Promise
========================================== */

console.log("EXERCISE 5: Promise");

const loadPortfolio = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("Portfolio data loaded successfully!");
  }, 2000);
});

loadPortfolio
  .then((result) => {
    console.log(result);
  })
  .catch((error) => {
    console.log("Error:", error);
  });

/* ==========================================
   EXERCISE 6: Async and Await
========================================== */

function getPortfolioData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Welcome to my Enchanted Portfolio!");
    }, 2000);
  });
}

async function displayPortfolio() {
  console.log("EXERCISE 6: Async and Await");

  console.log("Loading portfolio...");

  const result = await getPortfolioData();

  console.log(result);
}

displayPortfolio();

/* ==========================================
   BONUS: Try and Catch
========================================== */

function checkLogin() {
  return new Promise((resolve, reject) => {
    const isLoggedIn = false;

    if (isLoggedIn) {
      resolve("Login successful!");
    } else {
      reject("Login failed!");
    }
  });
}

async function handleLogin() {
  console.log("BONUS: Error Handling");

  try {
    const result = await checkLogin();

    console.log(result);
  } catch (error) {
    console.log("Error:", error);
  }
}

handleLogin();
