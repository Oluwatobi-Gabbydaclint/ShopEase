import express from "express"
import { getAllProducts, getProductById } from "../controllers/productController.js"



const router = express.Router()


router.get("/product", getAllProducts)
router.get("/product/:id", getProductById)
//router.post("/product/:id", rateAProduct)


export default router;