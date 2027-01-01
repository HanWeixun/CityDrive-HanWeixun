const readline = require("readline");
const rl = readline.createInterface({ 
    input: process.stdin, 
    output: process.stdout 
});
const carMenu = [
  { name: "Small Car", price: 45 },
  { name: "Sedan", price: 60 },
  { name: "SUV", price: 85 },
  { name: "Luxury Car", price:120 },
  { name: "Van:", price: 100 },
];
const serviceMenu = [
    { name: "GPS Navigation", price: 10 },
    { name: "Child Seat", price: 8 },
    { name: "Insurance", price: 15 }
];
function calculateDiscount(carTotal) {
    let discount = 0;
    if (carTotal >= 300) {
        discount = 30;
    } else {
        discount = 0;
    }
    return discount;
}
function printReceipt(quantities, days, serviceChoices) {
    let carTotal = 0;
    let serviceTotal = 0;
    console.log("===== CITYDRIVE RENTAL RECEIPT =====")
    for (let i = 0; i < carMenu.length; i++) {
        const lineTotal = carMenu[i].price * quantities[i] * days;
        carTotal = carTotal + lineTotal;
        console.log(`${carMenu[i].name}: ${quantities[i]} x $${carMenu[i].price} x ${days} days = $${lineTotal}`);
    }
    console.log("");
    console.log("Additional Services:");
    for (let j = 0; j < serviceMenu.length; j++) {
        let fee = 0;
        if (serviceChoices[j] === 1) {
            fee = serviceMenu[j].price;
        }
        serviceTotal = serviceTotal + fee;
        console.log(`${serviceMenu[j].name}: $${fee}`);
    }
    const discount = calculateDiscount(carTotal);
    const finalAmount = carTotal + serviceTotal - discount;
    console.log("");
    console.log("-----------------------------------");
    console.log(`Vehicle rental total: $${carTotal}`);
    console.log(`Additional services: $${serviceTotal}`);
    console.log(`Discount: $${discount}`);
    console.log(`Final amount: $${finalAmount}`);
    console.log("-----------------------------------");
    console.log("");
    return finalAmount;
}
function askPayment(amountDue, paidSoFar) {
    paidSoFar = paidSoFar || 0;
    rl.question("Enter payment amount: $", (answer) => {
        const payment = Number(answer);
        const invalid = answer.trim() === "" || !Number.isFinite(payment) || payment < 0;
        if (invalid) {
            console.log("Please enter a valid payment amount.");
            askPayment(amountDue, paidSoFar);
            return;
        }
        const totalPaid = paidSoFar + payment;
        if (totalPaid < amountDue) {
            const remaining = amountDue - totalPaid;
            console.log(`Payment received: $${payment}. Total paid: $${totalPaid}. You still need $${remaining}.`);
            askPayment(amountDue, totalPaid);
            return;
        }
        const change = totalPaid - amountDue;
        console.log(`Payment received: $${totalPaid}`);
        console.log(`Change: $${change}`);
        console.log("Thank you for choosing CityDrive!");
        rl.close();
    });
}
rl.question("How many Small Cars? ", (smallCar) => {
    rl.question("How many Sedans? ", (sedan) => {
        rl.question("How many SUVs? ", (suv) => {
            rl.question("How many Luxury Cars? ", (luxuryCar) => {
                rl.question("How many Vans? ", (van) => {
                    rl.question("How many days do you want to rent? ", (daysAnswer) => {
                        rl.question("Do you want GPS Navigation? (1=Yes, 0=No): ", (gps) => {
                            rl.question("Do you want Child Seat? (1=Yes, 0=No): ", (childSeat) => {
                                rl.question("Do you want Insurance? (1=Yes, 0=No): ", (insurance) => {
                                    const quantities = [Number(smallCar), Number(sedan), Number(suv), Number(luxuryCar), Number(van)];
                                    const days = Number(daysAnswer);
                                    const serviceChoices = [Number(gps), Number(childSeat), Number(insurance)];
                                    console.log("");
                                    const finalAmount = printReceipt(quantities, days, serviceChoices);
                                    askPayment(finalAmount);
                                });
                            });
                        });
                    });
                });
            });
        });
    });
});