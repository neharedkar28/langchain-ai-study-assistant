import { AIMessage, BaseMessage, HumanMessage } from "@langchain/core/messages";

/**
 * Small in-process memory buffer. It keeps the newest messages so each request
 * has relevant conversation context without unbounded prompt growth.
 */
export class ConversationMemory {
  private readonly messages: BaseMessage[] = [];

  constructor(private readonly maxMessages = 8) {}

  get history(): BaseMessage[] {
    return [...this.messages];
  }

  addTurn(question: string, answer: string): void {
    this.messages.push(new HumanMessage(question), new AIMessage(answer));
    const excess = this.messages.length - this.maxMessages;
    if (excess > 0) this.messages.splice(0, excess);
  }

  clear(): void {
    this.messages.length = 0;
  }
}
