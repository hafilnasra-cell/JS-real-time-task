// Q15. School Transport Management

// Part 1: Inputs
let admissionActive = true;
let insideServiceArea = true;
let routeAvailable = true;
let availableSeats = 4;
let feePaid = true;
let pickupPointAssigned = true;

// Part 2: Ovvoru condition-a check
if (!admissionActive) {
  console.log("Not Confirmed - Admission not active");
} else if (!insideServiceArea) {
  console.log("Not Confirmed - Outside service area");
} else if (!routeAvailable) {
  console.log("Not Confirmed - Route not available");
} else if (availableSeats <= 0) {
  console.log("Not Confirmed - No seats");
} else if (!feePaid) {
  console.log("Not Confirmed - Fee not paid");
} else if (!pickupPointAssigned) {
  console.log("Not Confirmed - No pickup point");
} else {
  // Part 3: Ellaam sari
  console.log("Transport Registration Confirmed");
}