// Q17. Airport Baggage Check-in System

// Part 1: Inputs
let validTicket = true;
let passportVerified = true;
let flightType = "Domestic"; // Domestic, International
let baggageWeight = 25;
let prohibitedItem = false;
let checkInTime = 10; // 24-hour time
let deadline = 12;    // example deadline

// Part 2: Check conditions
if (!validTicket) {
  console.log("Check-in Failed - Invalid ticket");
} else if (!passportVerified) {
  console.log("Check-in Failed - Passport not verified");
} else if (checkInTime > deadline) {
  console.log("Check-in Failed - Deadline passed");
} else if (prohibitedItem) {
  console.log("Baggage Rejected - Prohibited item");
} else if (baggageWeight < 0) {
  console.log("Invalid baggage weight");
} else if (flightType !== "Domestic" && flightType !== "International") {
  console.log("Invalid flight type");
} else {
  // Part 3: Baggage limit
  let limit;
  if (flightType === "Domestic") {
    limit = 20;
  } else {
    limit = 30;
  }

  // Part 4: Extra charge
  let extraCharge = 0;
  if (baggageWeight > limit) {
    extraCharge = (baggageWeight - limit) * 1000;
  }

  // Part 5: Output
  console.log("Baggage Accepted");
  console.log("Extra Charge: Rs. " + extraCharge);
}