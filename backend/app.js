import 'dotenv/config';
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
const app = express();
import chatRoute from "./routes/chatRoute.js";
const dburl = process.env.MONGO_ATLAS;

main()
.then(() => {
    console.log("Mongo Connected Sucessfully");
})
.catch((err) => {
   console.log("Some error Occured mongo connection",err);
})

async function main(){
    await mongoose.connect(dburl);
};

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cors());

app.use("/api",chatRoute);

app.get("/",(req,res) => {
    res.send("Hello I am The root");
});

app.use((err,req,res,next) => {
 let {status=500,message="Something Went Wrong"} = err;
 res.status(status).json(message);
});

app.listen("8080",(req,res) =>{
    console.log("Server is running on 8080 ");
})