import express from "express"
import { forgotPassword, resetPassword, userLogin, userSignup } from "../controllers/authControllers.js"


const router = express.Router()


router.post("/login", userLogin )
router.post("/signup", userSignup)
router.post("/forgot-password", forgotPassword)
router.post("/reset-password/:token", resetPassword)



export default router;