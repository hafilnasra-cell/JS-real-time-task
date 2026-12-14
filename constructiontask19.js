// Q19. Construction Project Material Management

// Part 1: Inputs
let material = "Cement"; // Cement, Steel, Sand, Bricks
let requiredQuantity = 50;
let availableQuantity = 100;
let supplierVerified = true;
let certificateApproved = true;
let vehicleAvailable = true;
let urgentDelivery = true;
let managerApproved = true;

// Part 2: Price per unit (example prices)
let price = 0;

switch (material) {
  case "Cement":
    price = 2000;
    break;
  case "Steel":
    price = 3000;
    break;
  case "Sand":
    price = 500;
    break;
  case "Bricks":
    price = 50;
    break;
}

// Part 3: Check conditions
if (price === 0) {
  console.log("Order Rejected - Invalid material");
} else if (requiredQuantity <= 0 || requiredQuantity > availableQuantity) {
  console.log("Order Rejected - Quantity not available");
} else if (!supplierVerified) {
  console.log("Order Rejected - Supplier not verified");
} else if (!certificateApproved) {
  console.log("Order Rejected - Certificate not approved");
} else if (!vehicleAvailable) {
  console.log("Order Rejected - No delivery vehicle");
} else if (!managerApproved) {
  console.log("Order Rejected - Manager approval needed");
} else {
  // Part 4: Total cost
  let total = price * requiredQuantity;

  // Part 5: Urgent delivery adds 15%
  if (urgentDelivery) {
    total = total + (total * 15) / 100;
  }

  // Part 6: Output
  console.log("Order Status: Confirmed");
  console.log("Total Cost: Rs. " + total);
}