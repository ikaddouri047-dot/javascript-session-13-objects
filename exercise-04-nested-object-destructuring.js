const student = {
    name: "Amina",
    score: 85,
    address: {
        city: "Rabat",
        street: "Rue Al Massira",
        zip: "10000"
    }
};
console.log(student.address.city);

console.log(student.city);

const { name, score } = student;
console.log(name + " scored " + score);

const { city } = student.address;
console.log("City: " + city);