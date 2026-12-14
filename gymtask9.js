// Q9. Gym Membership Management

// Part 1: Inputs
let plan = "Quarterly"; // Monthly, Quarterly, Annual
let personalTrainer = true;
let locker = true;
let paymentSuccess = true;
let activeMembership = false;

// Part 2: Plan price
let amount = 0;

if (plan === "Monthly") {
  amount = 3000;
} else if (plan === "Quarterly") {
  amount = 8000;
} else if (plan === "Annual") {
  amount = 25000;
}

// Part 3: Check valid plan and successfull payment
if (amount === 0) {
  console.log("Invalid membership plan");
} else if (!paymentSuccess) {
  console.log("Payment Failed");
} else {
  // Part 4: Extra charges
  if (personalTrainer) {
    amount = amount + 5000;
  }
  if (locker) {
    amount = amount + 1000;
  }

  // Part 5: Renewal or new membership
  if (activeMembership) {
    console.log("Type: Renewal");
  } else {
    console.log("Type: New Membership");
  }

  // Part 6: Output
  console.log("Final Amount: Rs. " + amount);
}