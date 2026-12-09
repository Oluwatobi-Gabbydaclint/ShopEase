import express from "express"
import Product from "../models/productModels.js"
import Admin_User from "../models/adminModels.js"

export async function createProduct(req, res) {
    try{


        const {product_name, product_price, product_description} = req.body
        const id = req.userId
        
        const validAdminUser = await Admin_User.findById(id)
 
        if (!validAdminUser) {return res.status(401).json({message: "You are not permitted to perform this operation."})}
        const product = new Product({product_name: product_name, product_price: product_price, product_description: product_description})
        const saveProduct = await product.save()
        res.status(201).json({message: "Product is created successfully", saveProduct})
    } catch (error) {
        console.error("Error in createProduct Controller", error)
        res.status(500).json({message: "Internal Server Error"})

    }
}