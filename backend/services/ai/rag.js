// RAG (Retrieval-Augmented Generation) service.
// Workflow: embed the user's question -> vector search note_chunks (pgvector)
// -> stuff top matches into the prompt -> call the LLM -> return grounded answer.

import { pool } from "../../config/db.js";
import { getEmbedding, getChatCompletion } from "./llmClient.js";

const TOP_K = 5;

export async function answerQuestion({ userId, message, conversationId, noteId }) {
  const questionEmbedding = await getEmbedding(message);

  const params = [questionEmbedding, TOP_K];
  let sql = `
    SELECT nc.content, nc.note_id, 1 - (nc.embedding <=> $1) AS similarity
    FROM note_chunks nc
    JOIN notes n ON n.id = nc.note_id
    WHERE n.user_id = $3
  `;
  params.push(userId);

  if (noteId) {
    sql += " AND nc.note_id = $4";
    params.push(noteId);
  }

  sql += " ORDER BY nc.embedding <=> $1 LIMIT $2";

  const { rows: chunks } = await pool.query(sql, params);
  const context = chunks.map((c) => c.content).join("\n---\n");

  const systemPrompt = `You are StudyMind, an AI tutor. Answer the student's question using the
provided context from their notes when relevant. If the context doesn't cover it, say so and
answer generally. Be clear and encouraging, and adapt depth to the question.`;

  const answer = await getChatCompletion({
    system: systemPrompt,
    messages: [{ role: "user", content: `Context:\n${context}\n\nQuestion: ${message}` }],
  });

  // TODO: persist conversation + message rows, create conversation if conversationId is absent
  return { answer, sourcesUsed: chunks.length };
}
