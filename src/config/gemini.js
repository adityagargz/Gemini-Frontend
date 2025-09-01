const apiKey = "AIzaSyAmKDp5bjWY13r9pg_8K1QII22w6VGZ1v4"

// Install the necessary dependency:
//   npm install @google/genai

import { GoogleGenAI } from '@google/genai';

async function main() {
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
  });

  const tools = [
    {
      googleSearch: {},
    },
  ];

  const config = {
    thinkingConfig: {
      thinkingBudget: -1,
    },
    tools,
  };

  const model = 'gemini-2.5-pro';
  const contents = [
    {
      role: 'user',
      parts: [
        {
          text: 'INSERT_INPUT_HERE',
        },
      ],
    },
  ];

  const response = await ai.models.generateContentStream({
    model,
    config,
    contents,
  });

  for await (const chunk of response) {
    process.stdout.write(chunk.text ?? '');
  }
  process.stdout.write('\n');
}

main().catch(console.error);
