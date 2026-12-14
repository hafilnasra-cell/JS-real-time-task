// Q6. Vehicle Service Center

// Part 1: Inputs
let vehicle = "Car"; // Car, Bike, Van
let engineProblem = true;
let sparePartsRequired = true;
let validWarranty = false;

// Part 2: Result variables
let basicCharge = 0;
let repairCharge = 0;

// Part 3: Basic charge
if (vehicle === "Car") {
  basicCharge = 5000;
} else if (vehicle === "Bike") {
  basicCharge = 2000;
} else if (vehicle === "Van") {
  basicCharge = 7000;
}

if (basicCharge === 0) {
  console.log("Invalid vehicle type");
} else {
  // Part 4: Repair charges
  if (engineProblem) {
    repairCharge = repairCharge + 3000;
  }
  if (sparePartsRequired) {
    repairCharge = repairCharge + 2000;
  }

  // Part 5: valid warranty: no repair charge
  if (validWarranty) {
    repairCharge = 0;
  }

  // Part 6: Output
  console.log("Final Service Cost: Rs. " + (basicCharge + repairCharge));
}