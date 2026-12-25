function calculateTotal(price, quantity) {
    return price * quantity;
}
console.log(calculateTotal(25, 3));
const order = {
    item: "Notebook",
    price: 25,
    quantity: 3,
getTotal: function() {
    return this.price * this.quantity;
}
};
console.log(order.getTotal());
const total = order.getTotal();

console.log(total);
 
// Version incorrecte
const orderIncorrect = {
    price: 25,
    quantity: 3,

    getTotal: function() {
        console.log(this.price * this.quantity);
    }
};

const totalIncorrect = orderIncorrect.getTotal();

console.log(totalIncorrect);

// totalIncorrect vaut undefined car console.log()
// affiche la valeur mais ne la retourne pas.