import express from "express"
import { adminLogin, adminSignup } from "../controllers/adminAuthControllers.js"; 
import { createProduct } from "../controllers/adminFunctions.js";



const router = express.Router()

router.post("/login", adminLogin)
router.post("/signup", adminSignup)
router.post("/", createProduct)



export default router;
