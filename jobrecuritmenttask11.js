// Q11. Job Recruitment System

// Part 1: Inputs
let age = 25;
let hasDegree = true;
let experience = 3;
let technicalScore = 80;
let communicationScore = 70;
let interviewCompleted = true;
let hrApproval = true;

// Part 2: Show the reason for rejection
if (age < 21 || age > 35) {
  console.log("Rejected - Age must be 21 to 35");
} else if (!hasDegree) {
  console.log("Rejected - Degree not completed");
} else if (experience < 2) {
  console.log("Rejected - Less than 2 years experience");
} else if (technicalScore < 70) {
  console.log("Rejected - Low technical score");
} else if (communicationScore < 60) {
  console.log("Rejected - Low communication score");
} else if (!interviewCompleted) {
  console.log("Rejected - Interview not completed");
} else if (!hrApproval) {
  console.log("Rejected - HR approval not received");
} else {
  // Part 3: All conditions passed
  console.log("Candidate Selected");
}