// Q2. Water Supply Billing System

// Part 1: Input
let units = 25;

// Part 2: Result variable
let bill = 0;

// Part 3: Zero or negative usage is invalid
if (units <= 0) {
  console.log("Invalid usage");
} else {
  // Part 4: Slab calculation
  if (units <= 10) {
    // First 10 units: Rs. 20
    bill = units * 20;
  } else if (units <= 20) {
    // First 10 = 200, next 10 units: Rs. 30
    bill = 200 + (units - 10) * 30;
  } else if (units <= 40) {
    // First 20 = 500, next 20 units: Rs. 40
    bill = 500 + (units - 20) * 40;
  } else {
    // First 40 = 1300, above 40: Rs. 50
    bill = 1300 + (units - 40) * 50;
  }

  // Part 5: Output
  console.log("Total Water Bill: Rs. " + bill);
}