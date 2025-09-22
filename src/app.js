import express from "express"
import cookieParser from "cookie-parser"
import cors from "cors"
const app = express()
app.use(cors({
    origin:process.env.CROSS_ORIGIN ,//allowed devices for fontend
     credentials:true //allows cookies/authorization headers to be sent.
}))
app.use(express.json({limit:"16kb"}))//when json data comes from form
app.use(express.urlencoded({extended:true,limit:"16kb"}))// url encoder,extended:for nested object 
app.use(express.static("public"))//creat file to store file folder image or any other file
app.use(cookieParser())//cookie-parser হলো Express.js এর একটি middleware,
                        //  যা client থেকে আসা cookies কে সহজে পড়তে ও ব্যবহার করতে দেয়।
                        //secure cookies that stores in browser and only server can use this cookies
import userRouter from './routes/user.routes.js'

app.use("/users",userRouter)

export { app }