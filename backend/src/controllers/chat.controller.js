import chatModel from "../models/chat.model.js";
import messageModel from "../models/message.model.js";
import { generateChatTitle, generateResponse } from "../services/ai.service.js";

export async function sendMessage(req, res) {
  const { message } = req.body;
  const title = await generateChatTitle(message);
  console.log(title)
  const result = await generateResponse(message);
  const chat = await chatModel.create({
    user: req.user.id,
    title: title
  });
  const aiMessage = await messageModel.create({
    chat: chat._id,
    content: result,
    role: "AI"
  });
  res.status(201).json({
    title,
    chat,
    aiMessage: aiMessage,
  });
};

