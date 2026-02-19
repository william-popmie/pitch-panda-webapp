import { ChatGoogleGenerativeAI } from "@langchain/google-genai";

const modelsToTry = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-1.5-pro'
];

async function main() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error('Missing GEMINI_API_KEY environment variable');
    process.exit(1);
  }

  for (const modelName of modelsToTry) {
    try {
      console.log(`\nTrying model: ${modelName}...`);
      const model = new ChatGoogleGenerativeAI({ model: modelName, apiKey });
      const response = await model.invoke("Give the link to an article published two days ago about AI");
      console.log(`✓ SUCCESS with ${modelName}`);
      console.log(`Response: ${response.content}`);
      break;
    } catch (error) {
      console.log(`✗ Failed: ${error.message.substring(0, 80)}`);
    }
  }
}

main();
