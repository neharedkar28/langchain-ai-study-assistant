import { StringOutputParser } from "@langchain/core/output_parsers";
import { RunnableLambda } from "@langchain/core/runnables";
import { ConversationMemory } from "./memory.js";
import { createStudyModel } from "./model.js";
import { studyPrompt } from "./prompt.js";

export function createStudyChain(memory = new ConversationMemory()) {
  const chain = studyPrompt.pipe(createStudyModel()).pipe(new StringOutputParser());

  return {
    async ask(question: string): Promise<string> {
      const answer = await chain.invoke({ question, history: memory.history });
      memory.addTurn(question, answer);
      return answer;
    },
    memory,
  };
}

/** A deterministic, no-cost demonstration of the chain interface. */
export function createDemoStudyChain(memory = new ConversationMemory()) {
  const chain = new RunnableLambda({
    func: async ({ question, history }: { question: string; history: unknown[] }) => {
      const contextNote = history.length
        ? ` I can also see ${history.length} earlier message(s) in this session.`
        : "";
      return `[Offline demo] To study “${question}”, break it into a small concept, recall it without notes, and review it again later.${contextNote}`;
    },
  });

  return {
    async ask(question: string): Promise<string> {
      const answer = await chain.invoke({ question, history: memory.history });
      memory.addTurn(question, answer);
      return answer;
    },
    memory,
  };
}
