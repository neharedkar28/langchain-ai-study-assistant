import { ChatOpenAI } from "@langchain/openai";

/** Creates the chat model used by both the chain and the agent. */
export function createStudyModel() {
  return new ChatOpenAI({
    model: process.env.OPENAI_MODEL ?? "gpt-4.1-mini",
    temperature: 0.2,
  });
}
