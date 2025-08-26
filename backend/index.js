import express from "express"
import cors from "cors"
import urlRoute from "./routes/url.js"
import connectToMongoDb from "./connect.js"
import {URL} from "./models/url.js"
import authRoute from "./routes/admin.js"
import dotenv from "dotenv";
dotenv.config();

const app=express();
const port=8000;

app.use(express.json())
app.use(cors());
const url=process.env.MONGODB_URL
connectToMongoDb(url).then(()=>{
    console.log("connected")
})

app.use("/url",urlRoute)
app.use("/",authRoute)

app.get("/:shortId",async(req,res)=>{
const shortId=req.params.shortId
const entry=await URL.findOneAndUpdate({
    shortId
},{
    $push:{
        visitedUrl:   { timestamp: Date.now() }

    }
})
console.log(entry.redirectUrl)
res.redirect(entry.redirectUrl)
})

app.get("/",(req,res)=>{
 res.json("working")
})

app.listen(port,()=>{
    console.log("listening")
})