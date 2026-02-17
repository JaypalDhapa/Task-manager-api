const mongoose = require("mongoose");

const connectDB = async ()=>{
    try{
        await mongoose.connect("mongodb+srv://jaypal:Dhapa%402008@cluster0.yj3okjs.mongodb.net/?appName=Cluster0");
        console.log("connectd DB");
    }catch(err){
        console.log("faild to connect DB: ",err);
    }
}

module.exports = connectDB;