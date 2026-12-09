import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    product_name: {
        type: String,
        required: true,
        trim: true
    },
    product_image: {
        type: String,
        default: ""
    },
    currency: {
        type: String,
        default: "NGN"
    },
    product_price: {
        type: String,
        required: true
    },
    product_description: {
        type: String,
        required: true
    },
    product_rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5
    }

}, {timestamps: true})

const Product = mongoose.model("Product", productSchema)

export default Product;