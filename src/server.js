const express = require("express");
const app = express();

app.use(express.json());

//connectDB
const connectDB = require("./config/connectDB");
connectDB();


app.get("/",(req,res)=>{
    res.send("Hello from server");
});

// routes 

app.listen(3000,()=>{
    console.log("Server running on 3000 port");
})