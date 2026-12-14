// Q14. Agricultural Crop Selling System

// Part 1: Inputs
let crop = "Rice"; // Rice, Corn, Vegetables
let quantity = 100; // kg
let grade = "A"; // A, B, C
let highMoisture = false;
let lowDemand = true;

// Part 2: Price per kg (example prices)
let pricePerKg = 0;

if (crop === "Rice") {
  pricePerKg = 100;
} else if (crop === "Corn") {
  pricePerKg = 80;
} else if (crop === "Vegetables") {
  pricePerKg = 150;
}

// Part 3: Validation
if (pricePerKg === 0) {
  console.log("Invalid crop type");
} else if (quantity <= 0) {
  console.log("Invalid quantity");
} else if (grade !== "A" && grade !== "B" && grade !== "C") {
  console.log("Invalid grade");
} else {
  let amount = pricePerKg * quantity;

  // Part 4: Grade (B = normal price)
  if (grade === "A") {
    amount = amount + (amount * 20) / 100;
  } else if (grade === "C") {
    amount = amount - (amount * 20) / 100;
  }

  // Part 5: Moisture 5% (example), low demand 10%
  if (highMoisture) {
    amount = amount - (amount * 5) / 100;
  }
  if (lowDemand) {
    amount = amount - (amount * 10) / 100;
  }

  // Part 6: Output
  console.log("Final Amount to Farmer: Rs. " + amount);
}