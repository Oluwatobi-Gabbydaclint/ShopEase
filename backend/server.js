import express from "express";
import cors from "cors"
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



if (process.env.NODE_ENV !== "production") {

    app.use(cors({
      origin: "http://localhost:5173",
    }))

}


app.use(express.json())

app.use("/shopease", auth)
app.use("/shopease/admin", adminRoute)
app.use("/shopease", authMiddleWare, profile)
app.use("/shopease", authMiddleWare, product)
app.use("/shopease/admin/add-product", authMiddleWare, adminFunctions )



const PORT = 5000

connectDB().then(() => {
    app.listen(PORT, () => {
    console.log(`App is started on port: ${PORT}`)
})

})

