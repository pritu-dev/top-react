import express from "express";
const router = express.Router();
import { chat,validateChat, getAllChats,updateChat, deleteChat } from "../controllers/chatControllers.js";

router.post("/chat", validateChat,chat);
router.get("/chats", getAllChats);
router.put("/chats/:id", updateChat);
router.delete("/chat/:id", deleteChat)
export default router;