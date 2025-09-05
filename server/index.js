//this file takes care of launching backend service and delegate endpoint management to todoRouter.js.

import express from 'express'
import cors from 'cors'
import todoRouter from './routes/todoRouter.js'
import userRouter from './routes/userRouter.js'

const port = process.env.PORT

const app = express() //Creates a Express app
app.use(cors()) //Applies CORS middleware to allow requests from other origins.
app.use(express.json())
app.use(express.urlencoded({extended: false}))

app.listen(port) //Starts server on port 3001 and logs the URL to console

app.use('/',todoRouter)
app.use('/user',userRouter)

app.use((err,req,res,next) => {
    const statusCode = err.status || 500
    res.status(statusCode).json({
        error: {
            message:err.message,
            status: statusCode
        }
    })
})



//res = response
//req = request
//err = error
//______________________
/* MODULES EXPLAINED
- CORS for enabling clients to connect to this service without any cors restrictions.
- EXPRESS is used for creating http endpoints (get, post, etc.).
*/