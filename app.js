import express from "express";

const app = express();

app.get("/", (req, res) =>{
    res.send("Welcome to the Backend Learning!");
});

app.get("/users", (req, res) =>{
 res.send("Here are all users");
})

app.get("/about", (req,res)=>{
    res.send("Welcome to the About Page");
})

app.get("/contact", (req,res) =>{
    res.send("Contact : divyanshu.goku@gmail.com");
})

app.listen(3000,() =>{
    console.log("Server is running on port 3000");
})