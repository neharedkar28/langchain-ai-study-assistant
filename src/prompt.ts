import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";

export const studyPrompt = ChatPromptTemplate.fromMessages([
  [
    "system",
    "You are a precise, encouraging study assistant. Explain ideas clearly, use short examples, and say when context is missing.",
  ],
  new MessagesPlaceholder("history"),
  ["human", "{question}"],
]);
