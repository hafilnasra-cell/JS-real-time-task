// Q20. Online Freelancing Project Assignment

// Part 1: Inputs
let accountVerified = true;
let skillsMatch = true;
let rating = 4.5;
let activeProjects = 1;
let projectBudget = 50000;
let minimumBudget = 30000;
let escrowDeposited = true;

// Part 2: Check each condition
if (!accountVerified) {
  console.log("Rejected - Account not verified");
} else if (!skillsMatch) {
  console.log("Rejected - Skills do not match");
} else if (rating < 4.0) {
  console.log("Rejected - Rating below 4.0");
} else if (activeProjects >= 3) {
  console.log("Rejected - Too many active projects");
} else if (projectBudget < minimumBudget) {
  console.log("Rejected - Budget too low");
} else if (!escrowDeposited) {
  console.log("Rejected - Payment not in escrow");
} else {
  // Part 3: All conditions passed
  console.log("Project Assignment Approved");
}