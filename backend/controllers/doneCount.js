const Task=require("../models/TaskModel");
const doneTask=async(req,res)=>{
    try{
        const count=await Task.countDocuments({status:'Done'});
        return res.json({count});
    }
    catch(err)
    {
        return res.status(500).json({message:"Server error",error:err.message});
    }
}
module.exports=doneTask;