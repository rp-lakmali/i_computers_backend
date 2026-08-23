import express from 'express'
import mongoose from 'mongoose'
import dotenv from "dotenv"
import productRouter from './routers/productRouter.js'

dotenv.config()

const app = express()

 const mongoDBURI = process.env.MONGO_URI

 mongoose.connect(mongoDBURI).then(
    ()=>{
        console.log("Connected to MongoDB successfully")
    }
 )

app.use(express.json())

app.use("/products",productRouter)

app.listen(
    3000 ,
    ()=>{
        console.log('Server started successfully on port 3000')
    }
)
 