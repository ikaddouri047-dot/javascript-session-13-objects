const students=[
    {name: "amina", score:85 },
    {name: "Youssef", score:71 },
    {name: "sara", score:91 }
]
  
console.log(students[0]);
console.log(students[0].name);
console.log(students.name);
for (let i = 0; i < students.length; i++) {
    console.log(students[i].name + " scored " + students[i].score);
}