// Q5. Restaurant Table Reservation

// Part 1: Inputs
let people = 4;
let time = 19; // 24-hour time: 19 = 7 PM
let openTime = 10;  // example working hours
let closeTime = 22;
let smallAvailable = true;
let mediumAvailable = true;
let largeAvailable = true;
let groupAvailable = true;

// Part 2: Result variables
let table;
let available;

// Part 3: People count and working hours check
if (people <= 0) {
  console.log("Invalid number of people");
} else if (time < openTime || time >= closeTime) {
  console.log("Reservation Failed - Restaurant closed");
} else {
  // Part 4: Select the table
  if (people <= 2) {
    table = "Small table";
    available = smallAvailable;
  } else if (people <= 5) {
    table = "Medium table";
    available = mediumAvailable;
  } else if (people <= 10) {
    table = "Large table";
    available = largeAvailable;
  } else {
    table = "Group reservation";
    available = groupAvailable;
  }

  // Part 5: Availability and result
  if (available) {
    console.log("Reservation Confirmed - " + table);
  } else {
    console.log("Reservation Failed - " + table + " not available");
  }
}