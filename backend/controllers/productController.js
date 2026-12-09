import Product from "../models/productModels.js";

export async function getAllProducts (_, res) {
    try{

        const product = await Product.find()
        res.status(200).json({message:"Success", product})
    }catch (error) {
        console.error("Error in fetchhing products. Try again later.", error)
        res.status(500).json({message: "Internal server error at getAllProducts."})
    }
}

export async function getProductById (req, res) {
    try{
        const product = await Product.findById(req.params.id)
        if (!product) {return res.status(404).json({message: "Product not found."})}

        res.status(200).json({message: "Success", product})
    }catch (error) {
        console.error("Error in finding the single product", error)
        res.status(500).json({message: "Internal server error at getProductById."})
    }
}