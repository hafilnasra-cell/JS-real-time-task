// Q18. Digital Wallet Security System

// Part 1: Inputs
let walletActive = true;
let correctPin = 1234;
let enteredPin = 1234;
let wrongAttempts = 0; // previous wrong attempts
let amount = 60000;
let balance = 100000;
let dailyLimit = 200000; // example limit
let spentToday = 0;
let correctOtp = 5678;
let enteredOtp = 5678;

// Part 2: Wallet and PIN check
if (!walletActive) {
  console.log("Failed - Wallet not active");
} else if (wrongAttempts >= 3) {
  console.log("Failed - Wallet temporarily blocked");
} else if (enteredPin !== correctPin) {
  wrongAttempts = wrongAttempts + 1;
  if (wrongAttempts >= 3) {
    console.log("Failed - Wallet temporarily blocked");
  } else {
    console.log("Failed - Incorrect PIN");
  }
} else if (amount <= 0) {
  console.log("Failed - Invalid amount");
} else if (amount > balance) {
  // Part 3: Balance and daily limit
  console.log("Failed - Insufficient balance");
} else if (spentToday + amount > dailyLimit) {
  console.log("Failed - Daily limit exceeded");
} else if (amount > 50000 && enteredOtp !== correctOtp) {
  // Part 4: OTP needed above Rs. 50,000
  console.log("Failed - Incorrect OTP");
} else {
  // Part 5: Success
  balance = balance - amount;
  console.log("Transaction Successful");
  console.log("Remaining Balance: Rs. " + balance);
}