import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import type { BaseChatModel } from "@langchain/core/language_models/chat_models";

type Provider = "google"; // Add more as you install: | "openai" | "anthropic"

function createAIClient(): BaseChatModel {
  const provider = (import.meta.env.VITE_AI_PROVIDER || "google") as Provider;
  const model = import.meta.env.VITE_AI_MODEL;

  switch (provider) {
    case "google":
      return new ChatGoogleGenerativeAI({
        model: model || "gemini-2.0-flash",
        apiKey: import.meta.env.VITE_GEMINI_API_KEY,
      });

    // To add OpenAI:
    //   npm install @langchain/openai
    //   Add | "openai" to the Provider type
    //   case "openai":
    //     return new ChatOpenAI({ model: model || "gpt-4o", apiKey: import.meta.env.VITE_OPENAI_API_KEY });

    // To add Anthropic:
    //   npm install @langchain/anthropic
    //   Add | "anthropic" to the Provider type
    //   case "anthropic":
    //     return new ChatAnthropic({ model: model || "claude-sonnet-4-6", apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY });

    default:
      throw new Error(
        `Unknown AI provider: "${provider}". Set VITE_AI_PROVIDER to one of: google`
      );
  }
}

export const aiClient = createAIClient();
