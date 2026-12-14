// Q3. Car Parking Management

// Part 1: Inputs
let parkingFull = false;
let hours = 5;
let ticketLost = false;

// Part 2: Result variable
let fee = 0;

// Part 3: NO entry if parking is full
if (parkingFull) {
  console.log("Parking Full - Entry not allowed");
} else if (hours <= 0) {
  console.log("Invalid hours");
} else {
  // Part 4: Round up: 4.5 hours counts as 5 hours
  let totalHours = Math.ceil(hours);

  if (totalHours <= 1) {
    // First hour: Rs. 100
    fee = 100;
  } else if (totalHours <= 3) {
    // Next 2 hours: Rs. 50 per hour
    fee = 100 + (totalHours - 1) * 50;
  } else {
    // After 3 hours: Rs. 30 per hour
    fee = 200 + (totalHours - 3) * 30;
  }

  // Part 5: Rs. 1000 fine if the ticket is lost
  if (ticketLost) {
    fee = fee + 1000;
  }

  // Part 6: Output
  console.log("Total Parking Fee: Rs. " + fee);
}