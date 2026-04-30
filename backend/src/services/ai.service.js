import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatGroq } from "@langchain/groq";
import { HumanMessage, SystemMessage } from "langchain";
const model = new ChatGoogleGenerativeAI({
  model: "gemini-2.5-flash-lite",
  apiKey: process.env.GEMINI_API_KEY,
});
const groqModel = new ChatGroq({
  apiKey: process.env.GROQ_API_KEY,
  model: "llama-3.3-70b-versatile",
});
// generate a title for chats
export async function generateChatTitle(message) {
  const response = await groqModel.invoke([
    new SystemMessage(`You are a helpful assistant that generates concies and descriptive title for chat conversation.
      User will provide you with first message of chat conversation, and you will generate a title that captures the essence of the conversation in 2-4 words. The title should be clear, relevant, and engaging, giving users a quick understanding of the chat's topic.  
    `),
    new HumanMessage(
      `Generate a title for chat conversation based on the following first message "${message}"`,
    ),
  ]);
  return response.text;
}
// generate title description for chats
export async function generateResponse(message) {
  const response = await model.invoke([new HumanMessage(message)]);
  return response.text;
}
