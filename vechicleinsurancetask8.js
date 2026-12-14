// Q8. Vehicle Insurance Renewal

// Part 1: Inputs
let vehicleAge = 7;
let previousAccident = true;
let noClaimBonus = false;
let documentsExpired = false;

// Part 2: Result variable
let premium = 0;

// Part 3: Validation
if (documentsExpired) {
  console.log("Renewal Rejected - Documents expired");
} else if (vehicleAge < 0) {
  console.log("Invalid vehicle age");
} else {
  // Part 4: Base premium
  if (vehicleAge < 5) {
    premium = 10000;
  } else if (vehicleAge <= 10) {
    premium = 15000;
  } else {
    premium = 20000;
  }

  // Part 5: Add 15% for a previous accident
  if (previousAccident) {
    premium = premium + (premium * 15) / 100;
  }

  // Part 6: 10% discount for a no-claim bonus
  if (noClaimBonus) {
    premium = premium - (premium * 10) / 100;
  }

  // Part 7: Output
  console.log("Final Premium: Rs. " + premium);
}