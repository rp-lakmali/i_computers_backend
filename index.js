import express from 'express'
import mongoose from 'mongoose'
import dotenv from "dotenv"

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
      console.log("Post request received")
      let message = "Hi " +req.body.designation+" "+req.body.name
      console.log(req.body)

      res.json(
        {
            msg : message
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
 