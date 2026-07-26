# langchain-ai-study-assistant

A compact TypeScript study assistant built with LangChain and OpenAI. It demonstrates a runnable LLM chain, bounded conversation context, a calculator tool, an agent that can call that tool, and optional LangSmith tracing.

## Requirements

- Node.js 20 or later
- An OpenAI API key (only for live model responses)
- (Optional) a LangSmith API key for tracing

## Setup

```bash
npm install
copy .env.example .env
```

Set `OPENAI_API_KEY` in `.env` for live responses. Never commit that file. Without a key, the project runs an explicit offline demonstration that exercises its memory interface and calculator tool without contacting an external service. To enable tracing for live runs, keep `LANGSMITH_TRACING=true` and add `LANGSMITH_API_KEY`; change `LANGSMITH_PROJECT` if desired.

## Run

```bash
npx tsx src/index.ts
```

Or use the project script:

```bash
npm start
```

Run a static compatibility check with:

```bash
npm run typecheck
```

## Architecture

```text
src/index.ts  -> loads environment and demonstrates the chain + agent
src/model.ts  -> shared ChatOpenAI model factory
src/prompt.ts -> system prompt and history placeholder
src/memory.ts -> bounded in-process conversation history
src/chain.ts  -> prompt | model | output parser chain
src/agent.ts  -> calculator tool and LangChain agent
```

## Chains

`createStudyChain()` builds an LCEL chain:

```text
study prompt + history -> ChatOpenAI -> StringOutputParser
```

Call `chain.ask(question)` to get an answer. Every answer is stored alongside its question for later turns.

### Offline demo mode

If `OPENAI_API_KEY` is blank or absent, `src/index.ts` uses `createDemoStudyChain()` and `createDemoStudyAgent()`. They return clearly labelled deterministic responses and invoke the calculator locally. This is useful for exploring the project without API billing, but it is not a replacement for an LLM. Add an API key later to switch automatically to the real LangChain/OpenAI chain and agent.

## Memory and context management

`ConversationMemory` holds the latest eight messages by default (four user/assistant turns). It passes a copy of that history into `MessagesPlaceholder("history")`; older messages are trimmed as new turns arrive. This keeps requests relevant while preventing unbounded context growth. For production, replace or extend it with a persistent store and a summarization/retrieval strategy.

## Tools and agents

`src/agent.ts` defines a `calculator` using LangChain's `tool` helper and Zod schema validation. The agent receives that tool plus a system instruction to use it when exact arithmetic helps. The calculator permits arithmetic characters only and rejects non-finite results.

Invoke the agent with LangChain messages:

```ts
const result = await agent.invoke({
  messages: [new HumanMessage("What is (12 * 7) / 3?")],
});
```

## LangSmith debugging

LangChain automatically traces supported runs when these environment variables are present:

```env
LANGSMITH_TRACING=true
LANGSMITH_API_KEY=your_langsmith_key
LANGSMITH_PROJECT=langchain-ai-study-assistant
```

Run the program, then open the LangSmith project named by `LANGSMITH_PROJECT` to inspect each chain and agent execution, including prompts, tool calls, timing, and errors. Keep LangSmith credentials only in `.env` or your deployment secret manager.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `OPENAI_API_KEY` | Required credential for OpenAI requests. |
| `OPENAI_MODEL` | Optional override; defaults to `gpt-4.1-mini`. |
| `LANGSMITH_TRACING` | Set to `true` to enable LangSmith tracing. |
| `LANGSMITH_API_KEY` | Required only when tracing is enabled. |
| `LANGSMITH_PROJECT` | Optional LangSmith project name. |

## Security

No credentials are stored in the repository. `.env` is ignored by Git and `.env.example` contains placeholders only.
