// Thin wrapper around the AI provider so the rest of the app doesn't
// care whether you're using OpenAI, Gemini, or something else.

import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function getEmbedding(text) {
  const response = await client.embeddings.create({
    model: "text-embedding-3-small",
    input: text,
  });
  return response.data[0].embedding;
}

export async function getChatCompletion({ system, messages, temperature = 0.4 }) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature,
    messages: [{ role: "system", content: system }, ...messages],
  });
  return response.choices[0].message.content;
}

// For structured output (quizzes, flashcards) request JSON directly.
export async function getJsonCompletion({ system, messages, temperature = 0.4 }) {
  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    temperature,
    response_format: { type: "json_object" },
    messages: [{ role: "system", content: system }, ...messages],
  });
  return JSON.parse(response.choices[0].message.content);
}
