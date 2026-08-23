import Product from "../models/product.js"

export function getAllProducts(req, res){
       Product.find().then(
        (products)=>{
            res.json(products)
        }
      )
    }


export function createProduct(req, res){
      const newProduct = new Product(req.body)

      newProduct.save().then(
        ()=>{
            res.json({
                message : "Product added successfully"
            })
        }
      )
    }