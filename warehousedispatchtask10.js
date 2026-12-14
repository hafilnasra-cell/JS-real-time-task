// Q10. Warehouse Product Dispatch

// Part 1: Inputs
let inStock = true;
let qualityPassed = true;
let packagingCompleted = true;
let addressVerified = true;
let fragile = true;
let specialPackaging = true;

// Part 2: Check each requirement
if (!inStock) {
  console.log("Dispatch Failed - Out of stock");
} else if (!qualityPassed) {
  console.log("Dispatch Failed - Quality check failed");
} else if (!packagingCompleted) {
  console.log("Dispatch Failed - Packaging not completed");
} else if (!addressVerified) {
  console.log("Dispatch Failed - Address not verified");
} else if (fragile && !specialPackaging) {
  // Part 3: Fragile products need special packaging
  console.log("Dispatch Failed - Special packaging required");
} else {
  // Part 4: All requirements are statisfied
  console.log("Dispatch Confirmed");
}