const User = require("../models/UserModel");

const updateUser = async(req, res) => {
    try {
        const userId = req.params.userId;
        const {name, email, role} = req.body;

        if(!userId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({message: "Invalid user ID"});
        }

        if(role && !['Developer','Tester','Member'].includes(role)) {
            return res.status(400).json({message: "Invalid role"});
        }
        
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            {name, email, role},
            {new: true, runValidators: true}
        );
        
        if(!updatedUser) {
            return res.status(404).json({message: "User not found"});
        }
        
        return res.json({message: "User updated successfully", user: updatedUser});
    }
    catch(err) {
        return res.status(500).json({message: "Server error", error: err.message});
    }
}

module.exports = updateUser;
