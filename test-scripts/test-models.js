import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: 'AIzaSyCAFN-tBzJCpJWfNUBzMLHgAc7fjTUYW34'
});

const modelsToTry = [
  'gemini-2.5-flash',
  'gemini-2.0-flash',
  'gemini-1.5-flash',
  'gemini-1.5-pro'
];

async function main() {
  for (const modelName of modelsToTry) {
    try {
      console.log(`\nTrying model: ${modelName}...`);
      const response = await ai.models.generateContent({
        model: modelName,
        contents: "Give the link to an article published two days ago about AI",
      });
      console.log(`✓ SUCCESS with ${modelName}`);
      console.log(`Response: ${response.text}`);
      break;
    } catch (error) {
      console.log(`✗ Failed: ${error.message.substring(0, 80)}`);
    }
  }
}

main();