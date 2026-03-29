const Task=require("../models/TaskModel");
const inprogressCount=async(req,res)=>{
    try{  
        const count=await Task.countDocuments({status:'In Progress'});
        return res.json({count});
    }
    catch(err)
    {
           return res.status(500).json({message:"Server error",error:err.message});
    }
}
module.exports=inprogressCount;