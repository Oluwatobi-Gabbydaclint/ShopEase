import jwt from "jsonwebtoken"
import bcrypt from "bcryptjs"
import Admin_User from "../models/adminModels.js";




//This is a protected endpoint.
export async function adminSignup(req, res) {
    const {email, password, full_name} = req.body
    try{
        const user = await Admin_User.findOne({email: email}).exec()
        if (user) {return res.status(400).json({message: "This admin user already exist."})}

        const hashedPassword = bcrypt.hashSync(password, 10)
        console.log(hashedPassword)

        const admin_user = new Admin_User({email: email, password: hashedPassword, full_name: full_name })
        const create_admin_user = await admin_user.save()
        res.status(200).json({message: "Admin User is created successfully", user:{
            admin_id: create_admin_user._id,
            email: create_admin_user.email,
            full_name: create_admin_user.full_name
        }})
    } catch (error) {
        console.error(`Error in creating user with email ${email}`, error)
        res.status(400).json({message: "Internal server error."})
    }
}

export async function adminLogin(req,res) {
    const {email, password} = req.body
    try{
        const user = await Admin_User.findOne({email: email}).exec()

        if (!user) {return res.status(401).json({message: "Unauthorized Access"})}

        const passwordIsValid = bcrypt.compareSync(password, user.password)
        console.log(password)
        console.log(user.password)
        if (!passwordIsValid) {return res.status(401).json({message: "Incorrect Credentials."})}
        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET, {expiresIn: "3d"})
        console.log(token)
        res.status(200).json({message: "Success", token, user: {
            admin_id: user._id,
            email: user.email,
            full_name: user.full_name
        }})
    } catch (error) {
        console.error("Error in signing in an admin user", error)
        res.status(503).json({message: "Internal Server Error."})
    }
}
