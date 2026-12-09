import express from "express"
import { userProfile } from "../controllers/profileControllers.js";


const router = express.Router()

router.get("/profile", userProfile)



export default router;