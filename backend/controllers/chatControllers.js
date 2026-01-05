import mongoose from "mongoose";
import Chat from "../models/chatModel.js";
import chatSchema from "../joiChatSchema.js";
import ExpressError from "../ExpressError.js";

// middleware
export const validateChat = (req,res,next) => {
 const { error,value} = chatSchema.validate(req.body,{ abortEarly: true });  
 if(error){
  let Error = error.details[0].message;
     throw new ExpressError(400, Error);
 }
  req.chat = value;
  next();
}

//create
export const chat = async (req,res) => {
 console.log("you passed",  req.chat);
 let chat = await Chat.insertMany(req.chat);
 console.log(chat);
 res.json({sucess:true, data: chat});
};

//Show
export const getAllChats = async (req,res) => {
 let chats = await Chat.find({});
 res.json({sucess:true, data: chats});
}

//Update
export const updateChat = async(req,res) => {
  let { id} = req.params;
  let data = await Chat.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
  console.log(data);
  res.json({message: "hello"})
}

//Delete

export const deleteChat = async (req,res) => {
  let { id} = req.params;
  await Chat.findByIdAndDelete(id);
    res.status(200).json({ success: true });
}