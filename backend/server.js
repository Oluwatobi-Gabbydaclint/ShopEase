import express from "express";
import router from "./routes/authRoutes.js";
import auth from "./routes/authRoutes.js"
import profile from "./routes/profileRoutes.js"
import product from "./routes/productRoutes.js"
import adminRoute from "./routes/adminRoutes.js"
import adminFunctions from "./routes/adminRoutes.js"

import dotenv from "dotenv"
import { connectDB } from "./config/db.js";
import authMiddleWare from "./middleware/authMiddleware.js";


dotenv.config()

const app = express()
app.use(express.json())

app.use("/", auth)
app.use("/admin", adminRoute)
app.use("/", authMiddleWare, profile)
app.use("/", authMiddleWare, product)
app.use("/admin/add-product", authMiddleWare, adminFunctions )



const PORT = 5000

connectDB().then(() => {
    app.listen(PORT, () => {
    console.log(`App is started on port: ${PORT}`)
})

})

