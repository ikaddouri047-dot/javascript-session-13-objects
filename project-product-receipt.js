const products = [
    {
        name: "Notebook",
        price: 25,
        quantity: 3
    },
    {
        name: "Pen",
        price: 4,
        quantity: 10
    },
    {
        name: "Eraser",
        price: 2,
        quantity: 5
    }
];

// Calculate the subtotal of one product
function calculateSubtotal(product) {
    return product.price * product.quantity;
}

// Display the receipt
console.log("===== PRODUCT RECEIPT =====");

let total = 0;

for (let i = 0; i < products.length; i++) {

    let subtotal = calculateSubtotal(products[i]);

    console.log(
        products[i].name +
        " | Price: " + products[i].price + " MAD" +
        " | Quantity: " + products[i].quantity +
        " | Subtotal: " + subtotal + " MAD"
    );

    total = total + subtotal;
}

console.log("---------------------------");
console.log("TOTAL: " + total + " MAD");
console.log("===========================");
