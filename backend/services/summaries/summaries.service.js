import { pool } from "../../config/db.js";
import { getChatCompletion } from "../ai/llmClient.js";

const PROMPTS = {
  short: "Summarize the following notes in 3-5 concise bullet points.",
  detailed: "Write a detailed summary covering all key concepts, definitions, and relationships in the notes.",
  exam: "Summarize the notes as exam-focused revision points: key facts, definitions, and likely test topics.",
};

export async function generateSummary({ noteId, summaryType = "short" }) {
  const { rows } = await pool.query("SELECT extracted_text FROM notes WHERE id = $1", [noteId]);
  if (!rows[0]) throw Object.assign(new Error("Note not found"), { status: 404 });

  const prompt = PROMPTS[summaryType] || PROMPTS.short;
  const content = await getChatCompletion({
    system: "You are an expert study assistant that writes clear, accurate summaries.",
    messages: [{ role: "user", content: `${prompt}\n\nNotes:\n${rows[0].extracted_text}` }],
  });

  const result = await pool.query(
    "INSERT INTO summaries (note_id, summary_type, content) VALUES ($1, $2, $3) RETURNING *",
    [noteId, summaryType, content]
  );

  return result.rows[0];
}
