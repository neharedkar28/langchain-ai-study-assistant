import "dotenv/config";
import { HumanMessage } from "@langchain/core/messages";
import { createDemoStudyAgent, createStudyAgent } from "./agent.js";
import { createDemoStudyChain, createStudyChain } from "./chain.js";

async function main() {
  const question = "Explain spaced repetition in two sentences.";

  if (!process.env.OPENAI_API_KEY) {
    console.log("Running in offline demo mode. Add OPENAI_API_KEY to .env for live OpenAI responses.");
    const chain = createDemoStudyChain();
    console.log("Chain:", await chain.ask(question));

    const agent = createDemoStudyAgent();
    console.log(
      "Agent:",
      await agent.ask("A study plan has (6 * 4) sessions. How many sessions is that?"),
    );
    return;
  }

  // LangSmith tracing is enabled automatically when LANGSMITH_TRACING=true and
  // LANGSMITH_API_KEY / LANGSMITH_PROJECT are present in the environment.
  const chain = createStudyChain();
  console.log("Chain:", await chain.ask(question));

  const agent = createStudyAgent();
  const result = await agent.invoke({
    messages: [new HumanMessage("A study plan has 6 weeks with 4 sessions per week. How many sessions is that?")],
  });
  const lastMessage = result.messages.at(-1);
  console.log("Agent:", typeof lastMessage?.content === "string" ? lastMessage.content : lastMessage?.content);
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
