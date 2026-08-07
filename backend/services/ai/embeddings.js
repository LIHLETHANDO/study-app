// Splits extracted note text into chunks and stores embeddings for RAG search.

import { pool } from "../../config/db.js";
import { getEmbedding } from "./llmClient.js";

const CHUNK_SIZE = 800; // characters, roughly ~150-200 tokens
const CHUNK_OVERLAP = 100;

export function chunkText(text) {
  const chunks = [];
  let start = 0;
  while (start < text.length) {
    const end = Math.min(start + CHUNK_SIZE, text.length);
    chunks.push(text.slice(start, end));
    start += CHUNK_SIZE - CHUNK_OVERLAP;
  }
  return chunks;
}

export async function embedAndStoreNote(noteId, text) {
  const chunks = chunkText(text);

  for (let i = 0; i < chunks.length; i++) {
    const embedding = await getEmbedding(chunks[i]);
    await pool.query(
      "INSERT INTO note_chunks (note_id, chunk_index, content, embedding) VALUES ($1, $2, $3, $4)",
      [noteId, i, chunks[i], embedding]
    );
  }

  return { chunksCreated: chunks.length };
}
