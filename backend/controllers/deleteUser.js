const User = require("../models/UserModel");

const deleteUser = async(req, res) => {
    try {
        const userId = req.params.userId;

        if(!userId.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({message: "Invalid user ID"});
        }

        const deletedUser = await User.findByIdAndDelete(userId);
        
        if(!deletedUser) {
            return res.status(404).json({message: "User not found"});
        }
        
        return res.json({message: "User deleted successfully"});
    }
    catch(err) {
        return res.status(500).json({message: "Server error", error: err.message});
    }
}

module.exports = deleteUser;
