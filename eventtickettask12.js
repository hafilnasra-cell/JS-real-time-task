// Q12. Event Ticket Management

// Part 1: Inputs
let category = "Gold"; // Silver, Gold, Platinum, VIP
let quantity = 3;
let availableTickets = 50;
let age = 22;

// Part 2: Ticket price
let price = 0;

if (category === "Silver") {
  price = 2000;
} else if (category === "Gold") {
  price = 5000;
} else if (category === "Platinum") {
  price = 10000;
} else if (category === "VIP") {
  price = 15000;
}

// Part 3: Conditions check
if (price === 0) {
  console.log("Invalid ticket category");
} else if (quantity <= 0 || quantity > 5) {
  console.log("You can buy 1 to 5 tickets only");
} else if (quantity > availableTickets) {
  console.log("Tickets not available");
} else if (category === "VIP" && age < 18) {
  console.log("VIP tickets need age 18 or above");
} else {
  // Part 4: Total calculate
  let total = price * quantity;

  // Part 5: 5% discount for 3 or more tickets
  if (quantity >= 3) {
    total = total - (total * 5) / 100;
  }

  // Part 6: Output
  console.log("Final Amount: Rs. " + total);
}