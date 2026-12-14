// Q13. Traffic Signal Control System

// Part 1: Inputs
let signal = "Green"; // Red, Yellow, Green
let emergencyVehicle = false;
let pedestrianCrossing = false;
let policeOverride = false;
let policeInstruction = "Stop";

// Part 2: Priority order padi check
if (policeOverride) {
  console.log("Follow police instruction: " + policeInstruction);
} else if (emergencyVehicle) {
  console.log("Give priority to emergency vehicle");
} else if (pedestrianCrossing) {
  console.log("Stop - Pedestrians crossing");
} else if (signal === "Red") {
  console.log("Stop");
} else if (signal === "Yellow") {
  console.log("Prepare to stop");
} else if (signal === "Green") {
  console.log("Move");
} else {
  console.log("Invalid signal colour");
}