const User=require("../models/UserModel")
const countUsers=async(req,res)=>{
    try{
          const count=await User.countDocuments();
          return res.json({count});
    }
    catch(err)
    {
        return res.status(500).json({message:"Server error",error:err.message});
    }
     


}
module.exports=countUsers;