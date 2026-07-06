import express from 'express'

const app = express()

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
 