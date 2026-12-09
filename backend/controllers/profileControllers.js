
import User from "../models/userModel.js";

export async function userProfile(req, res) {
        const user = await User.findById(req.userId)
            
        if (!user) {return res.status(401).json({message: "This user does not exit"})}
        res.status(200).json({message: "Success", user:{
                id: user._id,
                email: user.email,
                full_name: user.full_name
        }})
}