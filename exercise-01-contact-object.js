const contact={
    name:"imane",
    phone: "06 12 34 56 78",
    city:"berkane",
    favorit:false
}
console.log(contact);
console.log(contact.name);
console.log(contact["city"]);


const contactName = contact.name;
console.log("contact:" + contactName);

contact.phone = "07 98 76 54 32";
console.log(contact)
contact.email ="imane@example.com";
console.log(contact)
console.log(contact.nickname);
// nickname returns undefined because this property does not exist in the contact object.
console.log(contact.phone)