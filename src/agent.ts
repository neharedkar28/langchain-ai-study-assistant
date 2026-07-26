import { tool } from "@langchain/core/tools";
import { createAgent } from "langchain";
import { z } from "zod";
import { createStudyModel } from "./model.js";

const calculator = tool(
  ({ expression }) => {
    // Limit the input to arithmetic characters before evaluating it.
    if (!/^[0-9+*/().%\s-]+$/.test(expression)) {
      throw new Error("Calculator accepts numbers and arithmetic operators only.");
    }
    const value = Function(`"use strict"; return (${expression})`)();
    if (typeof value !== "number" || !Number.isFinite(value)) {
      throw new Error("The expression did not produce a finite number.");
    }
    return String(value);
  },
  {
    name: "calculator",
    description: "Evaluate a basic arithmetic expression, such as (12 * 7) / 3.",
    schema: z.object({ expression: z.string().min(1) }),
  },
);

export function createStudyAgent() {
  return createAgent({
    model: createStudyModel(),
    tools: [calculator],
    systemPrompt:
      "You are a study assistant. Use the calculator whenever exact arithmetic would improve your answer.",
  });
}

/** A local agent-shaped demonstration that invokes the real calculator tool. */
export function createDemoStudyAgent() {
  return {
    async ask(question: string): Promise<string> {
      const expressionMatch = question.match(/[\d(][\d().\s+*/%-]*/);
      const expression = expressionMatch?.[0]?.trim();
      if (expression && /\d/.test(expression)) {
        try {
          const result = await calculator.invoke({ expression });
          return `[Offline demo agent] I used the calculator tool: ${expression} = ${result}.`;
        } catch {
          // Fall through to the instructional response below.
        }
      }
      return "[Offline demo agent] I can demonstrate the calculator with a question containing an arithmetic expression.";
    },
  };
}

export { calculator };
