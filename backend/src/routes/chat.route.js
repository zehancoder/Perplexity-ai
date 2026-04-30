import { Router } from "express";
import { sendMessage } from "../controllers/chat.controller.js";
import { userIdentify } from "../middlewares/userIdentify.middleware.js";

const chatRouter = Router();
chatRouter.post("/chat/messages", userIdentify, sendMessage);
export default chatRouter;
