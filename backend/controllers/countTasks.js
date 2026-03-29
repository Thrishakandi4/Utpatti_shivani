const Task=require("../models/TaskModel");
const countTasks=async(req,res)=>{
    try{
        const status=req.params.status;
        const query=status?{status}:{};
        const count=await Task.countDocuments(query);
        return res.json({count});
    }
    catch(err)
    {
        return res.status(500).json({message:"Server error",error:err.message});
    }
}
module.exports=countTasks;