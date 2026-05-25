const express = require('express');
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const students = [
    {id: 1, name: "frank billion", grade: "A1"},
    {id: 2, name: "stephen fx", grade: "C2"},
];

app.get("/api/students", (req, res)=> {
    res.json(students);
});

app.post("/api/students", (req, res)=> {
    const {name, grade} = req.body;
    const newStudent = {id: students.length + 1, name: name, grade: grade};
    students.push(newStudent);

    res.json({message: "Student added successfully", data: newStudent});
})



app.listen(3000, ()=> {
    console.log("Server listening to port 3000")
})