import { pool } from "../../config/db.js";
import { getJsonCompletion } from "../ai/llmClient.js";

export async function generateQuiz({ userId, noteId, numQuestions = 5, difficulty = "medium", questionTypes = ["mcq"] }) {
  const { rows } = await pool.query("SELECT extracted_text, title FROM notes WHERE id = $1", [noteId]);
  if (!rows[0]) throw Object.assign(new Error("Note not found"), { status: 404 });

  const system = `You are a quiz-writing assistant. Generate exactly ${numQuestions} questions at
${difficulty} difficulty, using only these question types: ${questionTypes.join(", ")}.
Return JSON: { "questions": [{ "question_text": "", "question_type": "mcq|true_false|short_answer",
"options": ["..."] | null, "correct_answer": "" }] }`;

  const { questions } = await getJsonCompletion({
    system,
    messages: [{ role: "user", content: rows[0].extracted_text }],
  });

  const quizResult = await pool.query(
    "INSERT INTO quizzes (user_id, note_id, title, difficulty) VALUES ($1, $2, $3, $4) RETURNING *",
    [userId, noteId, `Quiz: ${rows[0].title}`, difficulty]
  );
  const quiz = quizResult.rows[0];

  for (const q of questions) {
    await pool.query(
      `INSERT INTO questions (quiz_id, question_text, question_type, options, correct_answer)
       VALUES ($1, $2, $3, $4, $5)`,
      [quiz.id, q.question_text, q.question_type, JSON.stringify(q.options || null), q.correct_answer]
    );
  }

  return { ...quiz, questionCount: questions.length };
}

export async function generateFlashcards({ userId, noteId, count = 10 }) {
  const { rows } = await pool.query("SELECT extracted_text FROM notes WHERE id = $1", [noteId]);
  if (!rows[0]) throw Object.assign(new Error("Note not found"), { status: 404 });

  const system = `Generate exactly ${count} flashcards from the notes.
Return JSON: { "flashcards": [{ "front": "", "back": "" }] }`;

  const { flashcards } = await getJsonCompletion({
    system,
    messages: [{ role: "user", content: rows[0].extracted_text }],
  });

  const inserted = [];
  for (const card of flashcards) {
    const result = await pool.query(
      "INSERT INTO flashcards (note_id, user_id, front, back) VALUES ($1, $2, $3, $4) RETURNING *",
      [noteId, userId, card.front, card.back]
    );
    inserted.push(result.rows[0]);
  }

  return inserted;
}
