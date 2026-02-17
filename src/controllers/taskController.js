const Task = require("../models/taskSchema");

exports.getTask = async (req,res)=>{
    res.status(200).json({
        msg:"now this feature is not avalible , we are working on that comming soon....."
    })
}

exports.createTask = async (req,res)=>{
    const {title,isCompleted} = req.body;
    try{
        await Task.Create({
            title,
            isCompleted
        })
    }catch(err){
        res.json({
            msg:"faild to create New Task"
        })
    }
}

exports.updateTask = async (req,res)=>{
    res.status(200).json({
        msg:"now this feature is not avalible , we are working on that comming soon....."
    })
}

exports.deleteTask = async (req,res)=>{
    res.status(200).json({
        msg:"now this feature is not avalible , we are working on that comming soon....."
    })
}