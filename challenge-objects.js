const student={
    name:"imane",
    score:88,
    address:{
        city:"berkane",
        country:"moroco"
    },
    getCard:function(){
        return "Name: " + this.name +
       " Score: " + this.score +
       " City: " + this.address.city;
    }
}
console.log(student.getCard());
 
const classroom = [
    {
        name: "imane",
        score: 88,
        address: {
            city: "berkane",
            country: "morocco"
        },
        getCard: function() {
            return "Name: " + this.name +
                " Score: " + this.score +
                " City: " + this.address.city;
        }
    },
    {
        name: "sara",
        score: 91,
        address: {
            city: "oujda",
            country: "morocco"
        },
        getCard: function() {
            return "Name: " + this.name +
                " Score: " + this.score +
                " City: " + this.address.city;
        }
    },
    {
        name: "youssef",
        score: 72,
        address: {
            city: "rabat",
            country: "morocco"
        },
        getCard: function() {
            return "Name: " + this.name +
                " Score: " + this.score +
                " City: " + this.address.city;
        }
    }
]
for (let i = 0; i < classroom.length; i++) {
    console.log(classroom[i].getCard());
}