// Q7. Library Book Borrowing System

// Part 1: Inputs
let membershipActive = true;
let membershipType = "Premium"; // Basic, Premium, Gold
let borrowedBooks = 3;
let hasOverdue = false;
let bookAvailable = true;

// Part 2: Maximum books
let limit = 0;

if (membershipType === "Basic") {
  limit = 2;
} else if (membershipType === "Premium") {
  limit = 5;
} else if (membershipType === "Gold") {
  limit = 10;
}

// Part 3: Check conditions and decide
if (!membershipActive) {
  console.log("Not Issued - Membership not active");
} else if (limit === 0) {
  console.log("Not Issued - Invalid membership type");
} else if (borrowedBooks >= limit) {
  console.log("Not Issued - Borrowing limit reached");
} else if (hasOverdue) {
  console.log("Not Issued - Overdue books");
} else if (!bookAvailable) {
  console.log("Not Issued - Book not available");
} else {
  console.log("Book Issued Successfully");
}