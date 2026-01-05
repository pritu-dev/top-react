import mongoose from "mongoose";
import { Schema } from "mongoose";

const chatSchema = new Schema ({
    from : String,
    to : String,
    message: String,
    created_At : { type: Date, default: Date.now }
});

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;






