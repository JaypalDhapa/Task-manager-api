const mongoose = require("mongoose");

const taskSchema = new mongooseSchema({
    title:{
        Type:String
    },
    isCompleted:{
        Type:Boolean
    }
});

module.exports