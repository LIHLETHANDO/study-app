import { pool } from "../config/db.js";
import { extractText } from "../services/notes/textExtraction.js";
import { uploadFile } from "../services/notes/storage.js";

export async function uploadNote(req, res, next) {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const { title, subject_id } = req.body;
    const fileUrl = await uploadFile(req.file);
    const extractedText = await extractText(req.file);

    const result = await pool.query(
      `INSERT INTO notes (user_id, subject_id, title, file_url, file_type, extracted_text)
       VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
      [req.user.id, subject_id || null, title || req.file.originalname, fileUrl, req.file.mimetype, extractedText]
    );

    // TODO: kick off chunking + embedding generation (see services/ai/rag.js)
    res.status(201).json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

export async function listNotes(req, res, next) {
  try {
    const result = await pool.query(
      "SELECT id, title, subject_id, file_type, created_at FROM notes WHERE user_id = $1 ORDER BY created_at DESC",
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    next(err);
  }
}

export async function getNote(req, res, next) {
  try {
    const result = await pool.query("SELECT * FROM notes WHERE id = $1 AND user_id = $2", [
      req.params.id,
      req.user.id,
    ]);
    if (!result.rows[0]) return res.status(404).json({ error: "Note not found" });
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

export async function updateNote(req, res, next) {
  try {
    const { title, subject_id } = req.body;
    const result = await pool.query(
      `UPDATE notes SET title = COALESCE($1, title), subject_id = COALESCE($2, subject_id)
       WHERE id = $3 AND user_id = $4 RETURNING *`,
      [title, subject_id, req.params.id, req.user.id]
    );
    if (!result.rows[0]) return res.status(404).json({ error: "Note not found" });
    res.json(result.rows[0]);
  } catch (err) {
    next(err);
  }
}

export async function deleteNote(req, res, next) {
  try {
    await pool.query("DELETE FROM notes WHERE id = $1 AND user_id = $2", [req.params.id, req.user.id]);
    res.status(204).send();
  } catch (err) {
    next(err);
  }
}
