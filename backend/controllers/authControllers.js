import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import User from "../models/userModel.js"
import crypto from "crypto"
import nodemailer from "nodemailer"


export async function userSignup(req, res) {
    const {email , password, full_name} = req.body

    try{
    const checkEmail = await User.findOne({email: email}).exec()
    if (checkEmail)  {return res.status(400).json({message: "This user alredy exist. Go and Login"})}
     
    const hashedPassword = bcrypt.hashSync(password, 10)
    console.log(hashedPassword)

    const user = new User({email: email, password: hashedPassword, full_name: full_name})
    const createUser = await user.save()
    res.status(200).json({message: `User with the email ${email} has been created.`, user:{
        user_id: createUser._id,
        email: createUser.email,
        full_name: createUser.full_name,
    }})

    } catch (error) {
        console.error(`Error in creating user with email ${email}`, error)
        res.status(400).json({message: "Internal server error."})
    }
}

export async function userLogin(req, res) {
    const {email, password} = req.body

    try{
        const checkEmail = await User.findOne({email: email}).exec()


        if (!checkEmail) { return res.status(404).send({message: "This user does not exist. Go and Sign up."})}
        const passwordIsValid =  bcrypt.compareSync(password, checkEmail.password )
        if (!passwordIsValid) {return res.status(401).send({message: "Invalid credentials."})}
        const token = jwt.sign({id: checkEmail._id}, process.env.JWT_SECRET, {expiresIn: "3d"})
        console.log(token)
        res.json({token , user:{user_id: checkEmail._id ,email: checkEmail.email, full_name: checkEmail.full_name }})

    } catch (error) {
        console.error(`Error in logging in the user with the email:  ${email}`)
        res.status(503).json({message: "Internal server error."})
    }
}

export async function  forgotPassword(req, res) {
    const {email} = req.body
    try{
        const checkEmail = await User.findOne({email: email}).exec()
        if (!checkEmail) {return res.status(200).send({message: "If this user exist, a reset link will be sent to you."})}

        //Generate a secure random token
        const resetToken = crypto.randomBytes(32).toString("hex") //crypto
        console.log(resetToken)
        //Hash the token, then store it..
        const hashedToken = crypto.createHash("sha256").update(resetToken).digest("hex") //crypto
        
        //Save the hashed token and the expiration time
        checkEmail.resetPasswordToken = hashedToken
        checkEmail.resetPasswordExpires = Date.now() + 15 * 60 * 1000
        await checkEmail.save()

        //Create email  transporter ... "nodemailer.."
        const transporter = nodemailer.createTransport({
            service:"gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS
            }
        })
        //Create password reset link..

        const resetLink = `${process.env.CLIENT_URL}/reset-password/${resetToken}`
        console.log(resetLink)

        //Send email 
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: checkEmail.email,
            subject: "Your Password Reset Request",
            html: 
                `<h2>Password Reset</h2>
                <p>You requested a password reset.</p>
                <p>Click the link below to reset your password:</p>
                <a href="${resetLink}">Reset Password</a>
                <p>This link expires in 15 minutes.</p>
                <p>If you did not request this, please ignore this email.</p>`
        })

        return res.status(200).json({message: "If an account with this email exist, a password reset link will be sent to it."})

    } catch (error) {
        console.error("Forgot password error", error)
        res.json({message: "Something went wrong.."})

    }
    
}

export async function resetPassword(req, res) {
    const {token} = req.params
    const {password} = req.body

    try{
        //hash the token from the url
        const hashedToken = crypto.createHash("sha256").update(token).digest("hex")
        //FInd user with a matching token that hasn't expires

        const user = await User.findOne({
            resetPasswordToken: hashedToken,
            resetPasswordExpires: {$gt: Date.now()}
        })
        if (!user) {return res.status(400).json({message: "Invalid or Expired Token."})}

        //If everything looks good. Hash the new password..
        const hashedPassword = await bcrypt.hash(password, 10)
        //Update it in your db
        user.password = hashedPassword
        //Invalidate resetPasswordToken and expires in
        user.resetPasswordToken = null,
        user.resetPasswordExpires = null,
        await user.save()

        res.status(200).json({message: "Password has been reset successfully. You can now login."})


    } catch (error) {
        console.error("Reset password error:", error)

        return res.status(500).json({message: "Something went wrong."})
}
}