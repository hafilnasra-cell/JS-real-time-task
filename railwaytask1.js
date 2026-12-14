let age = 5;
let ticketPrice = 1000;
let availableSeats = 5;

let travelDate = "2027-01-15";
let startDate = "2026-12-13";
let lastDate = "2027-03-31";

let price = 0;
let status;

if (availableSeats <= 0) {
    status = "Failed - No seats available";
} else if (travelDate < startDate || travelDate > lastDate) {
    status = "Failed - Invalid travelDate";
} else if (age < 0) {
  status = "Failed - Invalid age";
} else { //
  status = "Confirmed";

    if (age < 5) {
        price = 0;
    } else if (age <= 12) {
        price = ticketPrice / 2;
    } else {
        price = ticketPrice;
    }
}


console.log("Ticket price: Rs. " + price);
console.log("Booking Status: " + status);


    