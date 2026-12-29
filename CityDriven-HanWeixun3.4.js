const readline = require('readline');
const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});
var cars=["Small car","Sedan","SUV","Luxury Car","Van" ];
var rate=[45,60,85,120,100];
var number=[0,0,0,0,0];
function askCar(i){
    if (i === cars.length){
        askDays();//finished the "askCar" and enter the next part "askDays"
        return;
    }else{
        r1.question("How many "+cars[i]+"?",function(answer){
            number[i]=Number(answer);
            askCar(i+1);
        });
    }
}
var days = 0;
function askDays() {
  r1.question("How many days do you want to rent? ", function(answer){
    days = Number(answer);
    askService(0);
  });
}
var services=["GPS Navigation","Child Seat","Insurance"];
var servicePrice=[10,8,15];
var chosen=[0,0,0];
function askService(i){
    if (i === services.length) {
        printReceipt();//finished the "askService" and enter the next part "printReceipt"
        return;
    }else{
        r1.question("Do you want " + services[i] + "? (1=Yes, 0=No): ", function(answer) {
            chosen[i] = Number(answer);
            askService(i + 1);
        });
    }
}
function printReceipt() {
    var carTotal = 0;
    var serviceTotal = 0;
    console.log("===== CITYDRIVE RENTAL RECEIPT =====");
    for (var i = 0; i < cars.length; i++) {
        var line = number[i] * rate[i] * days;
        carTotal = carTotal + line;
        console.log(cars[i] + ": " + number[i] + " x $" + rate[i] + " x " + days + " days = $" + line);
    }
    console.log("Additional Services:");
    for (var j = 0; j < services.length; j++) {
        var serviceLine = chosen[j] === 1 ? servicePrice[j] : 0;
        serviceTotal = serviceTotal + serviceLine;
        console.log(services[j] + ": $" + serviceLine);
    }
    var discount = 0;
    if (carTotal >= 300) {
        discount = 30;
    }else{
        discount = 0;
    }
    var finalAmount = carTotal + serviceTotal - discount;
    console.log("-----------------------------------");
    console.log("Vehicle rental total: $" + carTotal);
    console.log("Additional services: $" + serviceTotal);
    console.log("Discount: $" + discount);
    console.log("Final amount: $" + finalAmount);
    console.log("-----------------------------------");
    askPayment(finalAmount)
}
function askPayment(amountDue, paidSoFar) {
    paidSoFar = paidSoFar || 0;

    r1.question("Enter payment amount: $", function(answer) {
        var payment = Number(answer);
        if (!Number.isFinite(payment) || payment < 0) {
            console.log("Please enter a valid payment amount.");
            askPayment(amountDue, paidSoFar);
            return;
        }
        var totalPaid = paidSoFar + payment;
        if (totalPaid < amountDue) {
            var shortfall = amountDue - totalPaid;
            console.log("Payment received: $" + payment + ". Total paid: $" + totalPaid + ". You still need $" + shortfall + ".");
            askPayment(amountDue, totalPaid);
            return;
        }
        var change = totalPaid - amountDue;
        console.log("Payment received: $" + totalPaid);
        console.log("Change: $" + change);
        console.log("Thank you for choosing CityDrive!");
        r1.close();
    });
}
console.log("Welcome to CityDrive Car Rental!");
askCar(0);