import express from 'express'
import mongoose from 'mongoose'
import dotenv from "dotenv"
import Product from './models/product.js'

dotenv.config()

const app = express()

 const mongoDBURI = process.env.MONGO_URI

 mongoose.connect(mongoDBURI).then(
    ()=>{
        console.log("Connected to MongoDB successfully")
    }
 )

app.use(express.json())

app.get(
    "/",
    ()=>{
       console.log("Get request received")
    }
)

app.post( 
    "/",
    (req, res)=>{
      const newProduct = new Product(req.body)

      newProduct.save().then(
        ()=>{
            res.json({
                message : "Product added successfully"
            })
        }
      )
    }
)

app.listen(
    3000 ,
    ()=>{
        console.log('Server started successfully on port 3000')
    }
)
 