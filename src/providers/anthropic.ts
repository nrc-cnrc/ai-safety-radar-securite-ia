import Anthropic from "@anthropic-ai/sdk";
import type { LlmProvider } from "./types.js";

export class AnthropicProvider implements LlmProvider {
  private client: Anthropic;
  private model: string;

  constructor() {
    this.client = new Anthropic();
    this.model = process.env.LLM_MODEL || "claude-sonnet-5-5";
  }

  async summarize(prompt: string, maxTokens = 8192): Promise<string> {
    const response = await this.client.messages.create({
      model: this.model,
      max_tokens: maxTokens,
      messages: [{ role: "user", content: prompt }],
    });
    if (response.stop_reason === "max_tokens") throw new Error(`Output hit max_tokens (${maxTokens})`);
    // A thinking block can precede the text, so don't assume content[0].
    const text = response.content.map((b) => (b.type === "text" ? b.text : "")).join("");
    if (!text.trim()) throw new Error(`Empty response (stop_reason: ${response.stop_reason})`);
    return text;
  }
}
