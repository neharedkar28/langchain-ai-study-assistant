# LangChain AI Study Assistant

A TypeScript-based AI Study Assistant built using LangChain and OpenAI. 
This project demonstrates the fundamentals of building an AI application with LangChain, including model connection, prompt engineering, chains, agents, tools, memory, context management, and LangSmith tracing.

## Project Overview

The LangChain AI Study Assistant is designed to help students interact with an AI model for study-related questions.

The application demonstrates how user input flows through prompts and LangChain components before reaching the language model. It also includes an agent that can decide when to use external tools to complete a task.

## Technologies Used

- TypeScript
- Node.js
- LangChain
- OpenAI
- LangSmith
- TSX

## What Does LangChain Solve?

Building an application directly with an LLM can become difficult when the application needs multiple components such as prompts, memory, tools, external data, and decision-making.

LangChain provides reusable abstractions that make it easier to build applications around language models.

It helps developers connect:

- Language models
- Prompts
- Chains
- Agents
- Tools
- Memory
- Context
- External data sources

## Why Developers Use LangChain

Developers use LangChain because it provides a structured way to build LLM applications.

The main benefits include:

1. Easy integration with language models.
2. Reusable prompt templates.
3. Support for sequential and complex workflows.
4. Memory and conversation management.
5. Tool integration.
6. Agent-based decision making.
7. Easier debugging and tracing with LangSmith.

## Project Architecture

The application follows this general flow:

User Input
    |
    v
Prompt Template
    |
    v
LangChain Chain / Agent
    |
    +---------> Tool (if required)
    |
    v
Language Model
    |
    v
AI Response

## Model Connection

The project uses the LangChain OpenAI integration to connect the application to an OpenAI chat model.

The API key is stored in an environment variable instead of being hardcoded into the source code.

Example:

OPENAI_API_KEY=your_api_key

The `.env` file should never be committed to GitHub.

## Prompt Flow

The application accepts a study-related question from the user.

The question is passed through a prompt template that provides instructions and context to the language model.

The general flow is:

1. User enters a question.
2. The question is added to the prompt.
3. The prompt is sent to the LangChain model.
4. The model processes the request.
5. The generated response is returned to the user.

## Memory Handling

Memory allows an AI application to maintain relevant information from previous interactions.

In a study assistant, memory can be useful for maintaining conversation context.

For example:

User:
Explain Operating Systems.

AI:
Operating System is system software that manages computer hardware and software resources.

User:
Explain its types.

The assistant can use the previous context to understand that "its types" refers to Operating Systems.

## Context Management

Context management ensures that the language model receives the information required to produce a relevant answer.

The application can provide:

- User questions
- Previous conversation context
- Prompt instructions
- Relevant tool results

This helps the model generate more useful and consistent responses.

## Chains

A chain is a sequence of operations where the output of one component is passed to another component.

A basic chain in this project follows:

User Input
    ->
Prompt Template
    ->
Language Model
    ->
Final Response

Chains are useful when the application follows a predictable workflow.

## Agents

An agent is different from a simple chain because it can decide what action to take based on the user's request.

For example, if a user asks a normal study question, the agent can directly ask the language model for an answer.

If the user asks for a calculation, the agent can decide to use a calculator tool.

Example:

User:
Calculate 25 * 8.

Agent:
The request requires a calculation.

Agent -> Calculator Tool

Calculator:
200

Agent -> User:
The answer is 200.

## Tools

Tools allow an AI agent to interact with external functions or services.

In this project, a simple tool can be used to demonstrate calculations.

Example:

Input:
25 * 8

Tool:
Calculator

Output:
200

The agent decides whether a tool is necessary based on the user's request.

## Collaborative Workflow

The application demonstrates the relationship between chains, agents, and tools.

The workflow is:

1. User submits a question.
2. The application receives the input.
3. A prompt is created.
4. The chain sends the prompt to the model.
5. For tasks requiring decision making, the agent evaluates the request.
6. The agent may call a tool.
7. The tool returns the result.
8. The agent combines the information.
9. The final answer is returned to the user.

## LangSmith Tracing

LangSmith can be used to trace and debug LangChain applications.

Tracing helps developers understand:

- Which prompt was executed.
- Which model was called.
- Which chain was executed.
- Which agent steps were performed.
- Which tools were used.
- How long each operation took.
- Where an error occurred.

A typical execution trace can be viewed as:

User Input
    ->
Prompt
    ->
Chain / Agent
    ->
Model
    ->
Tool (if required)
    ->
Final Response

This makes debugging easier because developers can inspect each step instead of only seeing the final output.

## Debugging with LangSmith

If an application produces an unexpected answer, LangSmith can help identify the problem.

For example:

1. Check the user input.
2. Inspect the prompt.
3. Check the model response.
4. Inspect agent decisions.
5. Check tool calls.
6. Identify the failed step.

LangSmith is especially useful for complex agent workflows where multiple operations happen before the final answer is produced.

## Project Structure

```text
langchain-ai-study-assistant/
│
├── src/
│   ├── model.ts
│   ├── prompt.ts
│   ├── memory.ts
│   ├── chain.ts
│   ├── agent.ts
│   └── index.ts
│
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
