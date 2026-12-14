// Q4. Courier Delivery Management

// Part 1: Inputs
let weight = 3;
let international = true;
let restrictedItem = false;

// Part 2: Result variable
let charge = 0;

// Part 3: Reject if there is a restricted item
if (restrictedItem) {
  console.log("Delivery Rejected - Restricted item");
} else if (weight <= 0) {
  console.log("Invalid weight");
} else {
  // Part 4: Charge based on weight
  if (weight <= 1) {
    charge = 200;
  } else if (weight <= 5) {
    charge = 500;
  } else if (weight <= 10) {
    charge = 1000;
  } else {
    charge = 1500;
  }

  // Part 5: Extra RS. 2000 for international delivery
  if (international) {
    charge = charge + 2000;
  }

  // Part 6: Output
  console.log("Final Courier Charge: Rs. " + charge);
}