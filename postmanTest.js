import express from "express";

const app = express();

app.use(express.json());

app.post("/students", (req, res) => {
    const studentName = req.body.name;
    const studentRole = req.body.role;

    res.status(201).json({
        message:"Student created successfully",
        name: studentName,
        role: studentRole
    });
});


app.listen(3000, () => {
    console.log("Server is running on port 3000");
});