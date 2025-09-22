import connectDB from "../src/db/index.js"
import dotenv from 'dotenv'
import { app } from "./app.js";
 dotenv.config({ path: './.env' })
 connectDB()
 .then(()=>{
  app.listen(process.env.PORT || 8000,()=>{
    console.log(`server is running on ${process.env.PORT}`)
  })
 })
 .catch((err)=>{
 console.log("MONGO db connection failed",err)
 })

// import express from "express";
// const app=express();
// (
//     async () => {
//         try {
//         await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
//         app.on("Error",(error)=>{
//             console.log("Error",error);
//             throw error;
//         })
//         app.listen(process.env.PORT,()=>{
//             console.log(`Server is running on port ${process.env.PORT}`);
//         })
//         } catch (error) {
//             console.log("Error",error);
//             throw error;
//         }
//     }
// )() 
// only for testing purpose