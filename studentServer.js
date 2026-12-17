import express from "express";

const app = express();

app.get("/", (req,res) =>{
    res.status(200).send("Welcome to the student server");
});

app.get("/students", (req, res) =>{
    const students = [
        {
            "id": 1,
            "name": "Divyanshu",
            "role": "SWE-1"
        },
        {
            "id": 2,
            "name": "Eren",
            "role": "SWE-1"
        }
    ]
    res.status(200).json(students);
})

app.get("/about", (req, res) =>{
    res.status(200).send("Welcome to the About Page");
})

app.post("/students", (req, res) =>{
    res.status(201).send("Student created successfully");
})

app.delete("/students/:id", (req, res) =>{
    const studentId = req.params.id;
    res.status(200).send(`Student with ID ${studentId} deleted successfully`);
})

app.get("/students/:id", (req, res) =>{
    const studentId = req.params.id;
    res.status(200).json({id: studentId});
})

app.listen(3000,() =>{
    console.log("Server is running on port 3000");
})