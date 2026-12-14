// Q16. Electricity Power Failure Management

// Part 1: Inputs
let faultType = "Transformer"; // Transformer, Cable, Meter
let affectedCustomers = 200;
let hospitalAffected = true;
let backupAvailable = true;
let technicianAvailable = true;

console.log("Affected Customers: " + affectedCustomers);

// Part 2: Priority
if (hospitalAffected) {
  console.log("Priority: Highest");
} else {
  console.log("Priority: Normal");
}

// Part 3: Temporary supply
if (backupAvailable) {
  console.log("Provide temporary power supply");
}

// Part 4: Technician illana maintenance request
if (!technicianAvailable) {
  console.log("Create a maintenance request");
} else if (faultType === "Transformer") {
  console.log("Send specialist technician");
} else if (faultType === "Cable") {
  console.log("Send repair team");
} else if (faultType === "Meter") {
  console.log("Send technician to check meter");
} else {
  console.log("Invalid fault type");
}