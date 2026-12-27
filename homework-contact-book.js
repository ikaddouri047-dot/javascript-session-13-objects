const contacts = [
    {
        name:"imane",
        phone:"0612345678",
        address:{
            city:"rabat",
            country:"moroco"
        },

        getLabel: function(){
            return this.name + " — " + this.address.city + ", " + this.address.country; 
        }
    },
    {
        name:"Youssef",
        phone:"0623456789",
        address:{
            city:"Casablanca",
            country:"moroco"
        },
         getLabel: function(){
            return this.name + " — " + this.address.city + ", " + this.address.country; 
        }
    },
    {
        name:"Sara",
        phone:"0634567890",
        address:{
            city:"Tanger",
            country:"moroco"
        },
         getLabel: function(){
            return this.name + " — " + this.address.city + ", " + this.address.country; 
        }
    },
    {
        name:"Nouveau contact",
        phone:"0645678901",
        address:{
            city:"Fes",
            country:"moroco"
        },
        email: "nouveau@gmail.com",
        
         getLabel: function(){
            return this.name + " — " + this.address.city + ", " + this.address.country; 
        }
    },

]

for (let i = 0; i < contacts.length; i++) {
    console.log(contacts[i].getLabel());
}