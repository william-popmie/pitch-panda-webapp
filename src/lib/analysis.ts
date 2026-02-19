import { aiClient } from "./aiClient";
import { StartupAnalysisSchema, type StartupAnalysis } from "./schemas";

export async function analyzeStartup(name: string, url: string): Promise<StartupAnalysis> {
  const structuredModel = aiClient.withStructuredOutput(StartupAnalysisSchema);

  const prompt = `You are a VC analyst. Research and analyze the startup "${name}" (${url}).

Provide a structured analysis covering:
- The core problem being solved and the startup's solution
- The founding team: names, titles, and backgrounds
- The main competitors in the space

Use your knowledge to be as accurate and specific as possible.`;

  return structuredModel.invoke(prompt);
}
